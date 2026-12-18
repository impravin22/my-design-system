import type { ComponentDoc } from "../lib/component-doc";

export const paginationApi = {
  name: "Pagination",
  slug: "pagination",
  description: "A long list in steps. Give it hrefTemplate or getHref so the page number lives in the address, or onPageChange when there is no address to keep. Change its name with aria-label.",
  props: [
    { name: "page", type: "number", required: true, description: "The current page, counted from 1." },
    { name: "count", type: "number", required: true, description: "How many pages there are. With one or none, nothing is shown." },
    { name: "hrefTemplate", type: "string", description: 'Makes every page a link. "{page}" is replaced by the number, as in "/orders?page={page}". A server component can pass this.' },
    { name: "getHref", type: "(page: number) => string", description: "Makes every page a link, from a function. It wins over hrefTemplate." },
    { name: "onPageChange", type: "(page: number) => void", description: "Called with the page that was chosen. A link opened in a new tab does not call it." },
    { name: "siblings", type: "number", defaultValue: "1", description: "Pages shown on each side of the current one." },
    { name: "linkRender", type: "ReactElement", description: "Swaps each link for another element, such as a router link." },
    { name: "previousLabel", type: "string", defaultValue: '"Previous page"', description: "Name of the back button." },
    { name: "nextLabel", type: "string", defaultValue: '"Next page"', description: "Name of the forward button." },
    { name: "pageLabel", type: "(page: number) => string", defaultValue: '"Page" and the number', description: "Name of each page for screen readers." },
  ],
} as const satisfies ComponentDoc;
