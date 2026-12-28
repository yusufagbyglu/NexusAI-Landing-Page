"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface Props {
  html: string | null;
  onClose: () => void;
}

export function EmailPreviewModal({ html, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() moves focus into the dialog, makes the page behind it inert,
  // and closes on Escape. Closing returns focus to where it was.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (html && dialog && !dialog.open) dialog.showModal();
  }, [html]);

  if (!html) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="email-preview-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-border-subtle bg-panel-bg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onClose={onClose}
      onClick={(e) => {
        // The content fills the dialog, so only backdrop clicks target it.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3
              id="email-preview-title"
              className="text-lg font-semibold text-foreground"
            >
              This is the email you would receive
            </h3>
            <p className="mt-1 text-sm text-foreground/70">
              Demo mode: no real email was sent and your address was not stored.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close preview"
            className="-m-1 p-1 text-foreground/60 hover:text-brand-main transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <iframe
          title="Welcome email preview"
          srcDoc={html}
          sandbox=""
          className="h-[420px] w-full rounded-lg bg-white"
        />
      </div>
    </dialog>
  );
}
