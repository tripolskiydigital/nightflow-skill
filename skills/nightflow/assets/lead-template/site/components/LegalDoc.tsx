import Link from "next/link";

/** Образец структуры документа: заголовки и заглушки. Текст готовит юрист клиента. */
export function LegalDoc({
  title,
  sampleNote,
  demoNote,
  revision,
  sections,
  related,
}: {
  title: string;
  sampleNote: string;
  demoNote: string;
  revision: string;
  sections: { title: string; items: string[] }[];
  related: { label: string; href: string };
}) {
  return (
    <article className="wrap max-w-[860px] py-8 md:py-14">
      <p className="rounded-xl bg-accent px-4 py-3 font-medium text-on-accent">{sampleNote}</p>
      <h1 className="mt-6 font-display text-4xl leading-tight font-semibold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-2 text-ink/70">{revision}</p>
      <ol className="mt-8 space-y-7">
        {sections.map((s, i) => (
          <li key={s.title}>
            <h2 className="font-display text-xl font-semibold md:text-2xl">
              {i + 1}. {s.title}
            </h2>
            <ul className="mt-2 space-y-1.5">
              {s.items.map((item) => (
                <li key={item} className="text-ink/85 md:text-lg">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-10 border-t border-ink/20 pt-5 text-ink/75">{demoNote}</p>
      <Link href={related.href} className="mt-3 inline-block underline underline-offset-4 ">
        {related.label}
      </Link>
    </article>
  );
}
