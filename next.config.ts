import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  experimental: { cpus: 1, workerThreads: false, staticGenerationMaxConcurrency: 1 },
  turbopack: {root: __dirname},
  poweredByHeader:false,
  async redirects(){return [{source:"/",destination:"/tr",permanent:false}]},
  async headers(){return [{source:"/:path*",headers:[
    {key:"X-Content-Type-Options",value:"nosniff"},
    {key:"X-Frame-Options",value:"DENY"},
    {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
    {key:"Content-Security-Policy",value:"frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'"},
  ]}]},
};
export default nextConfig;
