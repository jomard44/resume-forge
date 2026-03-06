import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ResumeForge — Free Resume Builder & Templates",
    short_name: "ResumeForge",
    description:
      "Build professional resumes for free. Templates, examples, ATS checker, and career guides.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF9",
    theme_color: "#1E3A5F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
