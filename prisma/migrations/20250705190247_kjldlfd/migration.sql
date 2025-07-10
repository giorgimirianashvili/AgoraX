/*
  Warnings:

  - Added the required column `description` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rating` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_dislikes` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_likes` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_prods_uploaded` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_sells` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user" ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "rating" INTEGER NOT NULL,
ADD COLUMN     "recent_activities" TEXT[],
ADD COLUMN     "status" TEXT NOT NULL,
ADD COLUMN     "total_dislikes" INTEGER NOT NULL,
ADD COLUMN     "total_likes" INTEGER NOT NULL,
ADD COLUMN     "total_prods_uploaded" INTEGER NOT NULL,
ADD COLUMN     "total_sells" INTEGER NOT NULL;
