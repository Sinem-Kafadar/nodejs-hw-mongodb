import { swaggerDocs } from './middlewares/swaggerDocs.js';
import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import pinoHttp from 'pino-http';


import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';

const logger = pino();
const pinoMiddleware = pinoHttp({ logger });

export const setupServer = () => {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());
  app.use(pinoMiddleware);

  app.use('/api-docs', swaggerDocs);

  

  app.use(notFoundHandler);
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};
