import type { Faq } from "../../data/faqs";
import { EXPERIENCE_CENTER, WHATSAPP_NUMBER } from "../../data/business";
import { furnitureCategories } from "../../data/furniture";

// Furniture-only questions for the /furniture landing. Every answer restates
// facts already published on the site or in the MADIO brochure (categories,
// Experience Center address and hours, walk-ins, reference codes, the
// customisation options listed in product specifications). Worded for this
// page so it doesn't repeat the group FAQ on the home page.
const categoryList = (() => {
  const names = furnitureCategories.filter((c) => c.id !== "bar-chairs").map((c) => c.name.toLowerCase());
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
})();

const waDisplay = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`;

export const furnitureFaqs: Faq[] = [
  {
    q: "What can I buy from Madio Furniture?",
    a: `The collection covers ${categoryList}, for homes and for hospitality interiors such as hotel rooms, offices and cafes.`,
  },
  {
    q: "Where can I see Madio Furniture in Hyderabad?",
    a: `At the Madio Experience Center, ${EXPERIENCE_CENTER.fullAddress}. It is open every day from 10:00 AM to 8:00 PM and you can walk in without an appointment, or book a slot so a consultant is ready for you.`,
  },
  {
    q: "Can a piece be customised?",
    a: "Many pieces list their options in the specification on the product page, for example wood type and stain, upholstery material and colour, metal type and shade, or a choice of woods or marble. Ask the team about the piece you like and they will confirm what is possible for it.",
  },
  {
    q: "How do I ask about a specific piece?",
    a: `Every piece on the site has a reference code, such as MFB-012. Send the code through the enquiry form on its page or on WhatsApp at ${waDisplay}, and the team will reply with details and a quotation.`,
  },
  {
    q: "Do you furnish hotels, offices and other hospitality projects?",
    a: "Yes. Alongside homes, Madio Furniture supplies furniture for hospitality interiors, including executive desks and office seating, beds and bedside tables for rooms, and cafe-height tables. Architects and interior designers can bring clients to the Experience Center for a private consultation.",
  },
  {
    q: "What should I bring to a consultation?",
    a: "A floor plan, a few photos of the space or just an idea. The team listens first, then shows you pieces that suit the room.",
  },
];
