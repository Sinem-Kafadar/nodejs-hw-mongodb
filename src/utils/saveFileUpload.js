import fs from 'node:fs/promises';
import path from 'node:path';

const uploadDir = path.join(process.cwd(), 'uploads');

export const saveFileToUploadDir = async (file) => {
  await fs.mkdir(uploadDir, { recursive: true });

  const newPath = path.join(uploadDir, file.filename);

  await fs.rename(file.path, newPath);

  return `/uploads/${file.filename}`;
};
