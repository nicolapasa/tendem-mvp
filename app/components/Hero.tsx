import Button from "./Button";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
        Tendem MVP
      </p>

      <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
        Build conversion-ready landing pages with modular React components
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-slate-600">
        A small Next.js, TypeScript and Tailwind CSS MVP created to demonstrate
        reusable components, typed props, responsive layouts and clean UI
        composition.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="#features">View features</Button>
        <Button href="#pricing" variant="secondary">
          See pricing
        </Button>
      </div>
    </section>
  );
}