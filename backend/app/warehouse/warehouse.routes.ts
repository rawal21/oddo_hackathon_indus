import { Router } from "express";
import * as warehouseController from "./warehouse.controller";

const router = Router();

router.post("/", warehouseController.createWarehouse);
router.get("/", warehouseController.getAllWarehouses);
router.get("/:id", warehouseController.getWarehouseById);
router.put("/:id", warehouseController.updateWarehouse);
router.delete("/:id", warehouseController.deleteWarehouse);

export default router;
