import { Router } from "express";

const router = Router();

router.post("/register", (req, res) => {
  res.status(501).json({ message: "Not implemented" });
});

export default router;
