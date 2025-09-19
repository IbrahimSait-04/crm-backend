import express from "express";
import validateObjectId from "../middleware/validateObjectId.js";
import { createCase, deleteCaseById, getAllCases, getCaseById, updateCaseById } from "../controllers/caseController.js";

const caseRouter = express.Router();

// Only logged-in users can access these routes
caseRouter.post("/",  createCase);
caseRouter.get("/",  getAllCases);
caseRouter.get("/:id", validateObjectId, getCaseById);
caseRouter.put("/:id",  validateObjectId, updateCaseById);
caseRouter.delete("/:id", validateObjectId, deleteCaseById);

export default caseRouter;
