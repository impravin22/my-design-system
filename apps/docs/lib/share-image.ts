import { getSiteUrl } from "./site";

/** The picture shown when a link to the docs is shared. Rendered by app/og.png/route.tsx. */
export const shareImage = {
  url: `${getSiteUrl()}/og.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "My Design System. Tokens, accessible components, and a public registry.",
};
