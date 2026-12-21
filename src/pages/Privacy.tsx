import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { EMAIL, EXPERIENCE_CENTER, mailtoLink } from "../data/business";

// Plain description of what this website collects and why. It describes only
// what the site actually does: the enquiry and visit forms (src/lib/enquiry.ts),
// the WhatsApp / email fallback, and visit counting through Google Analytics
// (src/lib/analytics.ts). Change this page whenever one
// of those changes.
export const Privacy: React.FC = () => {
  usePageMeta(
    "Privacy | MADIO Hyderabad",
    "How the MADIO website uses the details you send through its enquiry and visit forms, and how it counts visits with Google Analytics.",
  );

  const sections: { title: string; body: React.ReactNode }[] = [
    {
      title: "What you send us",
      body: (
        <>
          When you fill in an enquiry, visit or consultation form, we receive the details you type: usually your name,
          phone number, email address and what your project needs. We use them to reply, to plan your visit to the{" "}
          {EXPERIENCE_CENTER.name}, and to prepare a proposal if you ask for one. They are kept in MADIO's own enquiry
          records and customer system, and only the MADIO team works with them.
        </>
      ),
    },
    {
      title: "WhatsApp and email",
      body: (
        <>
          If you choose to contact us on WhatsApp or by email, your message goes through that service under its own
          privacy terms, and we reply from there.
        </>
      ),
    },
    {
      title: "Counting visits",
      body: (
        <>
          This website uses Google Analytics to count visits, see which pages are read, and count
          how many people book a visit, send an enquiry or tap to call. These tools use cookies and see technical details
          such as your browser, device and approximate location. We look at the totals, not at individual visitors. You
          can block or delete cookies in your browser settings, and the website still works.
        </>
      ),
    },
    {
      title: "What we don't do",
      body: <>We don't sell your details, and we don't use them for anything other than the reasons above.</>,
    },
    {
      title: "Questions or changes",
      body: (
        <>
          To ask what we hold about you, or to have it corrected or removed, write to{" "}
          <a href={mailtoLink("Privacy request")} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            {EMAIL}
          </a>{" "}
          or visit us at {EXPERIENCE_CENTER.fullAddress}.
        </>
      ),
    },
  ];

  return (
    <section className="bg-[#FAFAF7] py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-sans font-semibold">Privacy</p>
        <h1 className="mt-6 text-4xl md:text-5xl font-serif font-light text-[#121212] leading-tight">
          Your details, <span className="italic text-[#C5A059]">used for your project.</span>
        </h1>
        <p className="mt-6 text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
          This page explains what the MADIO website collects and why, in plain words.
        </p>
        <div className="mt-12 border-t border-[#EBE8E2]">
          {sections.map((s) => (
            <div key={s.title} className="py-8 border-b border-[#EBE8E2]">
              <h2 className="text-xl md:text-2xl font-serif font-light text-[#121212]">{s.title}</h2>
              <p className="mt-3 text-sm md:text-[15px] text-[#6B6B6B] font-light leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-[#6B6B6B] font-light">
          <Link to="/contact?source=general" className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            Contact MADIO
          </Link>
        </p>
      </div>
    </section>
  );
};

