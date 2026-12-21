export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;
  const siteUrl = config.public.siteUrl;

  let products: any[] = [];
  let categories: any[] = [];
  try {
    const [prodRes, catRes] = await Promise.all([
      $fetch<any>(`${apiBase}/products`, { params: { limit: 200 } }),
      $fetch<any>(`${apiBase}/categories`),
    ]);
    products = prodRes.items || [];
    categories = catRes || [];
  } catch (e) {
    // backend unreachable — return a minimal sitemap instead of failing
  }

  const staticUrls = [``, `/cart`];
  const urls = [
    ...staticUrls.map((u) => `${siteUrl}${u}`),
    ...categories.map((c: any) => `${siteUrl}/category/${c.slug}`),
    ...products.map((p: any) => `${siteUrl}/product/${p.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>`;

  setHeader(event, "content-type", "application/xml");
  return body;
});
