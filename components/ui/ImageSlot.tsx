import Image from "next/image";
import { images } from "@/lib/images";

type Props = {
  id: string;
  /** Caption shown in the placeholder + used as the image alt text. */
  placeholder?: string;
  shape?: "rounded" | "rect" | "circle";
  radius?: number;
  fit?: "cover" | "contain";
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Recreates the prototype's <image-slot>: renders the curated photo for `id`
 * via next/image (cover + blur), or a styled placeholder when no photo is mapped.
 */
export function ImageSlot({ id, placeholder, shape, radius, fit, sizes, priority, className, style }: Props) {
  const img = images[id];
  const borderRadius = shape === "circle" ? "50%" : radius != null ? radius : undefined;

  return (
    <div
      className={className}
      style={{ overflow: "hidden", borderRadius, position: "relative", ...style }}
    >
      {img ? (
        <Image
          src={img}
          alt={placeholder ?? ""}
          fill
          sizes={sizes ?? "100vw"}
          placeholder="blur"
          priority={priority}
          style={{ objectFit: fit ?? "cover" }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            textAlign: "center",
            background: "linear-gradient(135deg,#0A1E48,#06122E)",
            color: "rgba(255,255,255,.62)",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: ".06em",
            lineHeight: 1.5,
          }}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
}
