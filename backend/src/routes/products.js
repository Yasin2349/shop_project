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

function serialize(product) {
  return { ...product, images: JSON.parse(product.images || "[]") };
}

// Public: list products (filter by category slug, search, featured, pagination)
router.get("/", async (req, res) => {
  const { category, q, featured, page = 1, limit = 20 } = req.query;
  const where = { isActive: true };

  if (category) {
    const cat = await prisma.category.findUnique({ where: { slug: category } });
    if (!cat) return res.json({ items: [], total: 0 });
    where.categoryId = cat.id;
  }
  if (q) where.name = { contains: q };
  if (featured === "true") where.isFeatured = true;

  const take = Math.min(Number(limit) || 20, 100);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

  const [items, total] = await Promise.all([
    prisma.product.findMany({ where, include: { category: true }, take, skip, orderBy: { createdAt: "desc" } }),
    prisma.product.count({ where }),
  ]);

  res.json({ items: items.map(serialize), total, page: Number(page), limit: take });
});

// Public: single product by slug
router.get("/:slug", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: { category: true },
  });
  if (!product || !product.isActive) return res.status(404).json({ error: "محصول یافت نشد" });
  res.json(serialize(product));
});

// Admin: create product
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  const { name, description, price, compareAtPrice, stock, images, categoryId, isFeatured, metaTitle, metaDescription } = req.body || {};
  if (!name || price === undefined) return res.status(400).json({ error: "نام و قیمت محصول الزامی است" });

  let slug = slugify(name);
  const exists = await prisma.product.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now()}`;

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      description,
      price: Number(price),
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
      stock: Number(stock) || 0,
      images: JSON.stringify(images || []),
      categoryId: categoryId || null,
      isFeatured: !!isFeatured,
      metaTitle,
      metaDescription,
    },
  });
  res.status(201).json(serialize(product));
});

// Admin: update product
router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  const body = req.body || {};
  const data = {};
  ["name", "description", "categoryId", "metaTitle", "metaDescription", "isFeatured", "isActive"].forEach((k) => {
    if (body[k] !== undefined) data[k] = body[k];
  });
  if (body.price !== undefined) data.price = Number(body.price);
  if (body.compareAtPrice !== undefined) data.compareAtPrice = body.compareAtPrice ? Number(body.compareAtPrice) : null;
  if (body.stock !== undefined) data.stock = Number(body.stock);
  if (body.images !== undefined) data.images = JSON.stringify(body.images);

  const product = await prisma.product.update({ where: { id }, data });
  res.json(serialize(product));
});

// Admin: delete product
router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await prisma.product.delete({ where: { id } });
  res.json({ success: true });
});

module.exports = router;
