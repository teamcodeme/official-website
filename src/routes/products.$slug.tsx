import { createFileRoute, notFound } from "@tanstack/react-router";
import { getProduct } from "@/data/products";
import { SITE_NAME, SITE_URL, socialMeta } from "@/data/site";
import { ProductPage } from "@/components/site/pages/ProductPage";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData: p }) => {
    if (!p) return {};
    const title = `${p.name} — ${p.tagline.replace(/\.$/, "")} | ${SITE_NAME}`;
    const url = `${SITE_URL}/products/${p.slug}`;
    const image = `${SITE_URL}${p.cover}`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        ...socialMeta({
          title,
          description: p.summary,
          url,
          image,
          imageAlt: `${p.name} preview`,
        }),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProductRoute,
});

function ProductRoute() {
  const product = Route.useLoaderData();
  return <ProductPage key={product.slug} product={product} />;
}
