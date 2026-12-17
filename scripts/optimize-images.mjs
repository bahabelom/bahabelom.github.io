// Converts source photos in /assets into responsive AVIF + WebP files in /public/images.
// Run after replacing assets/profile-source.jpeg:  npm run images
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const jobs = [{ src: "assets/profile-source.jpeg", name: "profile", widths: [160, 320], aspect: 1 }];

await mkdir("public/images", { recursive: true });

for (const job of jobs) {
  for (const width of job.widths) {
    const height = Math.round(width / job.aspect);
    const pipeline = sharp(job.src).resize(width, height, { fit: "cover", position: "attention" });
    await pipeline.clone().avif({ quality: 60 }).toFile(`public/images/${job.name}-${width}.avif`);
    await pipeline.clone().webp({ quality: 78 }).toFile(`public/images/${job.name}-${width}.webp`);
    console.log(`✓ ${job.name}-${width} (.avif, .webp)`);
  }
}
