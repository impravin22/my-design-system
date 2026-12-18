import type { ComponentDoc } from "../lib/component-doc";

export const languageSwitcherApi = {
  name: "LanguageSwitcher",
  slug: "language-switcher",
  description: "Chooses the language of the site. Each language is written in itself, so a reader who is lost can still find their own.",
  props: [
    { name: "languages", type: "{ code: string; name: string }[]", required: true, description: 'The choices. code is a language tag such as "bn", and name is the language in its own words.' },
    { name: "value", type: "string", description: "The code of the language in use, when the parent keeps it." },
    { name: "defaultValue", type: "string", description: "The code to start with." },
    { name: "onValueChange", type: "(code: string) => void", description: "Called with the code that was chosen." },
    { name: "label", type: "string", defaultValue: '"Language"', description: "Shown above the control, and names it." },
    { name: "name", type: "string", description: "Sends the code with a form." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Stops the choice from changing." },
  ],
} as const satisfies ComponentDoc;
