import { pricingPlans } from "@/data/pricing";
import PricingCard from "./PricingCard";

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-center text-4xl font-bold">Pricing</h2>

      <p className="mt-4 text-center text-slate-600">
        Simple plans for different landing page needs.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}