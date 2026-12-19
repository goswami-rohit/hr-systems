import type { IconType } from "react-icons";
import {
  LuUsers,
  LuClipboardList,
  LuFileText,
  LuChartNoAxesCombined,
  LuTrendingUp,
  LuAward,
  LuScale,
  LuShieldCheck,
  LuDoorOpen,
  LuCpu,
  LuFactory,
  LuStethoscope,
  LuLandmark,
  LuBuilding2,
  LuHeartHandshake,
  LuPhone,
  LuMail,
} from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa6";

const PHONE_DISPLAY = "+91 91670 13435";
const PHONE_HREF = "tel:+919167013435";
const EMAIL_PRIMARY = "ranjushree@hrsystems.in";
const EMAIL_SECONDARY = "ranjushree.hr@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/ranjushree-gogoi-40377196/";

const lifecycle = [
  { stage: "Recruit", note: "Skilled, mid-level and leadership hiring" },
  { stage: "Induct", note: "Induction, job descriptions and KRAs" },
  { stage: "Set policy", note: "HR, compensation and appointment papers" },
  { stage: "Appraise", note: "Performance appraisal and promotion process" },
  { stage: "Reward", note: "Recognition practices built around your team" },
  { stage: "Comply", note: "Industrial relations, statutory and POSH" },
  { stage: "Exit", note: "A clean, documented separation process" },
];

const services: { icon: IconType; title: string; text: string }[] = [
  {
    icon: LuUsers,
    title: "Recruitment of skilled employees",
    text: "Talent acquisition across IT and non-IT roles, from mid-level hires to executive and leadership positions.",
  },
  {
    icon: LuClipboardList,
    title: "Induction, job descriptions and KRAs",
    text: "New joiners start with clear roles and clear measures of success.",
  },
  {
    icon: LuFileText,
    title: "HR, compensation and appointment policy",
    text: "Policies and appointment formalities drafted to fit how your business works.",
  },
  {
    icon: LuChartNoAxesCombined,
    title: "Performance appraisal systems",
    text: "A competent appraisal system that builds a culture of accountability.",
  },
  {
    icon: LuTrendingUp,
    title: "Promotion, demotion and training",
    text: "A defined process for movement within the company, with training to lift performance.",
  },
  {
    icon: LuAward,
    title: "Rewards and recognition",
    text: "Recognition practices designed around what your people and your client need.",
  },
  {
    icon: LuScale,
    title: "Industrial relations and statutory compliance",
    text: "Support for employee relations and the statutory side of running a workforce.",
  },
  {
    icon: LuShieldCheck,
    title: "Grievance redressal and POSH committees",
    text: "Committees set up and structured to meet POSH Act requirements.",
  },
  {
    icon: LuDoorOpen,
    title: "Employment exit procedures",
    text: "Resignation, termination and full-and-final handled by the book.",
  },
];

