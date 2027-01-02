import http from 'http';
import app from './app';
import { env } from './config/env';
import { connectDatabase, prisma } from './database/prisma';

const server = http.createServer(app);

async function bootstrap() {
  await connectDatabase();

  server.listen(env.PORT, () => {
    console.log(`🚀 Kanso backend running on http://localhost:${env.PORT}`);
    console.log(`🩺 Health check: http://localhost:${env.PORT}/health`);
  });
}

bootstrap();

// Graceful Shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});
