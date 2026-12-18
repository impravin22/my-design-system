import type { ComponentDoc } from "../lib/component-doc";

export const datePickerApi = {
  name: "DatePicker",
  slug: "date-picker",
  description: "A day near today, chosen from a calendar. For a birthday, three plain fields are faster. A day is a string such as \"2026-12-21\", with no time and no time zone. Calendar is exported too, for use on its own.",
  props: [
    { name: "value", type: "string | null", description: 'The chosen day, when the parent keeps it. null, "" or anything that is not a real day means none.' },
    { name: "defaultValue", type: "string", description: "The day to start with, when the component keeps its own state." },
    { name: "onValueChange", type: "(value: string) => void", description: "Called with the day that was chosen." },
    { name: "min", type: "string", description: "The first day that can be chosen." },
    { name: "max", type: "string", description: "The last day that can be chosen." },
    { name: "locale", type: "string", defaultValue: '"en-GB"', description: "Language and order of the date. It is fixed, so the server and the browser write the same words." },
    { name: "weekStartsOn", type: "0 | 1 | 2 | 3 | 4 | 5 | 6", defaultValue: "1", description: "The first day of the week. 0 is Sunday and 1 is Monday." },
    { name: "placeholder", type: "string", defaultValue: '"Pick a date"', description: "Shown when no day is chosen. It also names the calendar for screen readers." },
    { name: "name", type: "string", description: "Sends the day with a form." },
    { name: "previousLabel", type: "string", defaultValue: '"Previous month"', description: "Name of the button that goes back a month." },
    { name: "nextLabel", type: "string", defaultValue: '"Next month"', description: "Name of the button that goes on a month." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Stops the calendar from opening, and keeps the day out of a form." },
  ],
} as const satisfies ComponentDoc;
