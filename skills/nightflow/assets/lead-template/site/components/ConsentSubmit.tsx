"use client";

import Link from "next/link";
import { useState } from "react";

/** Пустой по умолчанию чекбокс и ссылка на текст согласия. Кнопка неактивна, пока чекбокс не отмечен. */
export function ConsentSubmit({ label, consentLabel, consentHref, privacyLabel, privacyHref }: { label: string; consentLabel: string; consentHref: string; privacyLabel: string; privacyHref: string }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <>
      <label className="mt-1 flex cursor-pointer items-start gap-3 text-sm leading-snug">
        <input type="checkbox" name="consent" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-accent" />
        <span>
          Я даю{" "}
          <Link href={consentHref} className="underline underline-offset-2">
            {consentLabel}
          </Link>
          . С{" "}
          <Link href={privacyHref} className="underline underline-offset-2">
            {privacyLabel}
          </Link>{" "}
          ознакомлен(а).
        </span>
      </label>
      <button type="submit" disabled={!agreed} className="h-14 rounded-xl bg-accent font-medium text-on-accent transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
        {label}
      </button>
    </>
  );
}
