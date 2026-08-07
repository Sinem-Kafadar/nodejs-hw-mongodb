import swaggerUi from 'swagger-ui-express';
import fs from 'node:fs';

const swaggerDocument = JSON.parse(
  fs.readFileSync('./docs/swagger.json', 'utf-8'),
);

export const swaggerDocs = [
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument),
];
