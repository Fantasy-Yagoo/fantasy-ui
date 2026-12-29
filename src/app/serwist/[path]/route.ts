import { createSerwistRoute } from "@serwist/turbopack";

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    swSrc: "src/app/sw.ts",
    useNativeEsbuild: true,
    // The page links to hashed assets, so it must be refetched on every build.
    additionalPrecacheEntries: [
      { url: "/~offline", revision: crypto.randomUUID() },
    ],
    // Korean fonts are split into many files; cache them on use instead (sw.ts).
    globIgnores: ["**/*.woff2"],
  });
