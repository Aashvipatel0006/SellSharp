import Button from "../common/Button";

const CTA = () => {
  return (
    <section className="bg-blue-600 py-20 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h3 className="mb-4 text-3xl font-bold">
          Start selling smarter with SellSharp
        </h3>
        <p className="mb-8 text-blue-100">
          Join teams that use SellSharp to streamline sales and grow faster.
        </p>
        <Button text="Try SellSharp" />
      </div>
    </section>
  );
};

export default CTA;
