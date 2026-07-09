import type { PricingPlan } from "@/types";

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "Starter",
    price: "€19",
    description: "For simple landing pages.",
    features: ["3 sections", "Responsive layout", "Basic support"],
  },
  {
    id: 2,
    name: "Pro",
    price: "€49",
    description: "For conversion-ready websites.",
    features: ["10 sections", "Custom components", "Priority support"],
    highlighted: true,
  },
  {
    id: 3,
    name: "Scale",
    price: "€99",
    description: "For teams and advanced projects.",
    features: ["Unlimited sections", "Design system", "Analytics setup"],
  },
];