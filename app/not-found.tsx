import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center pt-[100px]">
      <Container>
        <p className="text-[13.5px] text-gold mb-4">404</p>
        <h1 className="font-display font-medium tracking-[-0.02em] text-[11vw] sm:text-[6vw] lg:text-[4vw] leading-[1.02] mb-6">
          This page doesn&apos;t exist.
        </h1>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-paper text-ink px-6 py-3.5 text-[14px] font-medium hover:bg-gold hover:text-paper transition-colors w-fit"
        >
          Back to Home
        </Link>
      </Container>
    </div>
  );
}

