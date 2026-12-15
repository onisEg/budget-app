import { Link } from "react-router";
import texts from "../config/texts.json";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">{texts.notFound.title}</h1>
      <Link to="/" className="mt-4 inline-block underline">
        {texts.notFound.backHome}
      </Link>
    </>
  );
}
    