/** Путь к файлу из public/ с учётом basePath. Только next/link добавляет его сам; next/image с unoptimized и обычные src и href нет. */
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
