import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function PaperPlaneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M230.14 25.86a20 20 0 0 0-19.57-5.11l-.22.07L18.44 79a20 20 0 0 0-3.06 37.25L99 157l40.71 83.65a19.81 19.81 0 0 0 18 11.38c.57 0 1.15 0 1.73-.07a19.82 19.82 0 0 0 17.56-14.4l58.18-191.91a1.4 1.4 0 0 0 .07-.22a20 20 0 0 0-5.11-19.57m-73.23 195.21l-34.37-70.64l46-45.95a12 12 0 0 0-17-17l-46 46l-70.61-34.39L210 46Z"
      />
    </svg>
  );
}

function FilePdfIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M200 164v8h12a12 12 0 0 1 0 24h-12v12a12 12 0 0 1-24 0v-56a12 12 0 0 1 12-12h32a12 12 0 0 1 0 24Zm-108 8a32 32 0 0 1-32 32h-4v4a12 12 0 0 1-24 0v-56a12 12 0 0 1 12-12h16a32 32 0 0 1 32 32m-24 0a8 8 0 0 0-8-8h-4v16h4a8 8 0 0 0 8-8m100 8a40 40 0 0 1-40 40h-16a12 12 0 0 1-12-12v-56a12 12 0 0 1 12-12h16a40 40 0 0 1 40 40m-24 0a16 16 0 0 0-16-16h-4v32h4a16 16 0 0 0 16-16M36 108V40a20 20 0 0 1 20-20h96a12 12 0 0 1 8.49 3.52l56 56A12 12 0 0 1 220 88v20a12 12 0 0 1-24 0v-4h-48a12 12 0 0 1-12-12V44H60v64a12 12 0 0 1-24 0m124-51v23h23Z"
      />
    </svg>
  );
}

function ArrowOutIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M204 64v104a12 12 0 0 1-24 0V93L72.49 200.49a12 12 0 0 1-17-17L163 76H88a12 12 0 0 1 0-24h104a12 12 0 0 1 12 12"
      />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M224 44H32a12 12 0 0 0-12 12v136a20 20 0 0 0 20 20h176a20 20 0 0 0 20-20V56a12 12 0 0 0-12-12m-30.85 24L128 127.72L62.85 68ZM44 188V83.28l75.89 69.57a12 12 0 0 0 16.22 0L212 83.28V188Z"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M216 20H40a20 20 0 0 0-20 20v176a20 20 0 0 0 20 20h176a20 20 0 0 0 20-20V40a20 20 0 0 0-20-20m-4 192H44V44h168Zm-100-36v-56a12 12 0 0 1 21.43-7.41A40 40 0 0 1 192 148v28a12 12 0 0 1-24 0v-28a16 16 0 0 0-32 0v28a12 12 0 0 1-24 0m-16-56v56a12 12 0 0 1-24 0v-56a12 12 0 0 1 24 0M68 80a16 16 0 1 1 16 16a16 16 0 0 1-16-16"
      />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M208.31 75.68A59.78 59.78 0 0 0 202.93 28a8 8 0 0 0-6.93-4a59.75 59.75 0 0 0-48 24h-24a59.75 59.75 0 0 0-48-24a8 8 0 0 0-6.93 4a59.78 59.78 0 0 0-5.38 47.68A58.14 58.14 0 0 0 56 104v8a56.06 56.06 0 0 0 48.44 55.47A39.8 39.8 0 0 0 96 192v8H72a24 24 0 0 1-24-24a40 40 0 0 0-40-40a8 8 0 0 0 0 16a24 24 0 0 1 24 24a40 40 0 0 0 40 40h24v16a8 8 0 0 0 16 0v-40a24 24 0 0 1 48 0v40a8 8 0 0 0 16 0v-40a39.8 39.8 0 0 0-8.44-24.53A56.06 56.06 0 0 0 216 112v-8a58.14 58.14 0 0 0-7.69-28.32M200 112a40 40 0 0 1-40 40h-48a40 40 0 0 1-40-40v-8a41.74 41.74 0 0 1 6.9-22.48a8 8 0 0 0 1.1-7.69a43.81 43.81 0 0 1 .79-33.58a43.88 43.88 0 0 1 32.32 20.06a8 8 0 0 0 6.71 3.69h32.35a8 8 0 0 0 6.74-3.69a43.87 43.87 0 0 1 32.32-20.06a43.81 43.81 0 0 1 .77 33.58a8.09 8.09 0 0 0 1 7.65a41.7 41.7 0 0 1 7 22.52Z"
      />
    </svg>
  );
}

function ResumePageIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48Zm-40-80a8 8 0 0 1-8 8H104a8 8 0 0 1 0-16h48a8 8 0 0 1 8 8m0 32a8 8 0 0 1-8 8H104a8 8 0 0 1 0-16h48a8 8 0 0 1 8 8"
      />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M128 60a44 44 0 1 0 44 44a44.05 44.05 0 0 0-44-44m0 64a20 20 0 1 1 20-20a20 20 0 0 1-20 20m0-112a92.1 92.1 0 0 0-92 92c0 77.36 81.64 135.4 85.12 137.83a12 12 0 0 0 13.76 0C138.36 239.4 220 181.36 220 104a92.1 92.1 0 0 0-92-92m0 204.7c-18.89-14.48-68-57.4-68-112.7a68 68 0 0 1 136 0c0 55.28-49.11 98.2-68 112.7"
      />
    </svg>
  );
}

