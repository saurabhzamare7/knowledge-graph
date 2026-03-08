"use client";

import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  title: string;
  initialValue?: string;
  placeholder?: string;
  onCancel: () => void;
  onSubmit: (value: string) => void;
};

export default function PromptModal({
  open,
  title,
  initialValue = "",
  placeholder = "",
  onCancel,
  onSubmit,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      // Focus the input when the modal opens.
      inputRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[min(400px,90vw)] rounded-md bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-3">{title}</h2>
        <input
          ref={inputRef}
          type="text"
          className="w-full rounded border px-3 py-2 mb-4"
          placeholder={placeholder}
          defaultValue={initialValue}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onSubmit((event.target as HTMLInputElement).value);
            }
            if (event.key === "Escape") {
              onCancel();
            }
          }}
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded border px-3 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSubmit(inputRef.current?.value ?? "")}
            className="rounded bg-blue-600 px-3 py-2 text-white"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
