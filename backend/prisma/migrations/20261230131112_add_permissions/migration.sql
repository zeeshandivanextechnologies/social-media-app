-- AlterTable
ALTER TABLE "users" ADD COLUMN     "cameraPermission" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "micPermission" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "notifPermission" BOOLEAN NOT NULL DEFAULT false;
