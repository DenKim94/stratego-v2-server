import express from 'express';
import { pino } from 'pino';

const DEFAULT_PORT = 3002;

const logger = pino();
const app = express();
const port = Number(process.env.PORT ?? DEFAULT_PORT);

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  logger.info({ port }, 'Server gestartet');
});
