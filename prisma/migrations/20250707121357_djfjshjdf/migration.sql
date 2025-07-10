/*
  Warnings:

  - Added the required column `brand` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `color` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dimension_x` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dimension_y` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dimension_z` to the `product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weight` to the `product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "product" ADD COLUMN     "brand" TEXT NOT NULL,
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "color" TEXT NOT NULL,
ADD COLUMN     "dimension_x" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "dimension_y" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "dimension_z" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "weight" DOUBLE PRECISION NOT NULL;
