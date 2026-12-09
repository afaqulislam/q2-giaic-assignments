import Image from "next/image";

/**
 * Official GIAIC mark, extracted from the source identity-card artwork.
 * Render it on a light surface: the mark keeps its own white keyline.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/giaic-logo.png"
      alt=""
      width={140}
      height={176}
      priority
      className={className}
    />
  );
}
