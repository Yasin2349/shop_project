const express = require("express");
const bcrypt = require("bcryptjs");
const prisma = require("../utils/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireRole("admin"));

// ---- Dashboard ----
router.get("/dashboard", async (req, res) => {
  const [productCount, orderCount, pendingOrders, revenueAgg] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.order.aggregate({ _sum: { totalAmount: true }, where: { status: { in: ["confirmed", "shipped"] } } }),
  ]);
  res.json({
    productCount,
    orderCount,
    pendingOrders,
    revenue: revenueAgg._sum.totalAmount || 0,
  });
});

// ---- Bank cards (the digital card shown to customers at checkout) ----
router.get("/cards", async (req, res) => {
  const cards = await prisma.bankCard.findMany({ orderBy: { id: "desc" } });
  res.json(cards);
});

router.post("/cards", async (req, res) => {
  const { cardNumber, holderName, isActive } = req.body || {};
  if (!cardNumber || !holderName) return res.status(400).json({ error: "شماره کارت و نام صاحب کارت الزامی است" });

  // only one active card at a time (the one used at checkout)
  if (isActive) {
    await prisma.bankCard.updateMany({ data: { isActive: false }, where: {} });
  }
  const card = await prisma.bankCard.create({ data: { cardNumber, holderName, isActive: !!isActive } });
  res.status(201).json(card);
});

router.put("/cards/:id/activate", async (req, res) => {
  await prisma.bankCard.updateMany({ data: { isActive: false }, where: {} });
  const card = await prisma.bankCard.update({ where: { id: Number(req.params.id) }, data: { isActive: true } });
  res.json(card);
});

router.delete("/cards/:id", async (req, res) => {
  await prisma.bankCard.delete({ where: { id: Number(req.params.id) } });
  res.json({ success: true });
});

// ---- Site content (editable texts across the store: hero title, banners, footer, about, etc.) ----
router.get("/content", async (req, res) => {
  const items = await prisma.siteContent.findMany();
  res.json(items);
});

router.put("/content/:key", async (req, res) => {
  const { value } = req.body || {};
  const item = await prisma.siteContent.upsert({
    where: { key: req.params.key },
    update: { value: value ?? "" },
    create: { key: req.params.key, value: value ?? "" },
  });
  res.json(item);
});

// ---- Admin user management (create other admins if needed) ----
router.post("/users", async (req, res) => {
  const { email, password, name, role } = req.body || {};
  if (!email || !password || !["admin", "developer"].includes(role)) {
    return res.status(400).json({ error: "ایمیل، رمز عبور و نقش معتبر (admin/developer) الزامی است" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: hashed, name, role } });
  res.status(201).json({ id: user.id, email: user.email, role: user.role, name: user.name });
});

module.exports = router;
