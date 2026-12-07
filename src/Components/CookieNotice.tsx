import React, { useEffect, useState } from "react";

const CookieNotice: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("ridely_cookie_accepted");
    if (!accepted) {
      setTimeout(() => setIsVisible(true), 1000); 
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ridely_cookie_accepted", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
className="fixed bottom-4 left-4 right-4 z-50 rounded-[14px] bg-card p-4 animate-fade-in"
style={{ border: "1px solid var(--line)", boxShadow: "var(--shadow-3)" }}
>
      <p className="rd-body text-sm text-muted">
        Ridely uses cookies to ensure you get the best experience. By using this
        site, you agree to our use of cookies.{" "}
        <a href="/privacy-policy" className="rd-link">
          Learn more
        </a>
        .
      </p>
      <div className="mt-3 flex justify-end">
        <button
          onClick={handleAccept}
          className="rd-btn rd-btn--primary rd-btn--sm"
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default CookieNotice;
