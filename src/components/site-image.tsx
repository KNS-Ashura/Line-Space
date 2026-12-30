import Image from "next/image";

export function SiteImage({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  const isRemote = src.startsWith("http");
  const isSvg = src.endsWith(".svg");

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized={!isRemote || isSvg}
      className="object-cover"
      sizes={sizes}
    />
  );
}
