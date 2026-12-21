const express = require("express");
const prisma = require("../utils/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

function slugify(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, "");
}

// Public: list active categories (with children)
router.get("/", async (req, res) => {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  res.json(categories);
});

// Public: single category by slug (with products)
router.get("/:slug", async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.slug },
    include: { products: { where: { isActive: true } }, children: true },
  });
  if (!category) return res.status(404).json({ error: "دسته‌بندی یافت نشد" });
  res.json(category);
});

// Admin: create category
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  const { name, description, image, parentId, metaTitle, metaDescription, sortOrder } = req.body || {};
  if (!name) return res.status(400).json({ error: "نام دسته‌بندی الزامی است" });

  let slug = slugify(name);
  const exists = await prisma.category.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now()}`;

  const category = await prisma.category.create({
    data: {
      name,
      slug,
      description,
      image,
      parentId: parentId || null,
      metaTitle,
      metaDescription,
      sortOrder: sortOrder || 0,
    },
  });
  res.status(201).json(category);
});

// Admin: update category
router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  const { name, description, image, parentId, metaTitle, metaDescription, sortOrder, isActive } = req.body || {};
  const data = { description, image, metaTitle, metaDescription };
  if (name) data.name = name;
  if (parentId !== undefined) data.parentId = parentId || null;
  if (sortOrder !== undefined) data.sortOrder = sortOrder;
  if (isActive !== undefined) data.isActive = isActive;

  const category = await prisma.category.update({ where: { id }, data });
  res.json(category);
});

// Admin: delete category
router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await prisma.category.delete({ where: { id } });
  res.json({ success: true });
});

module.exports = router;
