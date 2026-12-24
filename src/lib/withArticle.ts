/** "a Marbre", "an EarthCrete": the right article in front of a name. */
export const withArticle = (name: string) => `${/^[aeiou]/i.test(name) ? "an" : "a"} ${name}`;
