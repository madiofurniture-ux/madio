import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Sparkles, ChevronDown, Clock, Globe, PenTool } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { LeadForm } from "../components/LeadForm";
import { whatsappLink } from "../data/business";

const INTERESTS = [
  "General enquiry",
  "Madio Furniture",
  "Madio Architectural Plasters (MAP)",
  "Madio Doors and Windows",
  "More than one brand",
];

export const Contact: React.FC = () => {
  usePageMeta(
    "Contact MADIO Hyderabad | Experience Center, Kondapur",
    "Visit or contact MADIO in Kondapur, Hyderabad: Experience Center open daily 10 AM to 8 PM. Call +91 99486 01899, WhatsApp, or send a request for furniture, plasters or doors and windows.",
    {
      jsonLd: [
        breadcrumbJsonLd([{ name: "Madio", path: "/" }, { name: "Contact", path: "/contact" }]),
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact MADIO",
          url: absoluteUrl("/contact"),
          about: { "@id": absoluteUrl("/#organization") },
        },
      ],
    }
  );

  const [searchParams] = useSearchParams();
  const sourceParam = searchParams.get("source") || "";
  const categoryParam = searchParams.get("category") || "";
  const productParam = searchParams.get("product") || "";
  const collectionParam = searchParams.get("collection") || "";
  const systemParam = searchParams.get("system") || "";

  // Map source parameter to default interestedIn value
  let defaultInterest = INTERESTS[0];
  if (sourceParam === "furniture") defaultInterest = INTERESTS[1];
  else if (sourceParam === "map") defaultInterest = INTERESTS[2];
  else if (sourceParam === "doors-windows") defaultInterest = INTERESTS[3];

  // Pre-filled message context
  let initialMessage = "";
  if (sourceParam === "furniture") {
    initialMessage = "Enquiry regarding Madio Furniture";
    if (categoryParam) initialMessage += ` (Category: ${categoryParam})`;
    if (productParam) initialMessage += `, Product Code: ${productParam}`;
    initialMessage += ".\n\n";
  } else if (sourceParam === "map") {
    initialMessage = "Enquiry regarding Madio Architectural Plasters";
    if (collectionParam) initialMessage += ` (Collection: ${collectionParam})`;
    initialMessage += ".\n\n";
  } else if (sourceParam === "doors-windows") {
    initialMessage = "Enquiry regarding Madio Doors and Windows";
    if (systemParam) initialMessage += ` (System: ${systemParam})`;
    initialMessage += ".\n\n";
  }

  return (
    <div className="bg-[#F4F1EA] min-h-screen">
      {/* ── Dark Overlay Hero Section ── */}
      <section className="relative h-[60vh] flex items-center justify-center bg-[#121212] overflow-hidden">
        {/* Background/Texture Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 50%)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-[#121212]/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center text-white flex flex-col items-center">
          <div className="flex items-center space-x-2 border border-[#C5A059]/60 px-4 py-1.5 mb-6 animate-fade-in">
            <Sparkles size={12} className="text-[#C5A059]" />
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans text-[#EBE8E2]">
              Contact HQ
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light tracking-wide leading-tight mb-6 animate-fade-in-up">
            Get in <span className="italic font-normal text-[#C5A059]">touch</span>
          </h1>

          <p className="text-sm md:text-base tracking-wider font-light text-[#F4F1EA]/90 max-w-2xl mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Have questions about furniture customisations, architectural finishes, window systems, or specifications? Complete our contact form or reach out directly to our Hyderabad showroom unit.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <a
              href="#form-section"
              className="w-full sm:w-auto px-10 py-3.5 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-all duration-300 shadow-md text-center"
            >
              Enquire Now
            </a>
            <a
              href="https://wa.me/919948601899"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-3.5 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-white text-white hover:bg-white hover:text-[#121212] transition-all duration-300 text-center"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-white/50 animate-bounce">
          <span className="text-[9px] uppercase tracking-[0.25em] mb-2 font-sans font-light">Scroll Down</span>
          <ChevronDown size={14} />
        </div>
      </section>

      {/* ── Form Section ── */}
      <section id="form-section" className="max-w-7xl mx-auto px-6 md:px-12 py-24 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Details Column (Left) */}
          <div className="lg:col-span-5 space-y-12 reveal-on-scroll">
            
            {/* Direct Details */}
            <div className="space-y-8">
              <h2 className="text-2xl font-serif font-light text-[#121212] border-b border-[#EBE8E2] pb-4">
                Office Information
              </h2>
              
              <div className="space-y-6 text-sm font-light">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <MapPin size={20} className="text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase text-[#6B6B6B] tracking-wider block font-sans font-semibold mb-1">
                      HQ Address
                    </span>
                    <p className="text-[#121212] leading-relaxed">
                      1st Floor, Road No.1, Plot No.25, Shilpa Hills, Kondapur, Hyderabad, Telangana 500084
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <Phone size={18} className="text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase text-[#6B6B6B] tracking-wider block font-sans font-semibold mb-1">
                      Contact Numbers
                    </span>
                    <div className="flex flex-col text-[#121212] font-medium">
                      <a href="tel:+919948601899" className="hover:text-[#C5A059] transition-colors">
                        +91 99486 01899
                      </a>
                      <a href="tel:+919948601799" className="hover:text-[#C5A059] transition-colors mt-0.5">
                        +91 99486 01799
                      </a>
                      <a href="tel:+914035209199" className="hover:text-[#C5A059] transition-colors mt-0.5">
                        040 3520 9199
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email & Web */}
                <div className="flex items-start space-x-4">
                  <Mail size={18} className="text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase text-[#6B6B6B] tracking-wider block font-sans font-semibold mb-1">
                      Online Channels
                    </span>
                    <div className="flex flex-col text-[#121212]">
                      <a href="mailto:info@madio.in" className="hover:text-[#C5A059] transition-colors font-medium">
                        info@madio.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-[#F4F1EA]/60 p-8 border border-[#EBE8E2] space-y-4">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-sans font-bold block">
                Instant Chat
              </span>
              <h3 className="text-xl font-serif font-light text-[#121212]">
                Connect via WhatsApp
              </h3>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                Need quick product specifications, catalogue PDFs, or shade pricing sent straight to your device? 
              </p>
              <a
                href="https://wa.me/919948601899"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-[#25D366] text-white px-6 py-3 text-xs uppercase tracking-widest font-sans font-semibold hover:bg-[#128C7E] transition-colors shadow-sm"
              >
                <MessageCircle size={16} />
                <span>Chat with Advisor</span>
              </a>
            </div>

            {/* Other ways in */}
            <div className="grid gap-4">
              <Link
                to="/visit"
                className="group flex items-start gap-4 border border-[#EBE8E2] bg-white p-6 hover:border-[#C5A059] transition-colors"
              >
                <Clock size={18} className="text-[#C5A059] mt-1 shrink-0" />
                <span>
                  <span className="block text-sm font-serif text-[#121212]">Book a visit to the Experience Center</span>
                  <span className="block text-xs text-[#6B6B6B] font-light mt-1">
                    Pick a day and time and we'll have the right specialist ready for you.
                  </span>
                </span>
              </Link>
              <Link
                to="/architects"
                className="group flex items-start gap-4 border border-[#EBE8E2] bg-white p-6 hover:border-[#C5A059] transition-colors"
              >
                <PenTool size={18} className="text-[#C5A059] mt-1 shrink-0" />
                <span>
                  <span className="block text-sm font-serif text-[#121212]">Architects and interior designers</span>
                  <span className="block text-xs text-[#6B6B6B] font-light mt-1">
                    Register as a trade partner, request samples and specification files.
                  </span>
                </span>
              </Link>
              <a
                href={whatsappLink("Hello MADIO, I'm enquiring from outside India. Country: ")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border border-[#EBE8E2] bg-white p-6 hover:border-[#C5A059] transition-colors"
              >
                <Globe size={18} className="text-[#C5A059] mt-1 shrink-0" />
                <span>
                  <span className="block text-sm font-serif text-[#121212]">Enquiring from outside India?</span>
                  <span className="block text-xs text-[#6B6B6B] font-light mt-1">
                    Message us on WhatsApp or use the form with your country, and we'll reply by email.
                  </span>
                </span>
              </a>
            </div>

          </div>

          {/* Form Column (Right) */}
          <div className="lg:col-span-7 reveal-on-scroll" style={{ transitionDelay: "0.15s" }}>
            <LeadForm
              title="Enquiry form"
              subject="Website enquiry"
              source={sourceParam || "contact"}
              interestedIn={{ field: "interestedIn" }}
              fields={[
                {
                  name: "interestedIn",
                  label: "Interested in",
                  type: "select",
                  options: INTERESTS,
                  initial: defaultInterest,
                },
                {
                  name: "topic",
                  label: "Topic",
                  type: "select",
                  options: [
                    "Quote for my home or project",
                    "Architectural consultation",
                    "Showroom visit",
                    "Dealer / distribution enquiry",
                    "International / export enquiry",
                    "Product technical support",
                    "Career / applicator training",
                    "General question",
                  ],
                },
                { name: "city", label: "City" },
                { name: "country", label: "Country", initial: "India" },
                {
                  name: "message",
                  label: "Your message",
                  type: "textarea",
                  required: true,
                  initial: initialMessage,
                  placeholder: "What are you planning? Rooms, finishes, openings, timeline…",
                },
              ]}
              submitLabel="Send enquiry"
              successTitle="Thank you. Your enquiry has been sent."
              successText="A member of the MADIO team will call or email you. For a faster reply, message us on WhatsApp."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
