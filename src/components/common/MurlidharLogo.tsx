import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface MurlidharLogoProps {
  className?: string;
  compact?: boolean;
}

export function MurlidharLogo({
  className,
  compact = false,
}: MurlidharLogoProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center select-none",
        compact ? "gap-2.5" : "gap-3",
        className
      )}
    >
      <Image
        src="/images/murlidhar-icon.jpg"
        alt=""
        width={365}
        height={266}
        priority
        className={cn(
          "w-auto object-contain mix-blend-multiply transition-all duration-300",
          compact ? "h-[20px]" : "h-[22px] sm:h-[24px]"
        )}
      />
      <Image
        src="/images/murlidhar-logo.jpg"
        alt="Murlidhar Ply & Hardware"
        width={782}
        height={133}
        priority
        className={cn(
          "w-auto object-contain mix-blend-multiply transition-all duration-300",
          compact ? "h-[19px]" : "h-[21px] sm:h-[23px]"
        )}
      />
    </div>
  );
}
