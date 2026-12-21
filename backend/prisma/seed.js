const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const adminPass = await bcrypt.hash("Admin@12345", 10);
  const devPass = await bcrypt.hash("Dev@12345", 10);

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", password: adminPass, role: "admin", name: "مدیر فروشگاه" },
  });

  await prisma.user.upsert({
    where: { email: "dev@example.com" },
    update: {},
    create: { email: "dev@example.com", password: devPass, role: "developer", name: "برنامه‌نویس" },
  });

  const categoriesData = [
    {
      slug: "sofal-va-sofalgari",
      name: "سفال و سفالگری",
      description: "محصولات دست‌ساز سفالی با لعاب طبیعی",
      image: "/images/cat-pottery.jpg",
      metaTitle: "سفال دست‌ساز | فروشگاه صنایع دستی",
      metaDescription: "خرید انواع سفال دست‌ساز اصیل ایرانی",
    },
    {
      slug: "parche-va-baftani",
      name: "پارچه و بافتنی",
      description: "دست‌بافته‌های سنتی ایرانی",
      image: "/images/cat-textile.jpg",
      metaTitle: "دست‌بافته سنتی | فروشگاه صنایع دستی",
      metaDescription: "خرید انواع پارچه و بافتنی دست‌ساز",
    },
    {
      slug: "choob-va-monabbat",
      name: "چوب و منبت",
      description: "صنایع چوبی و منبت‌کاری دست‌ساز",
      image: "/images/cat-wood.jpg",
      metaTitle: "منبت چوب دست‌ساز | فروشگاه صنایع دستی",
      metaDescription: "خرید محصولات چوبی و منبت‌کاری اصیل",
    },
  ];

  const categories = {};
  for (const c of categoriesData) {
    categories[c.slug] = await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }

  const productsData = [
    {
      slug: "kase-sofali-dastsaz",
      name: "کاسه سفالی دست‌ساز",
      description: "کاسه سفالی دست‌ساز با لعاب طبیعی، مناسب دکوراسیون و پذیرایی.",
      price: 450000, compareAtPrice: 550000, stock: 12,
      images: ["/images/sample-product.jpg"], categorySlug: "sofal-va-sofalgari", isFeatured: true,
    },
    {
      slug: "guldan-sofali",
      name: "گلدان سفالی نقاشی‌شده",
      description: "گلدان سفالی با نقاشی دستی، مناسب دکوراسیون منزل.",
      price: 620000, stock: 8,
      images: ["/images/prod-2.jpg"], categorySlug: "sofal-va-sofalgari", isFeatured: true,
    },
    {
      slug: "roosari-dastbaf",
      name: "روسری دست‌باف سنتی",
      description: "روسری با الگوی سنتی، بافته‌شده با نخ طبیعی.",
      price: 380000, compareAtPrice: 420000, stock: 15,
      images: ["/images/prod-3.jpg"], categorySlug: "parche-va-baftani", isFeatured: true,
    },
    {
      slug: "jaame-choobi-manbat",
      name: "جاجعبه چوبی منبت‌کاری",
      description: "جعبه چوبی با طرح منبت دست‌ساز، مناسب هدیه.",
      price: 890000, stock: 6,
      images: ["/images/cat-wood.jpg"], categorySlug: "choob-va-monabbat", isFeatured: true,
    },
  ];

  for (const p of productsData) {
    const { categorySlug, images, ...rest } = p;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...rest, images: JSON.stringify(images), categoryId: categories[categorySlug].id },
    });
  }

  const existingCard = await prisma.bankCard.findFirst();
  if (!existingCard) {
    await prisma.bankCard.create({
      data: { cardNumber: "6037-9975-1234-5678", holderName: "علی رضایی", isActive: true },
    });
  }

  const content = {
    home_hero_title: "صنایع دستی اصیل ایرانی",
    home_hero_subtitle: "خرید مستقیم از هنرمندان، با کیفیت تضمینی",
    footer_about: "این فروشگاه محصولات دست‌ساز صنایع‌دستی را با کیفیت بالا عرضه می‌کند.",
    checkout_instructions: "پس از ثبت سفارش، شماره کارت به شما نمایش داده می‌شود. لطفاً مبلغ را واریز کرده و رسید را نزد خود نگه دارید.",
  };
  for (const [key, value] of Object.entries(content)) {
    await prisma.siteContent.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  const seo = {
    site_title: "دست‌ساز — صنایع دستی اصیل ایرانی",
    site_description: "خرید آنلاین محصولات دست‌ساز اصیل ایرانی",
    og_image: "/images/og-cover.jpg",
    google_analytics_id: "",
    google_site_verification: "",
  };
  for (const [key, value] of Object.entries(seo)) {
    await prisma.seoSetting.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  console.log("Seed completed.");
  console.log("Admin login: admin@example.com / Admin@12345");
  console.log("Developer login: dev@example.com / Dev@12345");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
