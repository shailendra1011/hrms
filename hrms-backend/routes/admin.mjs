import express from 'express';
const adminRouter = express.Router();

import { CheckAuthMiddleware } from "../app/Middleware/CheckAuthMiddleware.mjs"
import { AuthController } from '../app/Controllers/Admin/AuthController.mjs';
import { EmployeeController } from '../app/Controllers/Admin/EmployeeController.mjs';



adminRouter.post("/login", AuthController.login);
adminRouter.post("/forgot/password/", AuthController.forgotPassword);
adminRouter.post("/update/password", AuthController.updatePassword);
adminRouter.post("/add-Edit/employee", EmployeeController.addEditEmployee);
adminRouter.get("/get/employees", EmployeeController.getEmployees);




export { adminRouter };
