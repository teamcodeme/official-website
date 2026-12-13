import type { Product } from "@/data/products";

export function ProductIcon({
  product,
  size = "md",
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
}) {
  const box = { sm: "h-9 w-9 p-1.5", md: "h-12 w-12 p-2", lg: "h-16 w-16 p-2.5 sm:h-20 sm:w-20" }[
    size
  ];
  if (!product.icon) {
    const initials = product.name.replace(/[^A-Z]/g, "").slice(0, 2) || product.name.slice(0, 2);
    return (
      <span
        className={`${box} inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-green font-display font-bold text-primary-foreground ${size === "lg" ? "text-2xl" : "text-sm"}`}
      >
        {initials}
      </span>
    );
  }
  return (
    <span
      className={`${box} inline-flex shrink-0 items-center justify-center rounded-xl border ${
        product.iconOnLight ? "border-white/20 bg-white" : "border-white/10 bg-[#070d16]"
      }`}
    >
      <img
        src={product.icon}
        alt={`${product.name} logo`}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
