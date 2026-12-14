"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintInvoiceButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 print:hidden"
    >
      <Printer className="h-4 w-4" />
      Print / Download Invoice PDF
    </button>
  );
}
