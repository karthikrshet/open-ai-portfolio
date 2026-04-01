import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Karthik Rajesh Shet — AI Engineer & Founder",
    short_name: "Karthik.dev",
    description: "AI Engineer, Founder & Product Builder — portfolio and engineering showcase.",
    start_url: "/",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#050810",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
