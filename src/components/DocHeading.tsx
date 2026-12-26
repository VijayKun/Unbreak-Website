import { Link2 } from "lucide-react";

interface DocHeadingProps {
  id: string;
  level?: 2 | 3;
  children: React.ReactNode;
}

export function DocHeading({ id, level = 2, children }: DocHeadingProps) {
  const Tag = level === 2 ? "h2" : "h3";
  const classes =
    level === 2
      ? "font-display text-[24px] sm:text-[26px] font-medium tracking-[-0.025em] leading-[1.2] text-[#FAFAFA] scroll-mt-[100px]"
      : "font-display text-[19px] font-medium tracking-[-0.02em] leading-[1.3] text-[#FAFAFA] scroll-mt-[100px]";

  return (
    <Tag id={id} className={`group flex items-center gap-2 ${classes}`}>
      <span>{children}</span>
      <a
        href={`#${id}`}
        aria-label={`Link to section ${typeof children === "string" ? children : id}`}
        className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-[#71717A] hover:text-[#FAFAFA] transition-opacity shrink-0"
      >
        <Link2 className="w-4 h-4" aria-hidden="true" />
      </a>
    </Tag>
  );
}
