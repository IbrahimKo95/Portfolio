import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La racine envoie vers la langue du navigateur : anglais si le navigateur le demande en premier, français sinon.
  async redirects() {
    return [
      { source: "/", has: [{ type: "header", key: "accept-language", value: "en.*" }], destination: "/en", permanent: false },
      { source: "/", destination: "/fr", permanent: false },
    ];
  },
};

export default nextConfig;
