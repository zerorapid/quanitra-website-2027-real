import { useLayoutEffect, useRef, type KeyboardEventHandler, type ReactNode } from "react";

export function Modal({
  label, onClose, onKeyDown, children,
}: {
  label: string;
  onClose: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="m-auto w-full max-w-none h-full max-h-none p-3 sm:p-6 text-inherit bg-[#060911]/90 backdrop-blur-sm open:flex items-center justify-center"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>
  );
}
