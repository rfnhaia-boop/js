'use client';

import {useEffect, useRef, type ReactNode} from 'react';
import {X} from 'lucide-react';

export default function Modal({title, onClose, children}: {
  title: string; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement;
    dialog?.showModal();
    const cancel = (event: Event) => { event.preventDefault(); closeRef.current(); };
    dialog?.addEventListener('cancel', cancel);
    return () => {
      dialog?.removeEventListener('cancel', cancel);
      dialog?.close();
      previous?.focus();
    };
  }, []);

  return <dialog ref={ref} className="modal" aria-label={title}
    onClick={event => { if (event.target === ref.current) onClose(); }}>
    <div className="modal-inner">
      <button className="icon-button modal-close" aria-label="Fechar" onClick={onClose}><X/></button>
      <h2>{title}</h2>{children}
    </div>
  </dialog>;
}
