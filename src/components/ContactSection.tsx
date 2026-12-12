import { useState, type FormEvent } from "react";
import { MotionConfig, motion } from "motion/react";

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      !trimmedEmail ||
      !trimmedEmail.includes("@") ||
      !trimmedEmail.includes(".")
    ) {
      setError("Enter a valid email.");
      return;
    }
    if (!trimmedMessage) {
      setError("Write a review.");
      return;
    }

    setError("");
    setSent(true);
    setEmail("");
    setMessage("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="relative bg-[var(--cream)] border-t border-[var(--cream-dark)] py-20 sm:py-28 text-[var(--midnight)] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-grain opacity-[0.18] mix-blend-multiply"
        />

        <div className="relative z-10 max-w-[1100px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Direct Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="font-hn text-xs font-bold uppercase tracking-[0.08em] text-[var(--navy-soft)]">
                Reviews
              </p>

              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] leading-[0.95] text-[var(--midnight)]">
                Leave a review
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--navy-soft)]">
                Tell us about the fit, quality, delivery, or how the piece feels
                when you wear it.
              </p>

              <div className="mt-8 space-y-2 text-sm">
                <a
                  href="mailto:studio@saharastitch.com"
                  className="block font-semibold text-[var(--midnight)] hover:text-[var(--blood)] transition-colors w-fit"
                >
                  studio@saharastitch.com
                </a>
                <p className="text-[var(--navy-soft)]">Tunis, Tunisia</p>
              </div>
            </motion.div>

            {/* Right: Simple Underline Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-7"
            >
              {sent ? (
                <div className="py-8 border-t border-[var(--midnight)]/20">
                  <p className="font-hn text-lg font-bold text-[var(--midnight)]">
                    Review submitted.
                  </p>
                  <p className="mt-1 text-sm text-[var(--navy-soft)]">
                    Thank you for sharing your experience.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--blood)] hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--navy-soft)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="you@domain.com"
                      className="mt-1 w-full bg-transparent border-b border-[var(--midnight)]/25 focus:border-[var(--blood)] focus:outline-none py-3 text-sm sm:text-base text-[var(--midnight)] placeholder:text-[var(--navy-soft)]/55 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--navy-soft)]"
                    >
                      Your review
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Example: The fit was true to size, the fabric feels premium, and the delivery was quick."
                      className="mt-1 w-full bg-transparent border-b border-[var(--midnight)]/25 focus:border-[var(--blood)] focus:outline-none py-3 text-sm sm:text-base text-[var(--midnight)] placeholder:text-[var(--navy-soft)]/55 transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-[var(--blood)]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="bg-[var(--blood)] hover:bg-[var(--blood-hover)] active:bg-[var(--blood-dark)] text-[#ffffff] text-xs font-bold uppercase tracking-[0.08em] px-7 py-3.5 transition-colors duration-200 cursor-pointer"
                  >
                    Submit review
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
