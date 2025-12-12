import { promises as fs } from "fs";
import path from "path";

export async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

export async function saveFile(buffer: Buffer, targetPath: string) {
  const dir = path.dirname(targetPath);
  await ensureDir(dir);
  await fs.writeFile(targetPath, buffer);
}

