import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import policyHtml from "@/data/privacy-policy.html?raw";
import { cn } from "@/lib/utils";

const contents = [
  { id: "scope", label: "Introduction and scope" },
  { id: "responsibilities", label: "Privacy responsibilities" },
  { id: "collection", label: "Information we process" },
  { id: "use", label: "How we use information" },
  { id: "permissions", label: "Device permissions" },
  { id: "offline", label: "Offline access" },
  { id: "ai", label: "Artificial intelligence" },
  { id: "sharing", label: "Service providers and integrations" },
  { id: "hosting", label: "International data hosting" },
  { id: "retention", label: "Retention and deletion" },
  { id: "security", label: "Data security" },
  { id: "rights", label: "Your rights and choices" },
  { id: "children", label: "Children’s privacy" },
  { id: "changes", label: "Policy changes" },
  { id: "contact", label: "Contact" },
];

const PolicyNav = () => {
  const [activeId, setActiveId] = useState(contents[0].id);

  useEffect(() => {
    const updateActive = () => {
      const atPageEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atPageEnd
        ? contents[contents.length - 1]
        : contents.filter(
            ({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= 200,
          ).pop();
      setActiveId((current ?? contents[0]).id);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const links = (
    <ol className="border-l border-[#dbe5f5] text-[15px] leading-5">
      {contents.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={activeId === id ? "location" : undefined}
            className={cn(
              "-ml-px block border-l-2 py-[7px] pl-4 transition-colors",
              activeId === id
                ? "border-[#1763fa] font-semibold text-[#1763fa]"
                : "border-transparent text-slate-600 hover:border-slate-400 hover:text-slate-950",
            )}
          >
            {label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="group rounded-2xl bg-[#f1f6ff] lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold text-[#020817] [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown size={20} className="transition-transform group-open:rotate-180" />
        </summary>
        <nav aria-label="Privacy policy contents" className="px-5 pb-5">
          {links}
        </nav>
      </details>

      <nav
        aria-label="Privacy policy contents"
        className="sticky top-32 hidden max-h-[calc(100vh-9rem)] overflow-y-auto lg:block"
      >
        <p className="mb-4 font-semibold text-[#020817]">On this page</p>
        {links}
      </nav>
    </>
  );
};

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "MACH1 Privacy Policy | Wavionix Technologies Inc.";
    return () => {
      document.title = "MACH1";
    };
  }, []);

  return (
    <>
      <Header variant="dark" />
      <main>
        <section
          data-header-tone="dark"
          className="bg-[#020817] bg-[radial-gradient(60rem_30rem_at_75%_100%,rgba(23,99,250,0.42),transparent_70%)] pb-24 pt-36 text-white sm:pb-40 md:pt-44"
        >
          <div className="site-shell">
            <h1 className="title-balanced text-[42px] font-normal md:text-[64px]">
              Privacy{" "}
              <span className="bg-gradient-to-r from-[#167eff] to-[#90c63d] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-7 text-white/80 md:text-[19px] md:leading-8">
              How we handle personal information across the MACH1 enterprise aviation platform,
              including mobile and web applications.
            </p>
            <p className="mt-6 text-[15px] text-white/70">Effective date: 15 December 2026</p>
          </div>
        </section>

        <section data-header-tone="light" className="relative bg-white pb-24 pt-10 sm:pb-40 sm:pt-6">
          {/* Notched top edge, shared with the other pages */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 180"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 hidden w-full sm:top-[-25px] sm:block md:top-[-38px] lg:top-[-56px] xl:top-[-74px] 2xl:top-[-98px]"
          >
            <path
              d="M0 20.0058C0 8.96019 8.9541 0.00593454 19.9997 0.00574781L360 0L540 0.00608591H630H664.43C671.044 0.00608591 677.229 3.27496 680.955 8.73864L703.476 41.767C711.415 53.4104 728.585 53.4104 736.524 41.7669L759.045 8.73863C762.771 3.27495 768.956 0.00608591 775.57 0.00608591H810H900L1080 0L1420 0.00574781C1431.05 0.00593454 1440 8.96018 1440 20.0057V1171C1440 1182.05 1431.05 1191 1420 1191H20C8.95432 1191 0 1182.05 0 1171V20.0058Z"
              fill="#fff"
            />
          </svg>

          <div className="site-shell relative grid gap-10 lg:grid-cols-[16rem_minmax(0,56rem)] lg:gap-16 xl:gap-24">
            <div>
              <PolicyNav />
            </div>

            <article
              className={cn(
                "min-w-0 text-[16px] leading-7 text-slate-700 md:text-[17px] md:leading-8 lg:pl-12",
                "[&_section+section]:mt-12 [&_section+section]:border-t [&_section+section]:border-[#e3ebf7] [&_section+section]:pt-12 [&_section]:scroll-mt-28 lg:[&_section+section]:scroll-mt-20",
                // Section numbers hang in the left gutter on desktop.
                "[&_h2]:relative [&_h2]:text-[26px] [&_h2]:font-medium [&_h2]:leading-[1.2] [&_h2]:tracking-[-0.02em] [&_h2]:text-[#020817] md:[&_h2]:text-[32px]",
                "[&_h2_span]:mr-3 [&_h2_span]:text-[16px] [&_h2_span]:font-semibold [&_h2_span]:tracking-normal [&_h2_span]:text-[#1763fa] lg:[&_h2_span]:absolute lg:[&_h2_span]:-left-12 lg:[&_h2_span]:top-2.5",
                "[&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#020817]",
                "[&_a]:font-medium [&_a]:text-[#1763fa] [&_a]:underline [&_a]:underline-offset-4",
                "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:marker:text-[#1763fa]",
                "[&_.callout]:mt-6 [&_.callout]:rounded-2xl [&_.callout]:bg-[#f1f6ff] [&_.callout]:px-6 [&_.callout]:py-5 [&_.callout]:text-[#0e1f39]",
                "[&_.contact]:mt-6 [&_.contact]:rounded-3xl [&_.contact]:bg-[linear-gradient(135deg,#0b4bb3_0%,#1763fa_100%)] [&_.contact]:px-6 [&_.contact]:pb-8 [&_.contact]:pt-4 [&_.contact]:text-white md:[&_.contact]:px-10 md:[&_.contact]:pb-10 md:[&_.contact]:pt-6 [&_.contact_a]:text-white [&_.contact_strong]:text-[22px] [&_.contact_strong]:text-white",
                "[&_.table-wrap]:mt-6 [&_.table-wrap]:overflow-x-auto [&_.table-wrap]:rounded-2xl [&_.table-wrap]:border [&_.table-wrap]:border-[#dbe5f5]",
                "[&_table]:w-full [&_table]:text-left [&_table]:text-[15px] [&_table]:leading-6",
                "[&_th]:bg-[#f1f6ff] [&_th]:px-5 [&_th]:py-3.5 [&_th]:font-semibold [&_th]:text-[#020817]",
                "[&_td]:px-5 [&_td]:align-top [&_td:first-child]:font-semibold [&_td:first-child]:text-[#020817]",
                "md:[&_td]:border-t md:[&_td]:border-[#dbe5f5] md:[&_td]:py-4 md:[&_td:first-child]:w-[28%]",
                // Phones: stack each row under its title instead of squeezing the columns.
                "max-md:[&_thead]:sr-only max-md:[&_td]:block max-md:[&_td]:pb-2 max-md:[&_tr]:block max-md:[&_tr]:py-3 max-md:[&_tr+tr]:border-t max-md:[&_tr+tr]:border-[#dbe5f5]",
                "max-md:[&_td:nth-child(3)]:before:font-semibold max-md:[&_td:nth-child(3)]:before:content-['Purpose:_']",
              )}
              dangerouslySetInnerHTML={{ __html: policyHtml }}
            />
          </div>
        </section>
      </main>
      <Footer variant="dark" />
    </>
  );
};

export default PrivacyPolicy;
