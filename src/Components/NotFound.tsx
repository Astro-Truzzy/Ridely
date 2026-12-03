import { Link } from "react-router-dom";
import { Seo } from "../Lib/seo";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Ridely"
        description="The page you are looking for could not be found."
        noindex
      />
      <div
        className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center"
        style={{ background: "#0a0a0f", color: "#ffffff" }}
      >
        <p className="text-sm font-semibold tracking-[0.3em] uppercase" style={{ color: "#175aff" }}>
          404
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-4">
          This page took a wrong turn
        </h1>
        <p className="max-w-md mb-8" style={{ color: "#a0a0b0" }}>
          The link may be broken or the page may have moved. Head back to the
          homepage to keep exploring Ridely.
        </p>
        <Link
          to="/"
          className="gradient-blue px-6 py-3 rounded-full font-semibold"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
