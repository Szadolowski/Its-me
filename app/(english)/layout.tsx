import type { ReactNode } from "react";
import PortfolioLayout from "@/components/portfolio-layout";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <PortfolioLayout locale="en">{children}</PortfolioLayout>;
}
