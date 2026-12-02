import type { NextConfig } from "next";
import { links } from "./content/site";

const nextConfig: NextConfig = {
  async redirects() {
    // obycodez.com/resume always points at the live resume, so links shared
    // anywhere keep working if the resume moves.
    return [{ source: "/resume", destination: links.resume, permanent: false }];
  },
};

export default nextConfig;
