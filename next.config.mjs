import mdx from "@next/mdx";
import { withSentryConfig } from "@sentry/nextjs/config";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  poweredByHeader: false,

  // `getPosts` reads MDX files dynamically at runtime. Include the complete
  // collections in every traced server function so serverless deployments do
  // not render empty project and article lists while local development works.
  outputFileTracingIncludes: {
    "/*": [
      "./src/app/blog/posts/**/*.mdx",
      "./src/app/work/projects/**/*.mdx",
    ],
  },

  // Compressão gzip/brotli de responses
  compress: true,

  // Cache headers
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            // Public assets keep fast repeat visits, but their filenames are not
            // content-hashed; a bounded TTL prevents stale images after an update.
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          {
            key: "Permissions-Policy",
            value:
              "accelerometer=(), autoplay=(), bluetooth=(), browsing-topics=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), web-share=()",
          },
        ],
      },
    ];
  },

  images: {
    // avif antes de webp: melhor compressão
    formats: ["image/avif", "image/webp"],
    // Tamanhos alinhados com breakpoints reais do layout
    deviceSizes: [390, 560, 768, 1024, 1280, 1920],
    // Fixed-size variants must remain smaller than the smallest device width,
    // otherwise they only expand the optimizer cache without improving output.
    imageSizes: [64, 128, 256, 384],
    // The source images are served with the same bounded cache policy above.
    // Avoid a year-long optimizer cache because it cannot be purged per image.
    minimumCacheTTL: 604800,
    qualities: [60, 75, 85],
    dangerouslyAllowSVG: false,
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },

  experimental: {
    optimizePackageImports: [
      "@once-ui-system/core",
      "lucide-react",
      "framer-motion",
    ],
    // Reduz CSS não-usado no caminho crítico
    optimizeCss: true,
  },

  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withSentryConfig(withMDX(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: "/sentry-tunnel",
  applicationKey: "personal-portfolio",
  applicationKeyExcludeDependencies: true,
});
