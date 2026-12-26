import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  variant?: "white" | "black";
  className?: string;
}

/**
 * Renders the exact vectorized Unbreak interlocking U logo mark.
 * Source geometry preserved verbatim from the supplied mark.
 */
export function BrandLogo({
  size = 20,
  variant = "white",
  className = "",
}: BrandLogoProps) {
  const src =
    variant === "white"
      ? "/brand/unbreak-logo-white.svg"
      : "/brand/unbreak-logo-black.svg";

  return (
    <Image
      src={src}
      alt="Unbreak logo"
      width={size}
      height={size}
      className={className}
      priority={size <= 28}
      unoptimized
    />
  );
}
