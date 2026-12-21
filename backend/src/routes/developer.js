const express = require("express");
const prisma = require("../utils/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireRole("developer"));

// ---- SEO settings (site_title, site_description, og_image, google_analytics_id,
// google_site_verification, robots_extra, default_meta_title_pattern, ...) ----
router.get("/seo", async (req, res) => {
  const items = await prisma.seoSetting.findMany();
  res.json(items);
});

router.put("/seo/:key", async (req, res) => {
  const { value } = req.body || {};
  const item = await prisma.seoSetting.upsert({
    where: { key: req.params.key },
    update: { value: value ?? "" },
    create: { key: req.params.key, value: value ?? "" },
  });
  res.json(item);
});

// ---- Technical settings (cache TTL, maintenance mode, custom head scripts, etc.) ----
router.get("/technical", async (req, res) => {
  const items = await prisma.technicalSetting.findMany();
  res.json(items);
});

router.put("/technical/:key", async (req, res) => {
  const { value } = req.body || {};
  const item = await prisma.technicalSetting.upsert({
    where: { key: req.params.key },
    update: { value: value ?? "" },
    create: { key: req.params.key, value: value ?? "" },
  });
  res.json(item);
});

// per-product / per-category meta is already editable via /api/products and /api/categories
// (metaTitle, metaDescription fields) — developer panel can call those same admin-protected
// routes if the developer's token also has product/category edit rights. Here we simply expose
// a convenience list for the developer to review current SEO fields across content:
router.get("/seo/overview", async (req, res) => {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({ select: { id: true, name: true, slug: true, metaTitle: true, metaDescription: true } }),
    prisma.category.findMany({ select: { id: true, name: true, slug: true, metaTitle: true, metaDescription: true } }),
  ]);
  res.json({ products, categories });
});

module.exports = router;
