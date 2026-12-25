export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = url.origin;

    if (url.pathname === "/google3f0d13300c938ecf.html") {
      return new Response("google-site-verification: google3f0d13300c938ecf.html", {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      });
    }

    if (url.pathname === "/robots.txt") {
      const robotsTxt = [
        "User-agent: *",
        "Allow: /",
        `Sitemap: ${origin}/sitemap.xml`,
        "",
      ].join("\n");

      return new Response(robotsTxt, {
        status: 200,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=86400",
        },
      });
    }

    if (url.pathname === "/sitemap.xml") {
      const today = new Date().toISOString().slice(0, 10);
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;

      return new Response(sitemapXml, {
        status: 200,
        headers: {
          "content-type": "application/xml; charset=utf-8",
          "cache-control": "public, max-age=86400",
        },
      });
    }

    if (env.ASSETS) {
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status !== 404) {
        return assetRes;
      }
    }

    return new Response(INDEX_HTML, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
      },
    });
  },
};

const INDEX_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>The Chums Gaming Cafe | PS5 • Eat • Chill | Marol, Mumbai</title>
  <meta name="description" content="Book a PS5 rig, order food or plan a birthday party. 5 minutes from Marol Naka Metro, Andheri East." />
  <link rel="canonical" href="https://thechumsgamingcafe.in/" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="The Chums Gaming Cafe | PS5 • Eat • Chill" />
  <meta property="og:description" content="4K 120Hz PS5 rigs, 4-Player Squad Arena (₹400/hr), Chums Eats & birthday parties (₹1,500+). 5 mins from Marol Naka Metro." />
  <meta property="og:site_name" content="The Chums Gaming Cafe" />
  <meta property="og:locale" content="en_IN" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="The Chums Gaming Cafe | PS5 • Eat • Chill" />
  <meta name="twitter:description" content="Book a PS5 rig, order comfort food, or plan a birthday takeover in Marol, Andheri (East)." />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    "name": "The Chums Gaming Cafe",
    "description": "Next-gen PS5 console gaming arena and comfort food cafe in Marol, Andheri East, Mumbai. 4K 120Hz HDR displays, 4-Player Squad Arena, and private birthday party packages.",
    "telephone": "+91-91675-19763",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shop No. 18, Chums Cafe, Premavati Anand Chawl, Military Rd, near 7 Hills Hospital, Marol",
      "addressLocality": "Andheri East, Mumbai",
      "addressRegion": "MH",
      "postalCode": "400059",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "11:00",
        "closes": "23:00"
      }
    ],
    "areaServed": ["Marol", "Andheri East", "Marol Naka", "SEEPZ", "MIDC", "Mumbai"]
  }
  </script>

  <style>
    :root { --bg:#06080f; --panel:#0d1322; --text:#f4f7fb; --muted:#9fb0c8; --blue:#2563eb; --amber:#f59e0b; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; }
    .card { max-width:680px; width:100%; background:var(--panel); border:1px solid rgba(255,255,255,.08); border-radius:20px; padding:32px; }
    .badge { display:inline-block; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:var(--amber); background:rgba(245,158,11,.12); border:1px solid rgba(245,158,11,.35); padding:6px 12px; border-radius:999px; margin-bottom:16px; }
    h1 { font-size:clamp(28px,5vw,44px); line-height:1.08; margin-bottom:12px; }
    p { color:var(--muted); line-height:1.6; margin-bottom:20px; }
    .actions { display:flex; flex-wrap:wrap; gap:12px; }
    .btn { text-decoration:none; font-weight:600; padding:12px 18px; border-radius:12px; display:inline-flex; align-items:center; gap:8px; }
    .btn-primary { background:var(--blue); color:#fff; }
    .btn-amber { background:var(--amber); color:#06080f; }
    .meta { margin-top:24px; padding-top:18px; border-top:1px solid rgba(255,255,255,.08); font-size:13px; color:var(--muted); }
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">Open Daily • 11:00 AM – 11:00 PM • Marol, Andheri (E)</span>
    <h1>Play. Eat. Chill. Next-Gen PS5 &amp; Comfort Feast.</h1>
    <p>4K 120Hz HDR displays, haptic DualSense controllers, 4-Player Squad Arena (₹400/hr), Chums Eats, and birthday packages starting at ₹1,500+.</p>
    <div class="actions">
      <a class="btn btn-primary" href="https://wa.me/919167519763">Book PS5 Rig (91675 19763)</a>
      <a class="btn btn-amber" href="https://wa.me/919167519763?text=Hi%20Team%20Chums%2C%20I%20want%20to%20plan%20a%20birthday%20party">Plan Party (₹1,500+)</a>
    </div>
    <div class="meta">Built &amp; deployed by Graphiti Works • graphitiworks.online</div>
  </main>
</body>
</html>
`;