export default function ResumeContactDeck({
  className,
  showLabel = true,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      {showLabel && (
        <div className="mb-[18px] flex items-center gap-2 text-[14px] font-medium text-[#0E1011]">
          <PaperPlaneIcon className="h-[18px] w-[18px] shrink-0 text-[#0E1011]" />
          <span>Résumé &amp; contact</span>
        </div>
      )}

      {/* Raised Résumé, PDF Card */}
      <a
        href={site.resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="kb-raised mb-[18px] flex items-center justify-between gap-4 rounded-[14px] px-6 py-[22px] text-[#0E1011] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
      >
        <span className="inline-flex items-center gap-2 text-[20px] font-normal tracking-[-0.01em] text-[#0E1011]">
          <FilePdfIcon className="h-6 w-6 shrink-0 text-[#0E1011]" />
          <span>Résumé, PDF</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[16px] font-medium text-[#007AFF]">
          <span>Open</span>
          <ArrowOutIcon className="h-[13px] w-[13px] shrink-0" />
        </span>
      </a>

      {/* 2x2 Neumorphic Contact Cards Grid (matching compact kiabai.me card style) */}
      <div className="grid flex-1 grid-cols-1 gap-[18px] sm:grid-cols-2">
        {/* Email */}
        <a
          href={`mailto:${site.email}`}
          className="kb-raised group flex min-h-[118px] flex-col justify-center rounded-[14px] px-5 py-4 text-[#0E1011] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <div className="flex items-center gap-2.5">
            <span className="kb-inset-circle flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-[#007AFF]">
              <MailIcon className="h-[17px] w-[17px]" />
            </span>
            <strong className="text-[16px] font-semibold leading-tight text-[#0E1011]">
              Email
            </strong>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="truncate text-[13px] leading-snug text-[rgba(14,16,17,0.62)]">
              {site.email}
            </span>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="kb-raised group flex min-h-[118px] flex-col justify-center rounded-[14px] px-5 py-4 text-[#0E1011] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <div className="flex items-center gap-2.5">
            <span className="kb-inset-circle flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-[#007AFF]">
              <LinkedInIcon className="h-[17px] w-[17px]" />
            </span>
            <strong className="text-[16px] font-semibold leading-tight text-[#0E1011]">
              LinkedIn
            </strong>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="truncate text-[13px] leading-snug text-[rgba(14,16,17,0.62)]">
              naman-sharma-09a32924b
            </span>
            <ArrowOutIcon className="h-[14px] w-[14px] shrink-0 text-[#007AFF]" />
          </div>
        </a>

        {/* GitHub */}
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="kb-raised group flex min-h-[118px] flex-col justify-center rounded-[14px] px-5 py-4 text-[#0E1011] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <div className="flex items-center gap-2.5">
            <span className="kb-inset-circle flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-[#007AFF]">
              <GitHubIcon className="h-[17px] w-[17px]" />
            </span>
            <strong className="text-[16px] font-semibold leading-tight text-[#0E1011]">
              GitHub
            </strong>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="truncate text-[13px] leading-snug text-[rgba(14,16,17,0.62)]">
              Naman-Sharma123
            </span>
            <ArrowOutIcon className="h-[14px] w-[14px] shrink-0 text-[#007AFF]" />
          </div>
        </a>

        {/* Interactive CV */}
        <Link
          href="/resume"
          className="kb-raised group flex min-h-[118px] flex-col justify-center rounded-[14px] px-5 py-4 text-[#0E1011] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <div className="flex items-center gap-2.5">
            <span className="kb-inset-circle flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-[#007AFF]">
              <ResumePageIcon className="h-[17px] w-[17px]" />
            </span>
            <strong className="text-[16px] font-semibold leading-tight text-[#0E1011]">
              Web Résumé
            </strong>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="truncate text-[13px] leading-snug text-[rgba(14,16,17,0.62)]">
              Full CV &amp; Print
            </span>
            <ArrowOutIcon className="h-[14px] w-[14px] shrink-0 text-[#007AFF]" />
          </div>
        </Link>
      </div>

      {/* Bottom Circular Neumorphic Action Marks */}
      <div className="mt-[18px] flex items-center justify-between gap-3">
        <a
          href={`mailto:${site.email}`}
          aria-label="Email Naman Sharma"
          title="Email"
          className="kb-raised flex h-[46px] w-[46px] items-center justify-center rounded-full text-[#007AFF] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <MailIcon className="h-[21px] w-[21px]" />
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="kb-raised flex h-[46px] w-[46px] items-center justify-center rounded-full text-[#007AFF] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <GitHubIcon className="h-[21px] w-[21px]" />
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="kb-raised flex h-[46px] w-[46px] items-center justify-center rounded-full text-[#007AFF] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <LinkedInIcon className="h-[21px] w-[21px]" />
        </a>
        <a
          href={site.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Résumé PDF"
          title="Résumé PDF"
          className="kb-raised flex h-[46px] w-[46px] items-center justify-center rounded-full text-[#007AFF] transition-transform duration-300 ease-out hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#007AFF]"
        >
          <FilePdfIcon className="h-[21px] w-[21px]" />
        </a>
        <div
          title={site.location}
          aria-label={site.location}
          className="kb-raised flex h-[46px] items-center gap-2 rounded-full px-4 text-[12.5px] font-medium text-[#0E1011]"
        >
          <MapPinIcon className="h-[17px] w-[17px] text-[#007AFF]" />
          <span className="whitespace-nowrap">{site.location}</span>
        </div>
      </div>
    </div>
  );
}
