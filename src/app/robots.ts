import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://karthik-rajesh-shet.vercel.app/sitemap.xml",
  };
}
