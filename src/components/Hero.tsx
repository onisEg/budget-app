import texts from "../config/texts.json";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-stone-100 px-6 py-12 text-center md:py-16">
      <span
        aria-hidden="true"
        className="absolute -top-5 left-1/2 h-10 w-24 -translate-x-1/2 rounded-full bg-orange-600"
      />
      <span aria-hidden="true" className="absolute -bottom-6 -left-6 size-20 rounded-full bg-yellow-300" />
      <span aria-hidden="true" className="absolute -bottom-8 right-1/4 size-16 rotate-45 rounded-2xl bg-green-600" />
      <h1 className="relative text-2xl font-bold md:text-4xl">{texts.home.title}</h1>
    </section>
  );
}
