import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ScreenshotPlaceholder({
  label = "PROJECT SCREENSHOT",
  className,
  ratio = "aspect-[4/3]",
}: {
  label?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-line bg-ink-soft",
        ratio,
        className
      )}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, rgba(246,244,239,0.035) 0px, rgba(246,244,239,0.035) 1px, transparent 1px, transparent 14px)",
      }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
        <ImageIcon size={22} strokeWidth={1.5} />
        <span className="text-[11px] tracking-[0.08em]">[ {label} ]</span>
      </div>
    </div>
  );
}
