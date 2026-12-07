import React, { useEffect } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import PrivacyPolicyPDF from "./PrivacyPolicyPDF";
import toast, { Toaster } from "react-hot-toast";
import { Seo, breadcrumbSchema } from "../Lib/seo";

const PrivacyPolicy: React.FC = () => {

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleDownloadClick = () => {
    toast.success("Download started!");
  };

  return (
    <div className="rd-band rd-band--paper min-h-screen px-6 py-12 animate-fade-in">
      <Seo
        title="Privacy Policy | Ridely Package Delivery"
        description="How Ridely collects, uses, and protects your personal data — including location data used for live delivery tracking."
        path="/privacy-policy"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <Toaster position="top-right" />

      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="rd-display text-4xl text-ink">Privacy Policy</h1>

          <div onClick={handleDownloadClick}>
            <PDFDownloadLink
              document={<PrivacyPolicyPDF />}
              fileName="ridely-privacy-policy.pdf"
              className="rd-btn rd-btn--secondary rd-btn--sm"
            >
              {({ loading }) => (loading ? "Preparing..." : "Download PDF")}
            </PDFDownloadLink>
          </div>
        </div>

        <div className="rd-body space-y-4 text-justify leading-relaxed text-muted">
          <p>
            At <strong>Ridely</strong>, your privacy is a top priority...
          </p>

          <h2 className="rd-h3 mt-6 text-xl text-ink">
            1. Information We Collect
          </h2>
          <ul className="list-disc pl-6">
            <li>Personal Information (name, phone number, email, etc.)</li>
            <li>Location Data (for pickup and delivery tracking)</li>
            <li>Device Information and Logs</li>
          </ul>

          <h2 className="rd-h3 mt-6 text-xl text-ink">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6">
            <li>To provide and improve our delivery services</li>
            <li>To communicate updates and support</li>
            <li>To ensure safety, security, and fraud prevention</li>
          </ul>

          <h2 className="rd-h3 mt-6 text-xl text-ink">3. Sharing Your Data</h2>
          <p>
            We do not sell your data. Your information may be shared with
            trusted third-party services...
          </p>

          <h2 id="cookies" className="rd-h3 mt-6 scroll-mt-28 text-xl text-ink">
            4. Cookies &amp; Tracking
          </h2>
          <p>
            We use cookies and similar technologies to keep you signed in,
            remember basic preferences, and understand how the site is used so we
            can improve it. Strictly necessary cookies are required for the
            service to work; analytics cookies help us see which pages are useful
            and which are not.
          </p>
          <p>
            You can clear or block cookies in your browser settings. Blocking the
            strictly necessary ones may stop parts of the app — including
            delivery tracking — from working. We do not sell cookie data or use it
            to build advertising profiles across other websites.
          </p>

          <h2 className="rd-h3 mt-6 text-xl text-ink">5. Your Rights</h2>
          <p>
            You can request, correct, or delete your data at any time by
            contacting us at{" "}
            <a
              href="mailto:support@ridely.app"
              className="rd-link"
            >
              support@ridely.app
            </a>
          </p>

          <h2 className="rd-h3 mt-6 text-xl text-ink">
            6. Updates to This Policy
          </h2>
          <p>
            We may occasionally update this policy. We encourage users to review
            it regularly.
          </p>

          <h2 className="rd-h3 mt-6 text-xl text-ink">7. Contact Us</h2>
          <p>
            If you have any questions or concerns, reach out to our support team
            at{" "}
            <a
              href="mailto:support@ridely.app"
              className="rd-link"
            >
              support@ridely.app
            </a>
            .
          </p>

          <p className="rd-body mt-10 text-sm text-muted-2">
            Last updated: May 28, 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
