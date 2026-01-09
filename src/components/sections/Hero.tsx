import Button from "../common/Button";

const Hero = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
          Smarter Sales. Faster Growth.
        </h2>
        <p className="mb-8 text-lg text-gray-600">
          SellSharp helps teams manage leads, track performance, and close deals
          more efficiently — all in one platform.
        </p>
        <Button text="Get Started" />
      </div>
    </section>
  );
};

export default Hero;
