import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "cookie", key: "portfolio-language", value: "pl" }],
        destination: "/pl",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
