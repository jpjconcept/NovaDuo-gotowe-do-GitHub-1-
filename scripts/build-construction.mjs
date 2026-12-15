import { createHash } from "node:crypto";
import { constants, copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import exifr from "exifr";
import decodeHeic from "heic-decode";
import sharp from "sharp";

const source = "public/images/budowa";
const output = "/images/realizacja-webp";
const cache = ".next/cache/novaduo";
const manifests = "lib/generated-construction";
const descriptions = JSON.parse(await readFile(new URL("./construction-alt.json", import.meta.url)));
const thumbnails = [360, 480, 800, 1200];
const preview = 2560;

async function* findPhotos(dir = "") {
  for (const entry of await readdir(path.join(source, dir), { withFileTypes: true })) {
    const name = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) yield* findPhotos(name);
    else if (entry.isFile() && /\.(jpe?g|png|webp|heic|heif)$/i.test(name)) yield name;
    else console.warn("Budowa – pominięto plik:", name);
  }
}

async function captureTime(buffer, name) {
  try {
    // Sharp wyodrębnia EXIF także z WebP. Parser TIFF oczekuje danych bez nagłówka Exif.
    const { exif } = await sharp(buffer).metadata();
    if (exif) {
      const tags = await exifr.parse(exif.subarray(exif.toString("ascii", 0, 4) === "Exif" ? 6 : 0), {
        pick: ["DateTimeOriginal", "CreateDate", "OffsetTimeOriginal"],
        reviveValues: false,
      });
      const date = tags?.DateTimeOriginal || tags?.CreateDate;
      const iso = date?.replace(/^(\d{4}):(\d\d):(\d\d) /, "$1-$2-$3T");
      const time = Date.parse(iso + (tags?.OffsetTimeOriginal || "Z"));
      if (Number.isFinite(time)) return time;
    }
  } catch {
    console.warn("Budowa – nie udało się odczytać EXIF:", name);
  }
  const match = path.basename(name).match(/(20\d\d)[-_]?(\d\d)[-_]?(\d\d)(?:[_ -]?(\d\d)(\d\d)(\d\d))?/);
  if (match) {
    const [, year, month, day, hour = "00", minute = "00", second = "00"] = match;
    const time = Date.parse(`${year}-${month}-${day}T${hour}:${minute}:${second}Z`);
    if (Number.isFinite(time)) return time;
  }
  return (await stat(path.join(source, name))).mtimeMs;
}

async function decode(buffer, name) {
  if (!/\.hei[cf]$/i.test(name)) return sharp(buffer).autoOrient();
  // libheif uwzględnia już obrót zapisany w kontenerze HEIC.
  const { data, width, height } = await decodeHeic({ buffer });
  return sharp(data, { raw: { width, height, channels: 4 } });
}

async function prepare(name) {
  const buffer = await readFile(path.join(source, name));
  const time = await captureTime(buffer, name);
  const id = createHash("sha256").update("v1:" + name).update(buffer).digest("hex").slice(0, 16);
  const candidates = new Map();
  let photo;
  for (const size of [...thumbnails, preview]) {
    const file = `${id}-${size}.webp`;
    const cached = path.join(cache, file);
    const large = size === preview;
    let width;
    try {
      ({ width } = await sharp(cached).metadata());
    } catch {
      photo ??= await decode(buffer, name);
      // Bez zachowywania metadanych źródła, w tym EXIF i GPS.
      ({ width } = await photo.clone()
        .resize({ width: size, height: large ? size : undefined, fit: "inside", withoutEnlargement: true })
        .webp({ quality: large ? 89 : 80 })
        .toFile(cached));
    }
    // Nazwa zawiera skrót źródła. Nie nadpisuj identycznego pliku otwartego np. w podglądzie Windows.
    try {
      await copyFile(cached, path.join("public", output, file), constants.COPYFILE_EXCL);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    if (!large) candidates.set(width, `${output}/${file}`);
  }
  return {
    time,
    src: `${output}/${id}-${preview}.webp`,
    thumbnail: candidates.values().next().value,
    srcSet: Array.from(candidates, ([width, url]) => `${url} ${width}w`).join(", "),
    alt: descriptions[name] || `Budowa domów NovaDuo w Pogroszewie – ${new Date(time).toLocaleDateString("pl-PL", { timeZone: "Europe/Warsaw" })}`,
  };
}

for (const dir of [cache, manifests, path.join("public", output)]) {
  await mkdir(dir, { recursive: true });
}
const photos = [];
for await (const name of findPhotos()) {
  try {
    photos.push(await prepare(name));
  } catch (error) {
    throw new Error(`Budowa – błąd przetwarzania ${name}`, { cause: error });
  }
}
photos.sort((a, b) => b.time - a.time || a.src.localeCompare(b.src));
const images = photos.map(({ time, ...image }) => image);
await writeFile(path.join(manifests, "gallery.json"), JSON.stringify(images));
await writeFile(path.join(manifests, "latest.json"), JSON.stringify(images.slice(0, 3)));
console.log("Budowa – liczba zdjęć:", images.length);
