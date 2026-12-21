const express = require("express");
const prisma = require("../utils/prisma");

const router = express.Router();

// GET /api/public/content -> { key: value, ... }  (used to render editable texts on the store)
router.get("/content", async (req, res) => {
  const items = await prisma.siteContent.findMany();
  const map = {};
  items.forEach((i) => (map[i.key] = i.value));
  res.json(map);
});

// GET /api/public/seo -> { key: value, ... } (global SEO settings)
router.get("/seo", async (req, res) => {
  const items = await prisma.seoSetting.findMany();
  const map = {};
  items.forEach((i) => (map[i.key] = i.value));
  res.json(map);
});

module.exports = router;
