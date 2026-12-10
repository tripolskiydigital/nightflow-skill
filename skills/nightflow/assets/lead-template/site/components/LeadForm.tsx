"use client";

import { useState, type ReactNode } from "react";

/** Форма выглядит рабочей, но ничего не отправляет: это правило для всех демо. */
export function LeadForm({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p role="status" className={className}>
        Это демо-версия: заявка никуда не отправлена.
      </p>
    );
  }

  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      {children}
    </form>
  );
}
