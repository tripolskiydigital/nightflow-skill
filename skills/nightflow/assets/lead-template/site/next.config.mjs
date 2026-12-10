/** Статический экспорт. BASE_PATH задаёт общая сборка стейджа (/<slug>); локально и при выносе в отдельный проект он пустой. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
