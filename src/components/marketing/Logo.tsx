import Image from "next/image";
import Link from "next/link";

import logo from "../../../public/logo.png";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Image
      src={logo}
      alt=""
      width={size}
      height={size}
      loading="eager"
      unoptimized
      style={{ width: size, height: size }}
    />
  );
}

export function Wordmark({
  size = 30,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 rounded-lg transition-opacity duration-150 hover:opacity-85 ${className}`}
    >
      <Logo size={size} />
      <span className="text-[15px] font-semibold tracking-[-0.03em]">
        Duelistt
      </span>
      <span className="sr-only">home</span>
    </Link>
  );
}
