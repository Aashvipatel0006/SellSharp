import { features } from "../../data/features";

const Features = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h3 className="mb-12 text-center text-3xl font-bold">
          Powerful Features
        </h3>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-lg bg-white p-8 text-center shadow-sm"
              >
                <Icon className="mx-auto mb-4 text-3xl text-blue-600" />
                <h4 className="mb-2 text-xl font-semibold">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
