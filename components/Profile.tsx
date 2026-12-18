import { profile } from "@/lib/data";
import FadeIn from "./FadeIn";

export default function Profile() {
  return (
    <section
      id="profile"
      className="relative bg-white pb-16 pt-16 transition-colors duration-300 md:pb-20 md:pt-20 dark:bg-ink-bg"
    >
      <div className="absolute left-0 top-0 h-0.5 w-full bg-gradient-to-r from-transparent via-black to-transparent opacity-[0.06] dark:via-white" />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <FadeIn className="md:col-span-4">
            <h2 className="font-display text-4xl font-medium tracking-tight text-black md:text-5xl dark:text-white">
              PROFILE
              <span className="text-neutral-300 dark:text-neutral-700">.</span>
            </h2>
            <div className="mb-4 mt-6 h-1 w-12 bg-black dark:bg-white" />
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
              Who I am &amp; what I do
            </p>
          </FadeIn>

          <FadeIn delay={100} className="md:col-span-8">
            <div className="relative border-l-2 border-neutral-200 px-6 py-8 md:px-10 dark:border-ink-line">
              <div
                aria-hidden
                className="absolute -top-2 left-4 font-display text-[80px] font-bold leading-none text-black opacity-[0.04] dark:text-white"
              >
                &ldquo;
              </div>
              <p className="text-[1.2rem] font-light leading-[1.8] text-neutral-500 dark:text-[#999]">
                {profile.summary.map(([text, strong], i) => (
                  <span
                    key={i}
                    className={
                      strong
                        ? "profile-keyword text-black dark:text-[#eee]"
                        : undefined
                    }
                  >
                    {/^[.,]/.test(text) ? "" : i ? " " : ""}
                    {text}
                  </span>
                ))}
              </p>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
