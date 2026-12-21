const express = require("express");
const { nanoid } = require("nanoid");
const prisma = require("../utils/prisma");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Public: create a support ticket
router.post("/", async (req, res) => {
  const { customerName, customerPhone, subject, message } = req.body || {};
  if (!customerName || !customerPhone || !subject || !message) {
    return res.status(400).json({ error: "نام، شماره تماس، موضوع و متن پیام الزامی است" });
  }

  const ticket = await prisma.ticket.create({
    data: {
      ticketNumber: `TCK-${Date.now()}-${nanoid(4).toUpperCase()}`,
      customerName,
      customerPhone,
      subject,
      messages: { create: [{ sender: "customer", message }] },
    },
    include: { messages: true },
  });

  res.status(201).json(ticket);
});

// Public: view a ticket by number + phone (for the customer to track replies)
router.get("/:ticketNumber", async (req, res) => {
  const { phone } = req.query;
  const ticket = await prisma.ticket.findUnique({
    where: { ticketNumber: req.params.ticketNumber },
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });
  if (!ticket || ticket.customerPhone !== phone) {
    return res.status(404).json({ error: "تیکت یافت نشد" });
  }
  res.json(ticket);
});

// Public: list tickets by phone number (customer's own tickets)
router.get("/", async (req, res) => {
  const { phone } = req.query;
  if (!phone) return res.status(400).json({ error: "شماره تماس الزامی است" });
  const tickets = await prisma.ticket.findMany({
    where: { customerPhone: phone },
    orderBy: { createdAt: "desc" },
  });
  res.json(tickets);
});

// Public: customer adds a follow-up message to their ticket
router.post("/:ticketNumber/messages", async (req, res) => {
  const { phone, message } = req.body || {};
  if (!message) return res.status(400).json({ error: "متن پیام الزامی است" });

  const ticket = await prisma.ticket.findUnique({ where: { ticketNumber: req.params.ticketNumber } });
  if (!ticket || ticket.customerPhone !== phone) return res.status(404).json({ error: "تیکت یافت نشد" });

  await prisma.ticketMessage.create({ data: { ticketId: ticket.id, sender: "customer", message } });
  await prisma.ticket.update({ where: { id: ticket.id }, data: { status: "open" } });
  res.status(201).json({ success: true });
});

// Admin: list all tickets
router.get("/admin/all", requireAuth, requireRole("admin"), async (req, res) => {
  const { status } = req.query;
  const where = status ? { status } : {};
  const tickets = await prisma.ticket.findMany({ where, orderBy: { createdAt: "desc" } });
  res.json(tickets);
});

// Admin: ticket detail with messages
router.get("/admin/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const ticket = await prisma.ticket.findUnique({
    where: { id: Number(req.params.id) },
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });
  if (!ticket) return res.status(404).json({ error: "تیکت یافت نشد" });
  res.json(ticket);
});

// Admin: reply to a ticket
router.post("/admin/:id/reply", requireAuth, requireRole("admin"), async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "متن پاسخ الزامی است" });

  const ticket = await prisma.ticket.findUnique({ where: { id: Number(req.params.id) } });
  if (!ticket) return res.status(404).json({ error: "تیکت یافت نشد" });

  await prisma.ticketMessage.create({ data: { ticketId: ticket.id, sender: "admin", message } });
  const updated = await prisma.ticket.update({ where: { id: ticket.id }, data: { status: "answered" } });
  res.json(updated);
});

// Admin: close a ticket
router.put("/admin/:id/close", requireAuth, requireRole("admin"), async (req, res) => {
  const ticket = await prisma.ticket.update({ where: { id: Number(req.params.id) }, data: { status: "closed" } });
  res.json(ticket);
});

module.exports = router;
