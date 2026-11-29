import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Murlidhar Ply & Hardware",
    short_name: "Murlidhar Ply",
    description:
      "Plywood, decorative laminates, engineered boards, and architectural hardware in Kapadvanj, Gujarat.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#121317",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
