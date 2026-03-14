/*
  Warnings:

  - You are about to drop the column `countedQty` on the `Adjustment` table. All the data in the column will be lost.
  - You are about to drop the column `difference` on the `Adjustment` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `Adjustment` table. All the data in the column will be lost.
  - You are about to drop the column `systemQty` on the `Adjustment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[reference]` on the table `Adjustment` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `reference` to the `Adjustment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Adjustment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `warehouseId` to the `Adjustment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Adjustment` DROP FOREIGN KEY `Adjustment_productId_fkey`;

-- DropIndex
DROP INDEX `Adjustment_productId_fkey` ON `Adjustment`;

-- AlterTable
ALTER TABLE `Adjustment` DROP COLUMN `countedQty`,
    DROP COLUMN `difference`,
    DROP COLUMN `productId`,
    DROP COLUMN `systemQty`,
    ADD COLUMN `reference` VARCHAR(191) NOT NULL,
    ADD COLUMN `status` ENUM('DRAFT', 'READY', 'WAITING', 'DONE', 'CANCELED') NOT NULL DEFAULT 'DRAFT',
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `warehouseId` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `AdjustmentLine` (
    `id` VARCHAR(191) NOT NULL,
    `adjustmentId` VARCHAR(191) NOT NULL,
    `productId` VARCHAR(191) NOT NULL,
    `quantity` INTEGER NOT NULL,
    `systemQty` INTEGER NOT NULL,
    `countedQty` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Adjustment_reference_key` ON `Adjustment`(`reference`);

-- AddForeignKey
ALTER TABLE `Adjustment` ADD CONSTRAINT `Adjustment_warehouseId_fkey` FOREIGN KEY (`warehouseId`) REFERENCES `Warehouse`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AdjustmentLine` ADD CONSTRAINT `AdjustmentLine_adjustmentId_fkey` FOREIGN KEY (`adjustmentId`) REFERENCES `Adjustment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AdjustmentLine` ADD CONSTRAINT `AdjustmentLine_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
