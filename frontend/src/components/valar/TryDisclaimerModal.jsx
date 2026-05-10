import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Info } from "lucide-react";

export default function TryDisclaimerModal({ open, onOpenChange, onConfirm }) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-testid="disclaimer-modal-overlay"
          className="fixed inset-0 z-[60] bg-[#091413]/80 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        />
        <DialogPrimitive.Content
          data-testid="disclaimer-modal"
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[60] w-[calc(100vw-32px)] max-w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-[#091413] border border-[#B0E4CC]/20 shadow-[0_60px_180px_-40px_rgba(176,228,204,0.3)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          <div className="relative px-6 md:px-8 py-7 md:py-8 text-center">
            <div
              aria-hidden
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-[280px] h-[160px] rounded-full opacity-60 pointer-events-none"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(176,228,204,0.18), rgba(9,20,19,0))",
              }}
            />
            <div className="relative inline-flex items-center justify-center h-12 w-12 rounded-full border border-[#B0E4CC]/30 bg-[#091413]/70 backdrop-blur-md">
              <Info size={18} className="text-[#B0E4CC]" />
            </div>

            <DialogPrimitive.Title className="relative mt-5 font-display text-xl md:text-2xl text-white tracking-tight font-light">
              A quick heads-up
            </DialogPrimitive.Title>

            <p className="relative mt-3 text-white/70 text-[14px] leading-relaxed">
              The values and output shown in the upcoming preview are
              demo-grade approximations — not accurate measurements. This is
              created for demo purposes to show how it would appear to your
              shopping customers.
            </p>

            <button
              type="button"
              data-testid="disclaimer-ok"
              onClick={() => {
                onOpenChange(false);
                onConfirm?.();
              }}
              className="glow-ring relative mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#285A48] hover:bg-[#408A71] px-6 py-3 text-white text-sm font-medium tracking-wide"
            >
              OK, got it
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
