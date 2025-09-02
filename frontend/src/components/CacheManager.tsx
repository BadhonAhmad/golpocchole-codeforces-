"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CacheManager() {
  const router = useRouter();

  useEffect(() => {
    // Prevent browser caching for back button
    if (typeof window !== "undefined") {
      window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
          // Page was loaded from cache, force refresh
          window.location.reload();
        }
      });

      // Override browser back button behavior
      window.addEventListener("popstate", () => {
        // Force refresh on back navigation
        window.location.reload();
      });
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("pageshow", () => {});
        window.removeEventListener("popstate", () => {});
      }
    };
  }, [router]);

  return null;
}
