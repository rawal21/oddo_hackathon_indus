-- AlterTable
ALTER TABLE `Delivery` ADD COLUMN `customerName` VARCHAR(191) NULL,
    ADD COLUMN `customerReference` VARCHAR(191) NULL,
    ADD COLUMN `sourceLocationId` VARCHAR(191) NULL,
    ADD COLUMN `warehouseId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `Delivery` ADD CONSTRAINT `Delivery_warehouseId_fkey` FOREIGN KEY (`warehouseId`) REFERENCES `Warehouse`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Delivery` ADD CONSTRAINT `Delivery_sourceLocationId_fkey` FOREIGN KEY (`sourceLocationId`) REFERENCES `Location`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
