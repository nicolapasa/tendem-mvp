"use client";

import { useEffect, useState } from "react";
import FeatureCard from "./FeatureCard";
import type { Feature } from "@/types";
import FeatureSkeleton from "./FeatureSkeleton";

export default function Features() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFeatures() {
      try {
        const response = await fetch("/api/features");

        if (!response.ok) {
          throw new Error("Failed to fetch features");
        }

        const result: { success: boolean; data: Feature[] } =
          await response.json();

        setFeatures(result.data);
      } catch {
        setError("Something went wrong while loading features.");
      } finally {
        setIsLoading(false);
      }
    }

    loadFeatures();
  }, []);

 if (isLoading) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-center text-4xl font-bold">Features</h2>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <FeatureSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}

  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-center text-red-600">{error}</p>
      </section>
    );
  }

  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-center text-4xl font-bold">Features</h2>

      <p className="mt-4 text-center text-slate-600">
        Everything you need to build modern landing pages.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
}