"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Full-screen viewer for certificate photos. `proofs` is [{ src, caption }].
export default function ProofViewer({ title, proofs, onClose }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const open = Boolean(proofs?.length);

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, proofs.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, proofs, onClose]);

  const proof = open ? proofs[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="proof-backdrop"
          role="presentation"
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.figure
            className="proof-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 20, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 10, opacity: 0 }}
          >
            <button ref={closeRef} type="button" className="proof-close" aria-label="Close" onClick={onClose}>×</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={proof.src} alt={proof.caption} />
            <figcaption>
              <span>{proof.caption}</span>
              {proofs.length > 1 && (
                <span className="proof-nav">
                  <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => setIndex(index - 1)}>‹</button>
                  <span>{index + 1} / {proofs.length}</span>
                  <button type="button" aria-label="Next photo" disabled={index === proofs.length - 1} onClick={() => setIndex(index + 1)}>›</button>
                </span>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
