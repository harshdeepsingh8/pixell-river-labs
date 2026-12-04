import { getAuth } from "@clerk/express";
import { Router } from "express";
import type { RequestHandler } from "express";
import {
  addEmployee,
  addOrganizationPerson,
  listDepartments,
  listRoles,
} from "../controllers/directoryController";

export const directoryRoutes = Router();

const requireSignedIn: RequestHandler = (req, res, next) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({
      success: false,
      errors: { form: "Log in to add an entry." },
    });
    return;
  }

  next();
};

directoryRoutes.get("/departments", listDepartments);
directoryRoutes.get("/roles", listRoles);
directoryRoutes.post("/employees", requireSignedIn, addEmployee);
directoryRoutes.post("/roles", requireSignedIn, addOrganizationPerson);