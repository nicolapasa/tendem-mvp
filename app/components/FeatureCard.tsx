import { Feature } from "@/types";

interface Props {
  feature: Feature;
}

export default function FeatureCard({ feature }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:shadow-lg">
      <div className="text-4xl">{feature.icon}</div>

      <h3 className="mt-4 text-xl font-bold">
        {feature.title}
      </h3>

      <p className="mt-2 text-slate-600">
        {feature.description}
      </p>
    </div>
  );
}