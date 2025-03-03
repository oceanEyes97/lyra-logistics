export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/icon/", "/site.webmanifest"], // Allowing access to /icon/ should cover all icon files
        disallow: [
          "/Backgrounds/",
          "/Logos/",
          "/opengraph/",
          "/Testimonials/",
          "/components/",
          "/firebase/",
          "/not-found/",
        ],
      },
    ],
    sitemap: "https://lyralogistics.com/sitemap.xml",
  };
}
