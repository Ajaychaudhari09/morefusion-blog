import { fromBuffer, type Entry, type ZipFile } from "yauzl";

const maxBytes = 8 * 1024 * 1024;
const imageTypes: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif",
};
const byPage = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

function openZip(buffer: Buffer) {
  return new Promise<ZipFile>((resolve, reject) =>
    fromBuffer(buffer, { lazyEntries: true, validateEntrySizes: true, strictFileNames: true },
      (error, archive) => error ? reject(error) : resolve(archive)));
}

export async function readChapterArchive(file: File): Promise<File[]> {
  if (!/\.(zip|cbz)$/i.test(file.name) || file.size > maxBytes) throw new Error("Invalid chapter archive");
  const archive = await openZip(Buffer.from(await file.arrayBuffer()));
  if (archive.entryCount > 200) {
    archive.close();
    throw new Error("Too many archive entries");
  }

  return new Promise((resolve, reject) => {
    let expandedBytes = 0;
    const pages: File[] = [];
    archive.on("error", reject);
    archive.on("end", () => resolve(pages.sort((a, b) => byPage.compare(a.name, b.name))));
    const fail = (error: unknown) => {
      archive.close();
      reject(error);
    };

    archive.on("entry", (entry: Entry) => {
      const name = entry.fileName;
      const mime = imageTypes[name.split(".").at(-1)?.toLowerCase() ?? ""];
      if (name.endsWith("/") || name.startsWith("__MACOSX/") || !mime) {
        archive.readEntry();
        return;
      }
      const fileMode = (entry.externalFileAttributes >>> 16) & 0o170000;
      expandedBytes += entry.uncompressedSize;
      if (fileMode === 0o120000 || entry.isEncrypted() || !entry.uncompressedSize ||
          expandedBytes > maxBytes || pages.length >= 60) {
        fail(new Error("Archive exceeds the safe chapter limits"));
        return;
      }
      archive.openReadStream(entry, (error, stream) => {
        if (error || !stream) { fail(error ?? new Error("Could not read archive entry")); return; }
        const buffers: Buffer[] = [];
        stream.on("data", (chunk) => buffers.push(Buffer.from(chunk)));
        stream.on("error", fail);
        stream.on("end", () => {
          pages.push(new File([Buffer.concat(buffers)], name, { type: mime }));
          archive.readEntry();
        });
      });
    });
    archive.readEntry();
  });
}
