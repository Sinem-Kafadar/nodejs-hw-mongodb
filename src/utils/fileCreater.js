import { randomBytes } from 'node:crypto';

export const createFileName = (length = 16) =>
    `${randomBytes(length).toString('hex')}`;

