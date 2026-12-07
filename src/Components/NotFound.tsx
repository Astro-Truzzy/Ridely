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
      <div className="rd-band rd-band--paper flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="rd-num text-sm font-semibold tracking-[0.3em] text-blue">
          404
        </p>
        <h1 className="rd-display mt-4 text-3xl text-ink md:text-5xl">
          This page took a wrong turn
        </h1>
        <p className="rd-body mb-8 mt-4 max-w-md text-muted">
          The link may be broken or the page may have moved. Head back to the
          homepage to keep exploring Ridely.
        </p>
        <Link to="/" className="rd-btn rd-btn--primary">
          Back to Home
        </Link>
      </div>
    </>
  );
}