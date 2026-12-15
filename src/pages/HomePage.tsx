import texts from "../config/texts.json";

export default function HomePage() {
  return <h1 className="text-3xl font-bold">{texts.home.title}</h1>;
}
