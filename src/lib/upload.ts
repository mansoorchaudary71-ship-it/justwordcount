/**
 * Browser-local file upload for the word counter.
 *
 * Files are read entirely in the browser — .txt with File.text(), .docx by
 * unzipping word/document.xml in the browser (see extractDocxText) — and
 * never sent to a server, consistent with the site's privacy claim. No new
 * dependency: .docx is a ZIP file, and the entries are inflated with the
 * platform DecompressionStream ('deflate'), which every modern browser and
 * Node 20 provide.
 *
 * .docx support is deliberately narrow on purpose:
 * - Only word/document.xml is read (the main text). Headers, footers,
 *   footnotes, comments and text boxes are not included.
 * - Only stored (method 0) and deflate (method 8) entries are supported.
 *   Encrypted or otherwise compressed .docx files are rejected with a
 *   plain error instead of silently returning partial text.
 * - A file that is not a ZIP, or a ZIP without word/document.xml, is
 *   rejected with a plain error.
 * - PDFs are NOT supported: parsing them needs a large library, and the
 *   site stays dependency-free. The UI says so.
 */

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const SUPPORTED_EXTENSIONS = ['.txt', '.docx'] as const;

/** True for a .txt or .docx file name (case-insensitive). */
export function isSupportedFile(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return SUPPORTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function supportedExtensionsLabel(): string {
  return '.txt or .docx';
}

/** Read a supported file's text. Throws a plain-language Error otherwise. */
export async function extractTextFromFile(file: File): Promise<string> {
  if (!isSupportedFile(file.name)) {
    throw new Error(
      `Only ${supportedExtensionsLabel()} files are supported.`,
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('That file is over the 5 MB limit.');
  }
  if (file.name.toLowerCase().endsWith('.txt')) {
    return file.text();
  }
  return extractDocxText(await file.arrayBuffer());
}

/* ------------------------------------------------------------------ */
/* .docx extraction                                                    */
/* ------------------------------------------------------------------ */

const ZIP_LOCAL_HEADER = 0x04034b50;
const ZIP_CENTRAL_HEADER = 0x02014b50;
const ZIP_END_OF_CENTRAL = 0x06054b50;
const DOCX_MAIN_DOCUMENT = 'word/document.xml';

/**
 * Extract the text of a .docx file (an ArrayBuffer of the file bytes).
 * Reads word/document.xml out of the ZIP central directory, inflates it,
 * and returns the text of its <w:t> runs, with paragraph ends as newlines.
 * Throws a plain-language Error for anything it cannot read.
 */
export async function extractDocxText(data: ArrayBuffer): Promise<string> {
  const bytes = new Uint8Array(data);
  const view = new DataView(data);
  const xml = await readDocumentXml(bytes, view);
  const text = documentXmlToText(xml);
  if (text === '') {
    throw new Error('No readable text found in that Word document.');
  }
  return text;
}

function findEndOfCentralDirectory(
  view: DataView,
  length: number,
): number | null {
  // The end record is in the last 64 KiB + 22 bytes (a comment may follow it).
  if (length < 22) return null;
  const start = Math.max(0, length - 65557);
  for (let i = length - 22; i >= start; i--) {
    if (view.getUint32(i, true) === ZIP_END_OF_CENTRAL) return i;
  }
  return null;
}

async function readDocumentXml(
  bytes: Uint8Array,
  view: DataView,
): Promise<string> {
  const eocd = findEndOfCentralDirectory(view, bytes.length);
  if (eocd === null) {
    throw new Error('That file is not a valid Word document.');
  }
  const entries = view.getUint16(eocd + 10, true);
  let centralOffset = view.getUint32(eocd + 16, true);

  for (let i = 0; i < entries; i++) {
    if (view.getUint32(centralOffset, true) !== ZIP_CENTRAL_HEADER) {
      throw new Error('That file is not a valid Word document.');
    }
    const method = view.getUint16(centralOffset + 10, true);
    const compressedSize = view.getUint32(centralOffset + 20, true);
    const nameLength = view.getUint16(centralOffset + 28, true);
    const extraLength = view.getUint16(centralOffset + 30, true);
    const commentLength = view.getUint16(centralOffset + 32, true);
    const localOffset = view.getUint32(centralOffset + 42, true);
    const name = new TextDecoder().decode(
      bytes.subarray(centralOffset + 46, centralOffset + 46 + nameLength),
    );
    centralOffset += 46 + nameLength + extraLength + commentLength;
    if (name !== DOCX_MAIN_DOCUMENT) continue;

    // Local header: skip its name + extra to reach the entry data.
    if (view.getUint32(localOffset, true) !== ZIP_LOCAL_HEADER) {
      throw new Error('That file is not a valid Word document.');
    }
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = bytes.subarray(
      dataStart,
      dataStart + compressedSize,
    );
    if (method === 0) {
      return new TextDecoder().decode(compressed);
    }
    if (method === 8) {
      // ZIP entries use raw deflate (RFC 1951), not the zlib wrapper —
      // so 'deflate-raw', not 'deflate'.
      const stream = new Blob([compressed as BlobPart])
        .stream()
        .pipeThrough(new DecompressionStream('deflate-raw'));
      return await new Response(stream).text();
    }
    throw new Error(
      'That Word document uses a compression this tool cannot read.',
    );
  }
  throw new Error('No readable text found in that Word document.');
}

/** Turn word/document.xml into plain text: <w:t> runs in order, paragraph
 *  ends and line breaks as newlines, tabs as tabs. XML entities decoded. */
export function documentXmlToText(xml: string): string {
  const token =
    /<w:t[^>]*>([^<]*)<\/w:t>|<\/w:p>|<w:tab\s*\/>|<w:br\s*\/>/g;
  let out = '';
  let m: RegExpExecArray | null;
  while ((m = token.exec(xml)) !== null) {
    if (m[1] !== undefined) out += decodeXmlEntities(m[1]);
    else if (m[0] === '</w:p>') out += '\n';
    else if (m[0].startsWith('<w:tab')) out += '\t';
    else out += '\n';
  }
  return out.replace(/\n{3,}/g, '\n\n').trim();
}

function decodeXmlEntities(s: string): string {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_m, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    )
    .replace(/&amp;/g, '&');
}
