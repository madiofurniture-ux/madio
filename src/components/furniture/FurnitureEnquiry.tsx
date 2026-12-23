import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "../LeadForm";
import { PHONES, whatsappLink } from "../../data/business";
import { furnitureCategories } from "../../data/furniture";

/**
 * Furniture enquiry block: the shared LeadForm (which posts through
 * src/lib/enquiry.ts to the enquiry sheet and the CRM, with the honest
 * WhatsApp / email fallback) plus direct WhatsApp and phone options.
 * `piece` pre-fills the form and the WhatsApp message on product pages.
 */
export const FurnitureEnquiry: React.FC<{
  id?: string;
  piece?: string;
  category?: string;
  source: string;
  title?: React.ReactNode;
  intro?: string;
}> = ({
  id = "enquire",
  piece,
  category,
  source,
  title = (
    <>
      Tell us what you're <span className="italic text-brand-gold">furnishing.</span>
    </>
  ),
  intro = "Share the room, the pieces or reference codes you like, and how to reach you. The Madio Furniture team will come back to you.",
}) => {
  const categoryNames = furnitureCategories.map((c) => c.name);
  const initialCategory = category && categoryNames.includes(category) ? category : undefined;
  const waText = piece
    ? `Hello Madio Furniture, I'd like details on ${piece}.`
    : "Hello Madio Furniture, I'd like to talk about furniture for my space.";

  return (
    <section id={id} className="bg-warm-white border-t border-black/10 py-20 lg:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Enquire</p>
          <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl leading-[1.1] text-brand-black">{title}</h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-brand-grey max-w-md">{intro}</p>
          <div className="mt-10 flex flex-col sm:flex-row lg:flex-col gap-3 max-w-sm">
            <a
              href={whatsappLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-charcoal text-white px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-charcoal transition-colors duration-300"
            >
              <MessageCircle size={14} aria-hidden="true" />
              WhatsApp the team
            </a>
            <a
              href={`tel:${PHONES[0].tel}`}
              className="inline-flex items-center justify-center gap-3 border border-brand-black/80 text-brand-black px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
            >
              <Phone size={14} aria-hidden="true" />
              Call {PHONES[0].label}
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <LeadForm
            id={`${id}-form`}
            title={piece ? `Enquire about ${piece}` : "Furniture enquiry"}
            subject={piece ? `Furniture enquiry: ${piece}` : "Furniture enquiry"}
            source={source}
            interestedIn={{ field: "category" }}
            fields={[
              {
                name: "category",
                label: "Category",
                type: "select",
                options: ["Not sure yet", ...categoryNames],
                initial: initialCategory,
              },
              { name: "city", label: "City", placeholder: "e.g. Hyderabad" },
              {
                name: "pieces",
                label: "Pieces or reference codes",
                placeholder: "e.g. MFB-012, a daybed for the living room",
                initial: piece,
                wide: true,
              },
              {
                name: "message",
                label: "About your space",
                type: "textarea",
                placeholder: "Home, office or hospitality project, timelines, anything that helps",
                wide: true,
              },
            ]}
            submitLabel="Send enquiry"
            successTitle="Thank you"
            successText="Your enquiry has reached the Madio Furniture team. We will be in touch soon."
          />
        </div>
      </div>
    </section>
  );
};
