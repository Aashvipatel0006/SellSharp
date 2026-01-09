const useCases = [
  {
    title: "Startups",
    description:
      "Set up a clear sales process early and track growth from day one.",
  },
  {
    title: "Small & Mid-Sized Businesses",
    description:
      "Manage leads, follow-ups, and conversions in one simple platform.",
  },
  {
    title: "Sales Teams",
    description:
      "Collaborate effectively, monitor performance, and close deals faster.",
  },
];

const UseCases = () => {
  return (
    <section className="bg-gray-50 px-6 py-16">
      <h3 className="mb-4 text-center text-3xl font-bold">
        Who is SellSharp for?
      </h3>

      <p className="mx-auto mb-10 max-w-2xl text-center text-gray-600">
        SellSharp helps businesses of all sizes streamline their sales workflow
        and improve productivity.
      </p>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        {useCases.map((item) => (
          <div
            key={item.title}
            className="rounded-md bg-white p-6 text-center shadow-sm"
          >
            <h4 className="mb-2 text-lg font-semibold">{item.title}</h4>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCases;
