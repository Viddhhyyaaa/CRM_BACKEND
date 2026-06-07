import express from "express";
import {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus
} from "../controllers/enquiryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createEnquiry);
router.get("/", protect, getAllEnquiries);
router.put("/:id", protect, updateEnquiryStatus);

export default router;
