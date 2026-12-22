// Selected reviews from MADIO's own Google Business listing ("Madio Furniture",
// Shilpa Hills, Kondapur). Quoted word for word from Google Maps, checked on
// 23 Dec 2026, when the listing showed 4.9 stars from 62 reviews. Only add a
// review here after reading it on the listing itself; never edit the wording.

export const GOOGLE_RATING = 4.9;

// Opens the listing on Google Maps, where visitors can read every review.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Madio+Furniture+Shilpa+Hills+Kondapur+Hyderabad";

export interface GoogleReview {
  author: string;
  /** Shown under the name, only when the review itself says it. */
  role?: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "rudraja guduri",
    role: "Interior designer",
    text: "As an interior designer, I definitely suggest this place. You'll find a collection here that is not available in the market. Apart from furniture, they have sliding aluminium solutions, artefacts and many more verticals. You can keep it in your wishlist!",
  },
  {
    author: "jyothi k",
    text: "Madio Furniture exceeded my expectations. Their pieces are masterfully crafted, stylish and incredibly comfortable. The Quality is exceptional and the attention to detail is impressive. Staffs are really good and they treat Customers very well.",
  },
  {
    author: "Kesava Raju V",
    text: "Really appreciate Sunil from Madio Furniture for the beautiful texture paint work. It’s turned out amazing and added a great finish to the space. Thank you for the excellent craftsmanship!",
  },
  {
    author: "Nikesh Simha",
    text: "Jagdeesh and his staff are great people to work with for all your furniture needs !!!",
  },
  {
    author: "Thanmaya P",
    text: "They have a great collection of sofa’s and all. Really recommend this shop of all home furniture",
  },
];