const industries: { icon: IconType; name: string }[] = [
  { icon: LuCpu, name: "IT sector" },
  { icon: LuFactory, name: "Manufacturing" },
  { icon: LuStethoscope, name: "Hospital and pharma" },
  { icon: LuLandmark, name: "Banking and finance" },
  { icon: LuBuilding2, name: "Infrastructure and real estate" },
  { icon: LuHeartHandshake, name: "NGOs" },
];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-rule bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-semibold tracking-tight text-navy">
              HR Systems
            </span>
            <span className="hidden text-sm text-muted sm:inline">
              Since 2019
            </span>
          </a>
          <nav className="flex items-center gap-7 text-sm">
            <a href="#services" className="hidden hover:text-brass md:inline">
              Services
            </a>
            <a href="#industries" className="hidden hover:text-brass md:inline">
              Industries
            </a>
            <a href="#about" className="hidden hover:text-brass md:inline">
              About
            </a>
            <a
              href="#contact"
              className="bg-navy px-4 py-2 font-medium text-paper hover:bg-navy-deep"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-14 px-6 pt-16 pb-20 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="mb-6 text-sm text-muted">
              Recruitment and HR consultancy, working across India
            </p>
            <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight text-navy sm:text-6xl lg:text-7xl">
              Hiring and HR support for the whole employee lifecycle.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              We help organisations find the right people, put sound HR
              practices in place and stay compliant. We have been doing it
              since 2019, with a network of industry mentors behind every
              engagement.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-navy px-6 py-3 font-medium text-paper hover:bg-navy-deep"
              >
                Talk to us about hiring
              </a>
              <a
                href="#services"
                className="border border-navy px-6 py-3 font-medium text-navy hover:bg-sage"
              >
                See what we do
              </a>
            </div>
          </div>

          {/* Lifecycle: the one memorable element */}
          <aside
            aria-label="The employee lifecycle we support"
            className="self-start bg-navy p-8 text-paper sm:p-10"
          >
            <h2 className="font-display text-2xl text-brass-light">
              One partner, hire to exit
            </h2>
            <ol className="mt-8">
              {lifecycle.map((item, i) => (
                <li key={item.stage} className="relative flex gap-5 pb-6 last:pb-0">
                  {i < lifecycle.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-8 left-[15px] h-[calc(100%-1.5rem)] w-px bg-paper/25"
                    />
                  )}
                  <span className="relative z-10 grid size-8 shrink-0 place-items-center border border-brass-light bg-navy text-sm text-brass-light">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium">{item.stage}</p>
                    <p className="text-sm leading-snug text-paper/70">
                      {item.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-rule bg-sage">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.6fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="font-display text-4xl leading-tight font-medium text-navy sm:text-5xl">
                What we take off your plate
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-muted">
                Recruitment is where many clients start. Most stay for the
                policies, appraisals and compliance work that follow.
              </p>
            </div>
            <ul className="border-t border-navy/40">
              {services.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-rule py-6"
                >
                  <Icon aria-hidden className="mt-1 size-6 text-brass" />
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{title}</h3>
                    <p className="mt-1 max-w-xl leading-relaxed text-muted">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Industries */}
        <section id="industries" className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl leading-tight font-medium text-navy sm:text-5xl">
              Industries we hire and advise for
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Hiring across IT and non-IT roles, with mentors who know each
              sector from the inside.
            </p>
          </div>
          <ul className="mt-12 grid border-t border-l border-rule sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ icon: Icon, name }) => (
              <li
                key={name}
                className="flex items-center gap-4 border-r border-b border-rule px-6 py-7"
              >
                <Icon aria-hidden className="size-7 shrink-0 text-brass" />
                <span className="text-lg font-medium text-navy">{name}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* About */}
        <section id="about" className="bg-navy text-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-display text-4xl leading-tight font-medium sm:text-5xl">
                Why organisations choose HR Systems
              </h2>
              <p className="mt-6 max-w-lg leading-relaxed text-paper/75">
                We provide employee lifecycle management and people solutions
                shaped around your business. Our network of industry-specific
                mentors across India brings expert guidance and customised
                answers rather than a standard package.
              </p>
              <p className="mt-4 max-w-lg leading-relaxed text-paper/75">
                Beyond HR, we also make client introductions and business
                referrals, and support domestic and international
                collaborations through our wider network.
              </p>
            </div>
            <div className="space-y-10 lg:border-l lg:border-paper/20 lg:pl-16">
              <div>
                <h3 className="font-display text-2xl text-brass-light">
                  Our vision
                </h3>
                <p className="mt-3 leading-relaxed text-paper/75">
                  To be known for professionalism and service excellence,
                  giving organisations thorough management and HRD solutions,
                  and to keep adapting as industries change.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl text-brass-light">
                  Our mission
                </h3>
                <p className="mt-3 leading-relaxed text-paper/75">
                  To change how organisations approach management and human
                  resources, with tailor-made solutions and control systems
                  that line up with your strategic goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <h2 className="font-display text-4xl leading-tight font-medium text-navy sm:text-5xl">
                Tell us what you are hiring for
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted">
                Call or write with the role, the policy gap or the compliance
                question. We will reply with how we would approach it.
              </p>
            </div>
            <ul className="border-t border-navy/40">
              <li className="border-b border-rule">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-5 py-5 hover:text-brass"
                >
                  <LuPhone aria-hidden className="size-6 text-brass" />
                  <span>
                    <span className="block text-sm text-muted">Call</span>
                    <span className="text-lg font-medium text-navy">
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-rule">
                <a
                  href={`mailto:${EMAIL_PRIMARY}`}
                  className="flex items-center gap-5 py-5 hover:text-brass"
                >
                  <LuMail aria-hidden className="size-6 text-brass" />
                  <span>
                    <span className="block text-sm text-muted">Email</span>
                    <span className="text-lg font-medium break-all text-navy">
                      {EMAIL_PRIMARY}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-rule">
                <a
                  href={`mailto:${EMAIL_SECONDARY}`}
                  className="flex items-center gap-5 py-5 hover:text-brass"
                >
                  <LuMail aria-hidden className="size-6 text-brass" />
                  <span>
                    <span className="block text-sm text-muted">
                      Alternate email
                    </span>
                    <span className="text-lg font-medium break-all text-navy">
                      {EMAIL_SECONDARY}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-b border-rule">
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 py-5 hover:text-brass"
                >
                  <FaLinkedinIn aria-hidden className="size-6 text-brass" />
                  <span>
                    <span className="block text-sm text-muted">LinkedIn</span>
                    <span className="text-lg font-medium text-navy">
                      Connect with HR Systems
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            <span className="font-display text-base font-semibold text-navy">
              HR Systems
            </span>{" "}
            Recruitment, HR consultancy and business development
          </p>
          <p>© {new Date().getFullYear()} HR Systems. Serving clients since 2019.</p>
        </div>
      </footer>
    </>
  );
}