import { useEffect } from "react";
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

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "MACH1 Privacy Policy | Wavionix Technologies Inc.";
    return () => {
      document.title = "MACH1";
    };
  }, []);

  return (
    <>
      <Header variant="light" />
      <main data-header-tone="light" className="bg-white pb-24 pt-32 text-[#1c2430]">
        <div className="site-shell">
          <div className="py-12 text-center md:px-10 md:py-16">
            <span className="inline-flex rounded-full border border-[#d8cfbe] bg-white px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-[#7a6d58]">
              Wavionix Technologies Inc.
            </span>
            <h1 className="title-balanced mt-7 text-[34px] font-normal leading-[1.08] text-[#16202b] md:text-[48px]">
              Privacy Policy
            </h1>
            <p className="copy-balanced mx-auto mt-6 max-w-3xl text-[15px] leading-7 text-[#5d6673] md:text-[17px]">
              How we handle personal information across the MACH1 enterprise aviation platform,
              including mobile and web applications.
            </p>
            <p className="mt-6 text-[14px] font-semibold text-[#6d7480]">
              Effective date: 15 December 2026
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
            <nav
              aria-label="Privacy policy contents"
              className="rounded-[28px] bg-[#fbfaf7] p-6 shadow-[0_20px_60px_rgba(35,44,60,0.06)] lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8c7f69]">
                On this page
              </p>
              <ol className="mt-4 grid gap-x-6 gap-y-2.5 text-[14px] leading-5 text-[#4f5966] sm:grid-cols-2 lg:grid-cols-1">
                {contents.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="elegant-transition hover:text-[#155eef]">
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article
              className={cn(
                "min-w-0 rounded-[28px] bg-white px-6 py-8 text-[15px] leading-7 text-[#33404d] shadow-[0_22px_60px_rgba(35,44,60,0.06)] md:px-10 md:py-12 md:text-[16px]",
                "[&_section+section]:mt-12 [&_section]:scroll-mt-28",
                "[&_h2]:text-[24px] [&_h2]:font-normal [&_h2]:leading-[1.2] [&_h2]:text-[#16202b] [&_h2]:md:text-[30px]",
                "[&_h2_span]:mb-2 [&_h2_span]:block [&_h2_span]:text-[12px] [&_h2_span]:font-semibold [&_h2_span]:tracking-[0.18em] [&_h2_span]:text-[#8c7f69]",
                "[&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#16202b]",
                "[&_a]:text-[#155eef] [&_a]:underline [&_a]:underline-offset-4",
                "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
                "[&_.callout]:mt-6 [&_.callout]:border-l-4 [&_.callout]:border-[#d8cfbe] [&_.callout]:bg-[#fbfaf7] [&_.callout]:px-5 [&_.callout]:py-4",
                "[&_.contact]:mt-6 [&_.contact]:rounded-[24px] [&_.contact]:bg-[#fbfaf7] [&_.contact]:px-6 [&_.contact]:pb-6 [&_.contact]:pt-2",
                "[&_.table-wrap]:mt-6 [&_.table-wrap]:overflow-x-auto [&_.table-wrap]:rounded-[20px] [&_.table-wrap]:border [&_.table-wrap]:border-[#e8e2d6]",
                "[&_table]:w-full [&_table]:text-left [&_table]:text-[14px] [&_table]:leading-6",
                "[&_th]:bg-[#fbfaf7] [&_th]:px-5 [&_th]:py-3.5 [&_th]:font-semibold [&_th]:text-[#16202b]",
                "[&_td]:px-5 [&_td]:align-top [&_td:first-child]:font-semibold [&_td:first-child]:text-[#16202b]",
                "md:[&_td]:border-t md:[&_td]:border-[#e8e2d6] md:[&_td]:py-3.5 md:[&_td:first-child]:w-[28%]",
                // Phones: stack each row under its title instead of squeezing the columns.
                "max-md:[&_thead]:sr-only max-md:[&_td]:block max-md:[&_td]:pb-2 max-md:[&_tr]:block max-md:[&_tr]:py-3 max-md:[&_tr+tr]:border-t max-md:[&_tr+tr]:border-[#e8e2d6]",
                "max-md:[&_td:nth-child(3)]:before:font-semibold max-md:[&_td:nth-child(3)]:before:content-['Purpose:_']",
              )}
              dangerouslySetInnerHTML={{ __html: policyHtml }}
            />
          </div>
        </div>
      </main>
      <Footer variant="dark" />
    </>
  );
};

export default PrivacyPolicy;
