-- AlterTable
ALTER TABLE `Product` MODIFY `stockStatus` ENUM('NORMAL', 'LOW', 'OUT') NOT NULL DEFAULT 'OUT';
