import PortfolioPage from "@/components/portfolio-page";
import { getMetadata } from "@/data/metadata";
import { generateStaticParams as getStaticParams, resolvePage, type PortfolioRoute } from "@/data/routes";

export function generateStaticParams() {
  return getStaticParams();
}

export async function generateMetadata({ params }: PortfolioRoute) {
  return getMetadata("en", await resolvePage(params));
}

export default async function EnglishPage({ params }: PortfolioRoute) {
  return <PortfolioPage locale="en" id={await resolvePage(params)} />;
}
