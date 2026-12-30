import sharp from "sharp";

export async function editorialImage(file: File) {
  if (!file.size || file.size > 8 * 1024 * 1024) throw new Error("Choose an image under 8 MB.");
  const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25000000, failOn: "error" });
  const metadata = await image.metadata();
  if (!["jpeg", "png", "webp", "heif"].includes(metadata.format ?? "")) throw new Error("Unsupported image.");
  return image.rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer({ resolveWithObject: true });
}
