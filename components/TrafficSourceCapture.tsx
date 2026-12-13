"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureTrafficSource } from "@/lib/traffic-source";

/**
 * Remembers (first touch) where the visitor came from – UTM, gclid/fbclid,
 * external referrer, landing page – in sessionStorage only (no cookies).
 */
export default function TrafficSourceCapture() {
  const pathname = usePathname();

  useEffect(() => {
    captureTrafficSource();
  }, [pathname]);

  return null;
}
