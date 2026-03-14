-- AlterTable
ALTER TABLE `Receipt` ADD COLUMN `targetLocationId` VARCHAR(191) NULL,
    ADD COLUMN `warehouseId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `Receipt` ADD CONSTRAINT `Receipt_warehouseId_fkey` FOREIGN KEY (`warehouseId`) REFERENCES `Warehouse`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Receipt` ADD CONSTRAINT `Receipt_targetLocationId_fkey` FOREIGN KEY (`targetLocationId`) REFERENCES `Location`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
