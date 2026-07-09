import type { PricingPlan } from "@/types";
import Button from "./Button";

interface Props {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: Props) {
  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm ${
        plan.highlighted
          ? "border-blue-600 bg-blue-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <h3 className="text-2xl font-bold">{plan.name}</h3>

      <p className="mt-2 text-slate-600">{plan.description}</p>

      <p className="mt-6 text-4xl font-bold">
        {plan.price}
        <span className="text-base font-normal text-slate-500"> / month</span>
      </p>

      <ul className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="text-slate-700">
            ✓ {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button variant={plan.highlighted ? "primary" : "secondary"}>
          Choose plan
        </Button>
      </div>
    </div>
  );
}