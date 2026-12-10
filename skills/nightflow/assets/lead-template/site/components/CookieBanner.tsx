"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "cookie-choice";

/** Выбор запоминается в браузере. На телефоне баннер компактный, чтобы не закрывать первый экран. */
export function CookieBanner({ text, policyLabel, policyHref, accept, necessary }: { text: string; policyLabel: string; policyHref: string; accept: string; necessary: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const choose = (value: string) => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* без хранилища выбор живёт до перезагрузки */
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Настройки cookie"
      className="fixed inset-x-2 bottom-[calc(88px+env(safe-area-inset-bottom))] z-50 rounded-lg bg-card p-2 text-[11px] leading-tight text-ink shadow-xl md:inset-x-auto md:right-4 md:bottom-4 md:w-[340px] md:rounded-xl md:p-3 md:text-[13px] md:leading-snug"
    >
      <p>
        {text}{" "}
        <Link href={policyHref} className="underline underline-offset-2">
          {policyLabel}
        </Link>
      </p>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5 md:mt-2 md:gap-2">
        <button type="button" onClick={() => choose("all")} className="h-8 rounded-md bg-accent font-medium text-on-accent md:h-9">
          {accept}
        </button>
        <button type="button" onClick={() => choose("necessary")} className="h-8 rounded-md border border-ink/40 font-medium text-ink md:h-9">
          {necessary}
        </button>
      </div>
    </div>
  );
}
