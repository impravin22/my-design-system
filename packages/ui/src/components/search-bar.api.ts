import type { ComponentDoc } from "../lib/component-doc";

export const searchBarApi = {
  name: "SearchBar",
  slug: "search-bar",
  description: "A search form with one field and one button. Without onSearch it is a plain form that goes to its action, so it works before any script loads.",
  props: [
    { name: "label", type: "string", required: true, description: "Names the field for screen readers. It is not shown." },
    { name: "onSearch", type: "(query: string) => void", description: "Called with the trimmed text when the form is sent. The page then stays where it is, and action is not used." },
    { name: "onValueChange", type: "(value: string) => void", description: "Called on every key, for results that update as you type." },
    { name: "value", type: "string", description: "The text, when the parent keeps it." },
    { name: "defaultValue", type: "string", description: "The text to start with." },
    { name: "placeholder", type: "string", description: "Examples of what to type, not the label." },
    { name: "name", type: "string", defaultValue: '"q"', description: "Name the text is sent under." },
    { name: "inputProps", type: "InputProps", description: "Anything else for the field, such as autoFocus, maxLength or a ref." },
    { name: "buttonLabel", type: "string", defaultValue: '"Search"', description: "Words on the button." },
  ],
} as const satisfies ComponentDoc;
