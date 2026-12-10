/**
 * Обязательная плашка каждого демо. Не удалять.
 * На мобильном это тонкая полоса над панелью MobileBar, чтобы панель её не перекрывала.
 */
export function DemoBanner() {
  return (
    <div className="fixed inset-x-0 bottom-[calc(60px+env(safe-area-inset-bottom))] z-50 bg-ink px-3 py-1 text-center text-[11px] text-white md:inset-x-auto md:bottom-3 md:left-3 md:rounded-full md:bg-black/80 md:py-1.5 md:text-xs md:backdrop-blur">
      Демо-концепция от {{STUDIO}}
    </div>
  );
}
