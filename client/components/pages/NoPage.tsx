import { Link } from "react-router-dom";

export default function NoPage() {
  return (
    <section className="flex flex-col items-center justify-center h-screen">
        <h1>404 Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="text-blue-500 hover:text-blue-700" to="/">Click here to go back to the home page</Link>
    </section>
  );
}