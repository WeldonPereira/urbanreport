import express from "express";
import IssueController from "../controllers/IssueController.js";
import checkToken from "../helpers/verify-token.js";
import { imageUpload } from "../helpers/image-upload.js";

import verifyToken from "../helpers/verify-token.js";
const router = express.Router();

router.post(
  "/create",
  checkToken,
  imageUpload.array("images"),
  IssueController.create,
);

router.get("/", IssueController.getAll);
router.get("/myissues", checkToken, IssueController.getAllUserIssues);
router.get("/:id", IssueController.getIssueById);
router.delete("/:id", checkToken, IssueController.removeIssueById);
router.patch(
  "/:id",
  checkToken,
  imageUpload.array("images"),
  IssueController.updateIssue,
);
router.patch("/upvote/:id", checkToken, IssueController.upvoteIssue);
router.post("/:id/comment", verifyToken, IssueController.addComment);
router.patch("/conclude/:id", checkToken, IssueController.concludeIssue);

export default router;
