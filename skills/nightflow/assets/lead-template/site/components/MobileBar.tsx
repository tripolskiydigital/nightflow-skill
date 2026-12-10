import Link from "next/link";

/** Постоянная нижняя панель на телефоне: звонок и запись в один тап. Запись ведёт на форму главной. */
export function MobileBar({ phoneHref, bookHref = "/#book", bookLabel = "Записаться" }: { phoneHref: string; bookHref?: string; bookLabel?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/15 bg-card px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] md:hidden">
      <a href={phoneHref} className="flex h-11 items-center justify-center rounded-xl border border-ink/40 text-[15px] font-medium">
        Позвонить
      </a>
      <Link href={bookHref} className="flex h-11 items-center justify-center rounded-xl bg-accent text-[15px] font-medium text-on-accent">
        {bookLabel}
      </Link>
    </div>
  );
}
