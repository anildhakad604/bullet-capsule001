import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // SQL Server driver (lib/orders.ts): load with Node's require instead of bundling it.
  serverExternalPackages: ["mssql"],
};

export default nextConfig;
