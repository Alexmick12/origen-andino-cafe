import Image from "next/image";
import { brand } from "@/data/site";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({
  compact = false,
  className = "",
}: BrandLogoProps) {
  const name = compact ? brand.shortName : brand.fullName;
  const descriptor = compact ? brand.shortDescriptor : brand.fullDescriptor;
  const markSize = compact ? 36 : 32;

  return (
    <span className={`flex min-w-0 items-center gap-2 ${className}`}>
      <Image
        src={brand.logo}
        alt=""
        width={markSize}
        height={markSize}
        unoptimized
        className="shrink-0"
      />
      <span className="min-w-0">
        <span
          className={`block truncate font-semibold leading-tight ${
            compact ? "text-sm sm:text-base" : "text-sm"
          }`}
        >
          {name}
        </span>
        <span
          className={`block truncate ${
            compact
              ? "text-[10px] font-medium uppercase tracking-[0.22em] text-verde"
              : "text-xs text-cafe/75"
          }`}
        >
          {descriptor}
        </span>
      </span>
    </span>
  );
}
