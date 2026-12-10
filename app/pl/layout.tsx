import type { ReactNode } from "react";
import PortfolioLayout from "@/components/portfolio-layout";

export default function PolishLayout({ children }: { children: ReactNode }) {
  return <PortfolioLayout locale="pl">{children}</PortfolioLayout>;
}
