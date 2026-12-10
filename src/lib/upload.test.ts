import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import {
  documentXmlToText,
  extractDocxText,
  extractTextFromFile,
  isSupportedFile,
} from './upload.ts';

/* ------------------------------------------------------------------ */
/* Minimal .docx builder (local headers + central directory + EOCD)   */
/* so the extractor is tested against real ZIP bytes, including a     */
/* deflate-compressed entry and a stored entry.                       */
/* ------------------------------------------------------------------ */

const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

interface ZipEntry {
  name: string;
  data: Uint8Array;
  /** 0 = stored, 8 = deflate. */
  method: 0 | 8;
}

function buildZip(entries: ZipEntry[]): ArrayBuffer {
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;
  const enc = new TextEncoder();
  for (const e of entries) {
    const nameBytes = enc.encode(e.name);
    const data =
      e.method === 8 ? deflateRawSync(e.data) : Buffer.from(e.data);
    const crc = crc32(e.data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, e.method, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, e.data.length, true);
    local.setUint16(26, nameBytes.length, true);
    localParts.push(new Uint8Array(local.buffer), nameBytes, data);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(10, e.method, true);
    central.setUint32(16, crc, true);
    central.setUint32(20, data.length, true);
    central.setUint32(24, e.data.length, true);
    central.setUint16(28, nameBytes.length, true);
    central.setUint32(42, offset, true);
    centralParts.push(new Uint8Array(central.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralStart = offset;
  const central = concat(centralParts);
  const eocd = new DataView(new ArrayBuffer(22));
  eocd.setUint32(0, 0x06054b50, true);
  eocd.setUint16(8, entries.length, true);
  eocd.setUint16(10, entries.length, true);
  eocd.setUint32(12, central.length, true);
  eocd.setUint32(16, centralStart, true);
  const zip = concat([...localParts, central, new Uint8Array(eocd.buffer)]);
  return zip.buffer.slice(
    zip.byteOffset,
    zip.byteOffset + zip.byteLength,
  ) as ArrayBuffer;
}

const DOC_XML = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Hello world</w:t></w:r><w:r><w:t xml:space="preserve">, this is a test &amp; only a test.</w:t></w:r></w:p><w:p><w:r><w:t>Second paragraph here.</w:t></w:r></w:p><w:p><w:r><w:t>Tab</w:t></w:r><w:tab/><w:r><w:t>after tab</w:t></w:r></w:p></w:body></w:document>`;
const EXPECTED_TEXT =
  'Hello world, this is a test & only a test.\nSecond paragraph here.\nTab\tafter tab';

function buildDocx(method: 0 | 8): ArrayBuffer {
  return buildZip([
    {
      name: '[Content_Types].xml',
      data: new TextEncoder().encode('<Types/>'),
      method: 0,
    },
    { name: 'word/document.xml', data: new TextEncoder().encode(DOC_XML), method },
  ]);
}

test('extracts text from a deflated .docx', async () => {
  assert.equal(await extractDocxText(buildDocx(8)), EXPECTED_TEXT);
});

test('extracts text from a stored (uncompressed) .docx', async () => {
  assert.equal(await extractDocxText(buildDocx(0)), EXPECTED_TEXT);
});

test('rejects a zip with no document.xml', async () => {
  const zip = buildZip([
    { name: 'other.txt', data: new TextEncoder().encode('hi'), method: 0 },
  ]);
  await assert.rejects(() => extractDocxText(zip), /No readable text/);
});

test('rejects a file that is not a zip', async () => {
  const notZip = new TextEncoder().encode('just some text').buffer;
  await assert.rejects(() => extractDocxText(notZip), /not a valid Word/);
  await assert.rejects(() => extractDocxText(new ArrayBuffer(0)), /not a valid Word/);
});

test('document.xml parsing decodes entities and breaks', () => {
  assert.equal(
    documentXmlToText(
      '<w:p><w:r><w:t>A &amp; B &#65; &#x42;</w:t></w:r></w:p><w:p><w:r><w:t>C</w:t></w:r></w:p>',
    ),
    'A & B A B\nC',
  );
  assert.equal(documentXmlToText('<w:document></w:document>'), '');
});

test('supported file names', () => {
  assert.equal(isSupportedFile('essay.txt'), true);
  assert.equal(isSupportedFile('Essay.DOCX'), true);
  assert.equal(isSupportedFile('notes.pdf'), false);
  assert.equal(isSupportedFile('docx'), false);
  assert.equal(isSupportedFile('my.docx.txt'), true);
});

test('extractTextFromFile reads .txt and .docx, rejects the rest', async () => {
  const txt = new File(['hello plain text'], 'notes.txt', {
    type: 'text/plain',
  });
  assert.equal(await extractTextFromFile(txt), 'hello plain text');
  const docx = new File([buildDocx(8)], 'essay.docx', {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  assert.equal(await extractTextFromFile(docx), EXPECTED_TEXT);
  const pdf = new File(['%PDF'], 'notes.pdf', { type: 'application/pdf' });
  await assert.rejects(() => extractTextFromFile(pdf), /Only .txt or .docx/);
  // Oversized file: a fake File-like object, so the test does not need
  // to allocate 5 MB.
  const big = {
    name: 'big.txt',
    size: 5 * 1024 * 1024 + 1,
    text: async () => '',
    arrayBuffer: async () => new ArrayBuffer(0),
  } as unknown as File;
  await assert.rejects(() => extractTextFromFile(big), /over the 5 MB limit/);
});
