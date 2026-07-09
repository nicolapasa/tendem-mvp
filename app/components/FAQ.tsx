const faqs = [
  {
    question: "Is this MVP responsive?",
    answer: "Yes, it uses Tailwind CSS responsive utilities.",
  },
  {
    question: "Does it use TypeScript?",
    answer: "Yes, props, data models, and API responses are typed.",
  },
  {
    question: "Does it simulate real API loading?",
    answer: "Yes, the features section uses fetch, loading state, and error handling.",
  },
];

export default function FAQ() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24" id="faq">
      <h2 className="text-center text-4xl font-bold">FAQ</h2>

      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold">{faq.question}</h3>
            <p className="mt-2 text-slate-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}