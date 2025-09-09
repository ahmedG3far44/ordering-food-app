import { Router } from "express";

const router = Router();

router.post("/register", (req, res) => {
  res.json({ data: "hello" });
});
router.post("/login", (req, res) => {
  res.json({ data: "hello" });
});

export default router;
