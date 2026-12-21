const express = require("express");
const { nanoid } = require("nanoid");
const prisma = require("../utils/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

function cardMinutes() {
  return Number(process.env.CARD_REVEAL_MINUTES) || 15;
}

// Public: create order (checkout) — no payment gateway, returns a time-limited card
router.post("/", async (req, res) => {
  const { customerName, customerPhone, customerAddress, customerNote, items } = req.body || {};

  if (!customerName || !customerPhone || !customerAddress) {
    return res.status(400).json({ error: "نام، شماره تماس و آدرس الزامی است" });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "سبد خرید خالی است" });
  }

  // Validate products & compute total server-side (never trust client price)
  const productIds = items.map((i) => Number(i.productId));
  const products = await prisma.product.findMany({ where: { id: { in: productIds }, isActive: true } });
  const productMap = new Map(products.map((p) => [p.id, p]));

  let totalAmount = 0;
  const orderItemsData = [];
  for (const it of items) {
    const p = productMap.get(Number(it.productId));
    const qty = Math.max(1, Number(it.quantity) || 1);
    if (!p) return res.status(400).json({ error: `محصول با شناسه ${it.productId} یافت نشد` });
    if (p.stock < qty) return res.status(400).json({ error: `موجودی «${p.name}» کافی نیست` });
    totalAmount += p.price * qty;
    orderItemsData.push({ productId: p.id, name: p.name, quantity: qty, price: p.price });
  }

  const activeCard = await prisma.bankCard.findFirst({ where: { isActive: true } });
  if (!activeCard) {
    return res.status(503).json({ error: "در حال حاضر امکان ثبت سفارش وجود ندارد، لطفاً بعداً تلاش کنید" });
  }

  const expiresAt = new Date(Date.now() + cardMinutes() * 60 * 1000);

  const order = await prisma.order.create({
    data: {
      orderNumber: `ORD-${Date.now()}-${nanoid(4).toUpperCase()}`,
      customerName,
      customerPhone,
      customerAddress,
      customerNote,
      totalAmount,
      cardNumber: activeCard.cardNumber,
      cardHolder: activeCard.holderName,
      cardRevealExpiresAt: expiresAt,
      items: { create: orderItemsData },
    },
    include: { items: true },
  });

  // decrement stock
  for (const it of orderItemsData) {
    await prisma.product.update({ where: { id: it.productId }, data: { stock: { decrement: it.quantity } } });
  }

  res.status(201).json({
    orderNumber: order.orderNumber,
    totalAmount: order.totalAmount,
    items: order.items,
    card: {
      cardNumber: order.cardNumber,
      holderName: order.cardHolder,
      expiresAt: order.cardRevealExpiresAt,
    },
  });
});

// Public: re-fetch card info for an order within the allowed window
// (customer needs orderNumber + phone to prevent others from viewing it)
router.get("/:orderNumber/card", async (req, res) => {
  const { phone } = req.query;
  const order = await prisma.order.findUnique({ where: { orderNumber: req.params.orderNumber } });
  if (!order || order.customerPhone !== phone) {
    return res.status(404).json({ error: "سفارش یافت نشد" });
  }

  const expired = !order.cardRevealExpiresAt || new Date(order.cardRevealExpiresAt) < new Date();
  if (expired) {
    return res.status(410).json({ error: "زمان مشاهده شماره کارت برای این سفارش به پایان رسیده است. لطفاً با پشتیبانی تماس بگیرید." });
  }

  res.json({
    orderNumber: order.orderNumber,
    totalAmount: order.totalAmount,
    card: { cardNumber: order.cardNumber, holderName: order.cardHolder, expiresAt: order.cardRevealExpiresAt },
  });
});

// Public: list a customer's own orders by phone number (order tracking / "my account")
router.get("/by-phone", async (req, res) => {
  const { phone } = req.query;
  if (!phone) return res.status(400).json({ error: "شماره تماس الزامی است" });
  const orders = await prisma.order.findMany({
    where: { customerPhone: phone },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
});

// Admin: list orders
router.get("/", requireAuth, requireRole("admin"), async (req, res) => {
  const { status } = req.query;
  const where = status ? { status } : {};
  const orders = await prisma.order.findMany({ where, include: { items: true }, orderBy: { createdAt: "desc" } });
  res.json(orders);
});

// Admin: order detail
router.get("/admin/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const order = await prisma.order.findUnique({ where: { id: Number(req.params.id) }, include: { items: true } });
  if (!order) return res.status(404).json({ error: "سفارش یافت نشد" });
  res.json(order);
});

// Admin: update order status (confirm payment received, ship, cancel)
router.put("/admin/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const { status } = req.body || {};
  const allowed = ["pending", "confirmed", "shipped", "cancelled"];
  if (!allowed.includes(status)) return res.status(400).json({ error: "وضعیت نامعتبر است" });

  const order = await prisma.order.update({ where: { id: Number(req.params.id) }, data: { status } });
  res.json(order);
});

// Admin: extend card reveal window for an order (e.g. customer needs more time)
router.post("/admin/:id/extend-card", requireAuth, requireRole("admin"), async (req, res) => {
  const minutes = Number(req.body?.minutes) || cardMinutes();
  const expiresAt = new Date(Date.now() + minutes * 60 * 1000);
  const order = await prisma.order.update({
    where: { id: Number(req.params.id) },
    data: { cardRevealExpiresAt: expiresAt },
  });
  res.json({ orderNumber: order.orderNumber, expiresAt: order.cardRevealExpiresAt });
});

module.exports = router;
