import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work/project-one", destination: "/work/ear2earth", permanent: true },
      { source: "/work/project-two", destination: "/work/tarpaulin-api", permanent: true },
      { source: "/work/project-three", destination: "/work/el-tesoro-perdido", permanent: true },
    ];
  },
};

export default nextConfig;
