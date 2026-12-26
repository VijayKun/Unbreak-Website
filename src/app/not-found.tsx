import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28">
      <p className="text-[12px] font-mono text-[#71717A] mb-3">404</p>
      <h1 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#FAFAFA]">
        Page not found.
      </h1>
      <p className="mt-3 text-[15px] text-[#A1A1AA] max-w-[44ch]">
        The route you requested does not exist in this static build.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center h-9 px-4 text-[13.5px] font-medium bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] transition-colors rounded-[2px]"
      >
        Back to homepage
      </Link>
    </div>
  );
}
