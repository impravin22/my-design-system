import { basePathFromEnv } from "./base-path";

const basePath = basePathFromEnv();

export const PHOTO_WIDTH = 600;
export const PHOTO_HEIGHT = 750;

/** Photographs of the Blend N Bubbles menu, used with the shop's permission. */
export const photo = (slug: string) => `${basePath}/photos/${slug}.webp`;

/** Names, notes and prices as they stand on the shop's own menu. */
export const drinks = [
  { slug: "taiwan-classic-boba", name: "Taiwan Classic Boba", note: "Authentic Taiwanese signature milk tea with chewy tapioca pearls.", price: "Hot ₹129, iced ₹179" },
  { slug: "thai-sunset", name: "Thai Sunset", note: "Bright Thai milk tea in creamy ombre layers with tapioca pearls.", price: "Hot ₹139, iced ₹179" },
  { slug: "kiwi-island-tea", name: "Kiwi Island Tea", note: "Fresh green kiwi fruit tea with kiwi popping boba.", price: "Iced ₹175" },
  { slug: "lychee-blossom-fizz", name: "Lychee Blossom Fizz", note: "Delicate blush pink lychee rose soda with lychee popping boba.", price: "Iced ₹120" },
  { slug: "kyoto-matcha-latte", name: "Kyoto Matcha Latte", note: "Stone-ground matcha latte, creamy over ice.", price: "Hot ₹139, iced ₹179" },
  { slug: "brown-sugar-macchiato", name: "Brown Sugar Macchiato", note: "Brown sugar tiger-stripe coffee with coffee boba and choco chips.", price: "Hot ₹139, iced ₹169" },
] as const;

export type Drink = (typeof drinks)[number];

/** Sections of the shop page. A link goes to the section here, or to it on the template page from anywhere else. */
export const places = [
  { id: "menu", label: "Menu" },
  { id: "more", label: "Stores and events" },
  { id: "story", label: "Story" },
  { id: "visit", label: "Visit" },
] as const;

export const questions = [
  { ask: "When are you open?", answer: "Every day from 12 noon to 10 pm." },
  { ask: "Where is the shop?", answer: "Shop 6, 68/16 Feeder Road, Barrackpore, Kolkata 700120." },
  { ask: "Is New Town open yet?", answer: "Not yet. Our second shop opens soon, and the opening date goes on Instagram first." },
  { ask: "Can I have it delivered?", answer: "Yes. Order on Zomato, Swiggy, Ownly or Toing." },
  { ask: "Do you serve events?", answer: "Yes. We bring the counter to you, with 50 to 200 cups for birthdays, weddings, fests and offices." },
] as const;

type Question = (typeof questions)[number];

/** Every word typed has to appear in the question or its answer, in any order. Commas count as spaces. */
export function matchQuestions(query: string): readonly Question[] {
  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (words.length === 0) return questions;
  return questions.filter((question) => {
    const text = `${question.ask} ${question.answer}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export const languages = [
  { code: "en", name: "English" },
  { code: "bn", name: "বাংলা" },
  { code: "hi", name: "हिन्दी" },
] as const;
