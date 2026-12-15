import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center bg-ivory pt-[96px] text-charcoal">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
          404 / Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-charcoal sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-cobalt px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover"
        >
          Back to Home
        </Link>
      </Container>
    </div>
  );
}
