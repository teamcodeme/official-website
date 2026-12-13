import { createFileRoute, notFound } from "@tanstack/react-router";
import { getService } from "@/data/services";
import { SITE_NAME, SITE_URL, socialMeta } from "@/data/site";
import { ServicePage } from "@/components/site/pages/ServicePage";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData && getService(loaderData.slug);
    if (!s) return {};
    const title = `${s.title} | ${SITE_NAME}`;
    const url = `${SITE_URL}/services/${s.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: s.intro },
        ...socialMeta({ title, description: s.intro, url }),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug)!;
  return <ServicePage key={slug} service={service} />;
}
