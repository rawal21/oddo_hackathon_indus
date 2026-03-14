import { Router } from "express";
import authRoutes from "../auth/auth.routes";
import productRoutes from "../products/products.routes";
import orderRoutes from "../orders/order.routes";
import warehouseRoutes from "../warehouse/warehouse.routes";
import dashboardRoutes from "../dashboard/dashboard.routes";
import categoryRoutes from "../category/category.routes";
import receiptRoutes from "../receipts/receipts.routes";
import deliveryRoutes from "../deliveries/deliveries.routes";
import transferRoutes from "../transfers/transfers.routes";
import adjustmentRoutes from "../adjustments/adjustments.routes";
import ledgerRoutes from "../ledger/ledger.routes";
import settingsRoutes from "../settings/settings.routes";
import alertsRoutes from "../alerts/alerts.routes";
import userRoutes from "../user/user.routes";

const router = Router();

// Health check
router.get("/health", (req, res) => {
    res.send({ status: "ok" });
});

// Auth routes
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/warehouses", warehouseRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/categories", categoryRoutes);
router.use("/receipts", receiptRoutes);
router.use("/deliveries", deliveryRoutes);
router.use("/transfers", transferRoutes);
router.use("/adjustments", adjustmentRoutes);
router.use("/ledger", ledgerRoutes);
router.use("/settings", settingsRoutes);
router.use("/alerts", alertsRoutes);
router.use("/user", userRoutes);

export default router;
