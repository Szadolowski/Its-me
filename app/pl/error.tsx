"use client";

import RouteMessage from "@/components/route-message";

export default function Error({ reset }: { reset: () => void }) {
  return <RouteMessage locale="pl" reset={reset} />;
}
