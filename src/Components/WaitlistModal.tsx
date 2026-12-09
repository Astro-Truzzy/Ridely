"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon as XIcon } from "@heroicons/react/24/outline";
import ThankYouPopup from "./ThankYouPopup";
import { RiEBike2Fill } from "react-icons/ri";
import { FaPerson } from "react-icons/fa6";
import { submitWaitlistSignup } from "../Lib/waitlist";

export default function WaitlistModal({
  show,
  onClose,
  initialRole,
}: {
  show: boolean;
  onClose: () => void;
  /** Pre-select the customer or rider path (used by page-level CTAs). */
  initialRole?: "customer" | "rider";
}) {
  const [role, setRole] = useState<"customer" | "rider" | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  // Every time the modal is opened, start from the role the caller asked for —
  // or from role selection if they didn't ask for one.
  useEffect(() => {
    if (!show) return;
    setRole(initialRole ?? null);
    setShowPopup(false);
    setErrors({});
    setSubmitError("");
  }, [show, initialRole]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    sex: "",
    age: "",
    phone: "",
    referral: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handlePopupClose = () => {
    setShowPopup(false);
    onClose();
    // Reset so reopening the modal starts fresh at role selection.
    setRole(null);
    setFormData({ name: "", email: "", city: "", sex: "", age: "", phone: "", referral: "" });
    setErrors({});
    setSubmitError("");
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.city.trim()) newErrors.city = "City is required";

    if (role === "customer") {
      if (!formData.sex) newErrors.sex = "Sex is required";
    } else if (role === "rider") {
      if (!formData.age.trim()) newErrors.age = "Age is required";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !validate()) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      const result = await submitWaitlistSignup({
        role,
        name: formData.name.trim(),
        email: formData.email.trim(),
        city: formData.city.trim(),
        ...(formData.referral ? { referral_source: formData.referral } : {}),
        ...(role === "customer"
          ? { sex: formData.sex }
          : { age: formData.age, phone: formData.phone.trim() }),
      });

      if ("error" in result) {
        setSubmitError(result.error);
        return;
      }

      // Success: close the modal and let the toast stand on its own so it's
      // fully visible (outside the modal's overflow/transform container).
      setShowPopup(true);
      onClose();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 40 },
  };

  const labelClass = "rd-eyebrow mb-1.5 block";
  const inputClass =
    "rd-inset w-full px-3 py-2.5 text-base text-ink placeholder:text-muted-2 focus:border-blue-line focus:outline-none focus:ring-2 focus:ring-blue/15 transition-colors";
  const roleCardClass =
    "group w-full rounded-[14px] border border-line bg-card p-4 text-left transition-colors hover:border-blue-line hover:bg-blue-tint/40 sm:p-5";

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[18px] bg-card p-6 sm:p-8"
              style={{
                border: "1px solid var(--line)",
                boxShadow: "var(--shadow-3)",
              }}
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 rounded-[10px] p-1.5 text-muted transition-colors hover:bg-paper-2 hover:text-ink"
                title="Close"
                aria-label="Close"
              >
                <XIcon className="h-5 w-5" />
              </button>

              {!role && !showPopup && (
                <>
                  <h2 className="rd-display mb-2 pr-8 text-center text-xl text-ink sm:text-2xl">
                    Join the Ridely waitlist
                  </h2>
                  <p className="rd-body mb-6 text-center text-sm text-muted sm:text-base">
                    How would you like to use Ridely?
                  </p>

                  <div className="flex flex-col gap-3 sm:gap-4">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      className={roleCardClass}
                      onClick={() => setRole("customer")}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-paper-2 text-ink transition-colors group-hover:border-blue-line group-hover:bg-blue-tint group-hover:text-blue">
                          <FaPerson className="w-5 h-5" />
                        </span>
                        <div>
                          <span className="rd-h3 block text-ink">
                            I need deliveries
                          </span>
                          <span className="rd-body mt-0.5 block text-sm text-muted">
                            Get fast, reliable delivery in your city
                          </span>
                        </div>
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      className={roleCardClass}
                      onClick={() => setRole("rider")}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-paper-2 text-ink transition-colors group-hover:border-blue-line group-hover:bg-blue-tint group-hover:text-blue">
                          <RiEBike2Fill className="w-5 h-5" />
                        </span>
                        <div>
                          <span className="rd-h3 block text-ink">
                            I want to earn as a rider
                          </span>
                          <span className="rd-body mt-0.5 block text-sm text-muted">
                            Join our fleet and start earning on your schedule
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                </>
              )}

              {role && !showPopup && (
                <form onSubmit={handleSubmit} className="mt-1 space-y-4 pr-6">
                  <div>
                    <h3 className="rd-h3 text-lg text-ink sm:text-xl">
                      {role === "customer" ? "Customer details" : "Rider details"}
                    </h3>
                    <p className="rd-body mt-1 text-sm text-muted">
                      {role === "customer"
                        ? "Tell us a bit about yourself to secure your spot."
                        : "We'll reach out when rider spots open in your area."}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      className={inputClass}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {role === "customer" ? (
                    <div>
                      <label htmlFor="sex" className={labelClass}>
                        Sex
                      </label>
                      <select
                        id="sex"
                        className={`${inputClass} cursor-pointer appearance-none`}
                        defaultValue=""
                        onChange={(e) =>
                          setFormData({ ...formData, sex: e.target.value })
                        }
                      >
                        <option value="" disabled>
                          Select sex
                        </option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                      {errors.sex && (
                        <p className="mt-1 text-xs text-red-600">{errors.sex}</p>
                      )}
                    </div>
                  ) : (
                    <>
                      <div>
                        <label htmlFor="age" className={labelClass}>
                          Age
                        </label>
                        <input
                          id="age"
                          type="number"
                          placeholder="Your age"
                          min={18}
                          className={inputClass}
                          onChange={(e) =>
                            setFormData({ ...formData, age: e.target.value })
                          }
                        />
                        {errors.age && (
                          <p className="mt-1 text-xs text-red-600">{errors.age}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelClass}>
                          WhatsApp number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+234 800 000 0000"
                          className={inputClass}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={inputClass}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="city" className={labelClass}>
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      placeholder="Where are you based?"
                      className={inputClass}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="referral" className={labelClass}>
                      How did you hear about us?{" "}
                      <span className="normal-case">(optional)</span>
                    </label>
                    <select
                      id="referral"
                      className={`${inputClass} cursor-pointer appearance-none`}
                      defaultValue=""
                      onChange={(e) =>
                        setFormData({ ...formData, referral: e.target.value })
                      }
                    >
                      <option value="" disabled>
                        Select an option
                      </option>
                      <option value="friends_family">Friends or family</option>
                      <option value="social_media">Social media</option>
                      <option value="online_ad">An online ad</option>
                      <option value="radio_tv">Radio or TV</option>
                      <option value="flyer">Flyer or poster</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {submitError && (
                    <p className="text-center text-sm text-red-600">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={() => setRole(null)}
                      disabled={isSubmitting}
                      className="text-sm text-muted transition-colors hover:text-ink disabled:opacity-50 sm:text-left"
                    >
                      ← Go back
                    </button>
                    <motion.button
                      whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="rd-btn rd-btn--primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? "Joining…" : "Join waitlist"}
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ThankYouPopup show={showPopup} onClose={handlePopupClose} />
    </>
  );
}