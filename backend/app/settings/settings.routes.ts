import { Router } from "express";
import * as supplierController from "../suppliers/suppliers.controller";
import * as locationController from "../locations/locations.controller";
import * as warehouseController from "../warehouse/warehouse.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";

const router = Router();

router.use(authenticateJwt);

// Warehouses
router.get("/warehouses", warehouseController.getAllWarehouses);
router.post("/warehouses", warehouseController.createWarehouse);
router.put("/warehouses/:id", warehouseController.updateWarehouse);
router.delete("/warehouses/:id", warehouseController.deleteWarehouse);

// Locations
router.get("/locations", locationController.getAllLocations);
router.get("/warehouses/:warehouseId/locations", locationController.getByWarehouse);
router.post("/locations", locationController.createLocation);
router.put("/locations/:id", locationController.updateLocation);
router.delete("/locations/:id", locationController.deleteLocation);

// Suppliers
router.get("/suppliers", supplierController.getAllSuppliers);
router.post("/suppliers", supplierController.createSupplier);
router.put("/suppliers/:id", supplierController.updateSupplier);
router.delete("/suppliers/:id", supplierController.deleteSupplier);

export default router;
