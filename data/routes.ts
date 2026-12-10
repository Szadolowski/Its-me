import { notFound } from "next/navigation";
import { navigation } from "./navigation";

export type PortfolioRoute = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return navigation.map(({ id }) => ({ slug: id ? [id] : [] }));
}

export async function resolvePage(params: PortfolioRoute["params"]) {
  const { slug = [] } = await params;
  if (slug.length === 0) return "";
  const page = slug.length === 1 && navigation.find(({ id }) => id === slug[0]);
  if (!page) notFound();
  return page.id;
}
