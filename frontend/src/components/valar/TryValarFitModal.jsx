import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { DemoPanel } from "@/components/valar/InteractiveDemo";

export default function TryValarFitModal({ open, onOpenChange }) {
  // Increment a key whenever modal opens so DemoPanel resets cleanly
  const [resetKey, setResetKey] = React.useState(0);
  React.useEffect(() => {
    if (open) setResetKey((k) => k + 1);
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-testid="try-modal-overlay"
          className="fixed inset-0 z-50 bg-[#091413]/80 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        />
        <DialogPrimitive.Content
          data-testid="try-modal"
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)] max-w-[1040px] max-h-[92vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-[#091413] border border-[#B0E4CC]/15 shadow-[0_60px_180px_-40px_rgba(176,228,204,0.25)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          {/* Header */}
          <div className="relative px-6 md:px-10 pt-6 md:pt-8 pb-2">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-[#B0E4CC]/80 font-semibold flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B0E4CC] animate-valar-pulse" />
                  Live Engine
                </div>
                <DialogPrimitive.Title className="mt-2 font-display text-2xl md:text-3xl font-light tracking-tight text-white">
                  Try{" "}
                  <span className="italic text-[#B0E4CC]">ValarFit</span> in
                  real time.
                </DialogPrimitive.Title>
                <p className="mt-1 text-white/55 text-sm">
                  Tell us about you and get an explainable, precision-fit
                  recommendation.
                </p>
              </div>

              <DialogPrimitive.Close
                data-testid="try-modal-close"
                className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B0E4CC]/20 bg-[#091413]/60 text-white/70 hover:text-white hover:border-[#B0E4CC]/50 transition"
                aria-label="Close"
              >
                <X size={16} />
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Demo body */}
          <div className="px-6 md:px-10 pb-8 md:pb-10 pt-4">
            <DemoPanel resetSignal={resetKey} />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
