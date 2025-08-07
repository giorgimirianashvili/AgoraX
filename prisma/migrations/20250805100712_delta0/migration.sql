/*
  Warnings:

  - You are about to drop the column `description` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `forbidVerification` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `product_ids` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `rating` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `recent_activities` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `total_dislikes` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `total_likes` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `total_prods_uploaded` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `total_sells` on the `user` table. All the data in the column will be lost.
  - You are about to drop the `product` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `bio` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "description",
DROP COLUMN "forbidVerification",
DROP COLUMN "phone",
DROP COLUMN "product_ids",
DROP COLUMN "rating",
DROP COLUMN "recent_activities",
DROP COLUMN "status",
DROP COLUMN "total_dislikes",
DROP COLUMN "total_likes",
DROP COLUMN "total_prods_uploaded",
DROP COLUMN "total_sells",
ADD COLUMN     "bio" TEXT NOT NULL,
ADD COLUMN     "groups" TEXT[],
ADD COLUMN     "ideology" TEXT[],
ADD COLUMN     "political_party" TEXT[],
ADD COLUMN     "posts_id" TEXT[];

-- DropTable
DROP TABLE "product";

-- CreateTable
CREATE TABLE "post" (
    "id" UUID NOT NULL,
    "identifier" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "ideology" TEXT NOT NULL,
    "media" TEXT[],
    "tags" TEXT[],
    "isAnonymous" BOOLEAN NOT NULL,
    "sources" TEXT[],

    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "group" (
    "id" UUID NOT NULL,
    "identifier" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "ideology" TEXT NOT NULL,
    "under_political_party" BOOLEAN NOT NULL,
    "owner_political_party" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "members" TEXT NOT NULL,
    "posts_id" TEXT NOT NULL,
    "profile_pic" TEXT NOT NULL,
    "background_pic" TEXT NOT NULL,

    CONSTRAINT "group_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "post_identifier_key" ON "post"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "group_identifier_key" ON "group"("identifier");
