import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1400px] px-5 sm:px-6 md:px-10 lg:px-14 xl:px-16", className)}>
      {children}
    </div>
  );
}

