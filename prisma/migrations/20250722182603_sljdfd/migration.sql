/*
  Warnings:

  - You are about to drop the column `category` on the `product` table. All the data in the column will be lost.
  - You are about to drop the column `dimension_x` on the `product` table. All the data in the column will be lost.
  - You are about to drop the column `dimension_y` on the `product` table. All the data in the column will be lost.
  - You are about to drop the column `dimension_z` on the `product` table. All the data in the column will be lost.
  - Added the required column `dimensions` to the `product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "product" DROP COLUMN "category",
DROP COLUMN "dimension_x",
DROP COLUMN "dimension_y",
DROP COLUMN "dimension_z",
ADD COLUMN     "dimensions" TEXT NOT NULL;
