import { Router } from "express";
import * as userController from "./user.controller";
import * as userValidation from "./user.validation";
import { catchError } from "../common/middleware/catch-error.middleware";

const router = Router();
const validate = userValidation.validate;

router.get("/", userController.getUser);
router.get("/profile", userController.getProfile);
router.put("/profile", validate(userValidation.updateProfileSchema), userController.updateProfile);
router.put("/profile/change-password", validate(userValidation.changePasswordSchema), userController.changePassword);

export default router;
