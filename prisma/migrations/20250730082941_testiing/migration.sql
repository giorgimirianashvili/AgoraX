/*
  Warnings:

  - Added the required column `verification_retries` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user" ADD COLUMN     "verification_retries" INTEGER NOT NULL;
