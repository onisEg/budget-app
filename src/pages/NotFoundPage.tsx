import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Pàgina no trobada</h1>
      <Link to="/" className="mt-4 inline-block underline">
        Torna a l'inici
      </Link>
    </>
  );
}
