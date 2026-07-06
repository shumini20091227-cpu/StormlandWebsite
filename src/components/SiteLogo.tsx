import Image from "next/image";

export function SiteLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Stormlands"
      width={414}
      height={326}
      className={className}
      priority
    />
  );
}
