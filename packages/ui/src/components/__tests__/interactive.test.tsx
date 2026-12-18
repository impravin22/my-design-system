import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Calendar, DatePicker } from "../date-picker";
import { Description, Field, Label } from "../field";
import { Pagination, pageRange } from "../pagination";
import { Segment, SegmentedControl } from "../segmented-control";
import { SideNavigation, SideNavigationItem } from "../side-navigation";
import { Slider } from "../slider";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("pageRange", () => {
  it.each([
    [1, 12, [1, 2, 3, "gap", 12]],
    [3, 12, [1, 2, 3, 4, "gap", 12]],
    [4, 12, [1, 2, 3, 4, 5, "gap", 12]],
    [6, 12, [1, "gap", 5, 6, 7, "gap", 12]],
    [9, 12, [1, "gap", 8, 9, 10, 11, 12]],
    [12, 12, [1, "gap", 10, 11, 12]],
    [2, 5, [1, 2, 3, 4, 5]],
    [1, 1, [1]],
  ])("page %i of %i", (page, count, expected) => {
    expect(pageRange(page, count)).toEqual(expected);
  });

  it("keeps a page that is out of range inside it", () => {
    expect(pageRange(99, 12)).toEqual([1, "gap", 10, 11, 12]);
    expect(pageRange(-4, 12)).toEqual([1, 2, 3, "gap", 12]);
  });

  it("returns nothing for a count that is not a number of pages", () => {
    expect(pageRange(1, 0)).toEqual([]);
    expect(pageRange(1, Number.NaN)).toEqual([]);
    expect(pageRange(Number.NaN, 12)).toEqual([]);
    expect(pageRange(1, Number.POSITIVE_INFINITY)).toEqual([]);
  });

  it("widens with more siblings", () => {
    expect(pageRange(6, 12, 2)).toEqual([1, "gap", 4, 5, 6, 7, 8, "gap", 12]);
  });
});

describe("Pagination", () => {
  it("is a named bar of links that marks the current page", () => {
    render(<Pagination page={1} count={12} getHref={(page) => `?page=${page}`} />);
    const bar = screen.getByRole("navigation", { name: "Pagination" });
    expect(within(bar).getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    expect(within(bar).getByRole("link", { name: "Page 12" })).toHaveAttribute("href", "?page=12");
    expect(within(bar).getByRole("link", { name: "Page 2" })).not.toHaveAttribute("aria-current");
    expect(within(bar).getByRole("link", { name: "Next page" })).toHaveAttribute("href", "?page=2");
    expect(within(bar).getByRole("button", { name: "Previous page" })).toHaveAttribute("aria-disabled", "true");
  });

  it("builds addresses from a template a server component can pass", () => {
    render(<Pagination page={2} count={3} hrefTemplate="/orders?page={page}&from={page}" />);
    expect(screen.getByRole("link", { name: "Page 3" })).toHaveAttribute("href", "/orders?page=3&from=3");
    expect(screen.getByRole("link", { name: "Previous page" })).toHaveAttribute("href", "/orders?page=1&from=1");
  });

  it("leaves this page alone when a link is opened in a new tab", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <Pagination
        page={2}
        count={3}
        getHref={(page) => `?page=${page}`}
        onPageChange={onPageChange}
        linkRender={<a onClick={(event) => event.preventDefault()} />}
      />,
    );
    await user.keyboard("{Meta>}");
    await user.click(screen.getByRole("link", { name: "Page 3" }));
    await user.keyboard("{/Meta}");
    expect(onPageChange).not.toHaveBeenCalled();
    await user.click(screen.getByRole("link", { name: "Page 3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("keeps keyboard focus when it reaches an end", async () => {
    const user = userEvent.setup();
    function Orders() {
      const [page, setPage] = useState(2);
      return <Pagination page={page} count={3} onPageChange={setPage} />;
    }
    render(<Orders />);
    const previous = screen.getByRole("button", { name: "Previous page" });
    previous.focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    expect(previous).toHaveAttribute("aria-disabled", "true");
    expect(previous).toHaveFocus();
  });

  it("moves focus to the current page when the link that was used is replaced", async () => {
    const user = userEvent.setup();
    function Orders() {
      const [page, setPage] = useState(2);
      return (
        <Pagination
          page={page}
          count={3}
          getHref={(shown) => `?page=${shown}`}
          onPageChange={setPage}
          linkRender={<a onClick={(event) => event.preventDefault()} />}
        />
      );
    }
    render(<Orders />);
    screen.getByRole("link", { name: "Previous page" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("link", { name: "Page 1" })).toHaveFocus();
  });

  it("uses buttons and reports the page when there is no address to keep", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={6} count={12} onPageChange={onPageChange} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Page 7" }));
    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPageChange.mock.calls).toEqual([[7], [7], [5]]);
    expect(screen.getByRole("button", { name: "Page 6" })).toHaveAttribute("aria-current", "page");
  });

  it("stops at the last page", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={12} count={12} onPageChange={onPageChange} />);
    const next = screen.getByRole("button", { name: "Next page" });
    expect(next).toHaveAttribute("aria-disabled", "true");
    await user.click(next);
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("shows nothing when there is one page or none", () => {
    const { container } = render(
      <>
        <Pagination page={1} count={1} />
        <Pagination page={1} count={0} />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("takes other words and a router link", () => {
    render(
      <Pagination
        aria-label="Pages of orders"
        page={2}
        count={3}
        getHref={(page) => `/orders/${page}`}
        linkRender={<a data-router="yes" />}
        previousLabel="Back"
        nextLabel="On"
        pageLabel={(page) => `Sheet ${page}`}
      />,
    );
    const bar = screen.getByRole("navigation", { name: "Pages of orders" });
    expect(within(bar).getByRole("link", { name: "Back" })).toHaveAttribute("href", "/orders/1");
    expect(within(bar).getByRole("link", { name: "On" })).toHaveAttribute("data-router", "yes");
    expect(within(bar).getByRole("link", { name: "Sheet 2" })).toHaveAttribute("aria-current", "page");
  });
});

describe("Slider", () => {
  it("is named by its label and shows its value", () => {
    render(<Slider label="Sweetness" defaultValue={50} />);
    expect(screen.getByRole("slider", { name: "Sweetness" })).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText("50")).toBeInTheDocument();
  });

  it("steps with the arrow keys and reports the value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Slider label="Sweetness" defaultValue={50} step={25} onValueChange={onValueChange} />);
    const slider = screen.getByRole("slider", { name: "Sweetness" });
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(75, expect.anything());
    expect(slider).toHaveAttribute("aria-valuenow", "75");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(slider).toHaveAttribute("aria-valuenow", "25");
  });

  it("writes the amount the same way wherever it runs, unless told otherwise", () => {
    render(
      <>
        <Slider label="Grams" defaultValue={1500} max={2000} />
        <Slider label="Gramm" defaultValue={1500} max={2000} locale="de-DE" />
      </>,
    );
    expect(screen.getByText("1,500")).toBeInTheDocument();
    expect(screen.getByText("1.500")).toBeInTheDocument();
  });

  it("cannot be moved when disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Slider label="Sweetness" defaultValue={50} disabled onValueChange={onValueChange} />);
    const slider = screen.getByRole("slider", { name: "Sweetness" });
    expect(slider).toBeDisabled();
    await user.type(slider, "{ArrowRight}");
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe("SegmentedControl", () => {
  const strip = (onValueChange = vi.fn()) => (
    <SegmentedControl label="Period" defaultValue="today" onValueChange={onValueChange}>
      <Segment value="today">Today</Segment>
      <Segment value="week">This week</Segment>
      <Segment value="month">This month</Segment>
    </SegmentedControl>
  );

  it("is a named group of radios with one chosen", () => {
    render(strip());
    const group = screen.getByRole("radiogroup", { name: "Period" });
    expect(within(group).getAllByRole("radio")).toHaveLength(3);
    expect(within(group).getByRole("radio", { name: "Today" })).toBeChecked();
    expect(within(group).getByRole("radio", { name: "This week" })).not.toBeChecked();
  });

  it("changes with a click and with the arrow keys", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(strip(onValueChange));
    await user.click(screen.getByRole("radio", { name: "This month" }));
    expect(onValueChange).toHaveBeenLastCalledWith("month");
    expect(screen.getByRole("radio", { name: "This month" })).toBeChecked();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "This week" })).toBeChecked();
  });
});

describe("SegmentedControl in a form", () => {
  it("hands its handler a string, and takes its help text from a field", async () => {
    const user = userEvent.setup();
    const chosen: string[] = [];
    render(
      <Field>
        <SegmentedControl label="Period" defaultValue="today" onValueChange={(value) => chosen.push(value.toUpperCase())}>
          <Segment value="today">Today</Segment>
          <Segment value="week">This week</Segment>
        </SegmentedControl>
        <Description>Sales are counted from midnight.</Description>
      </Field>,
    );
    expect(screen.getByRole("radiogroup", { name: "Period" })).toHaveAccessibleDescription("Sales are counted from midnight.");
    await user.click(screen.getByRole("radio", { name: "This week" }));
    expect(chosen).toEqual(["WEEK"]);
  });
});

describe("SideNavigation", () => {
  it("is a named list of links that marks where you are", () => {
    render(
      <SideNavigation label="Main">
        <SideNavigationItem href="/" icon={<svg data-testid="icon" />}>
          Home
        </SideNavigationItem>
        <SideNavigationItem href="/orders" current>
          Orders
        </SideNavigationItem>
      </SideNavigation>,
    );
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getAllByRole("listitem")).toHaveLength(2);
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    expect(within(nav).getByRole("link", { name: "Orders" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute("aria-hidden", "true");
  });

  it("can render a router link and keeps its look", () => {
    render(
      <SideNavigation label="Main">
        <SideNavigationItem render={<a href="/orders" data-router="yes" />} current>
          Orders
        </SideNavigationItem>
      </SideNavigation>,
    );
    const link = screen.getByRole("link", { name: "Orders" });
    expect(link).toHaveAttribute("data-router", "yes");
    expect(link).toHaveAttribute("aria-current", "page");
    expect(link).toHaveClass("rounded-md");
  });
});

/** A day in the open calendar. The word boundary keeps "5 January" from also matching "15 January". */
const day = (words: string) => within(screen.getByRole("grid")).getByRole("button", { name: new RegExp(`\\b${words}$`) });

describe("Calendar", () => {
  it("shows the month of its value as a named grid, with the day chosen", () => {
    render(<Calendar defaultValue="2026-12-21" />);
    const grid = screen.getByRole("grid", { name: "December 2026" });
    expect(within(grid).getAllByRole("columnheader")).toHaveLength(7);
    expect(within(grid).getAllByRole("columnheader")[0]).toHaveTextContent("Monday");
    expect(day("21 December 2026")).toHaveAttribute("tabindex", "0");
    expect(day("20 December 2026")).toHaveAttribute("tabindex", "-1");
    expect(day("21 December 2026").closest("td")).toHaveAttribute("aria-selected", "true");
    expect(within(grid).getAllByRole("button")).toHaveLength(31);
  });

  it("reports a chosen day as year, month and day", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Calendar defaultValue="2026-12-21" onValueChange={onValueChange} />);
    await user.click(day("24 December 2026"));
    expect(onValueChange).toHaveBeenCalledWith("2026-12-24");
    expect(day("24 December 2026").closest("td")).toHaveAttribute("aria-selected", "true");
  });

  it("moves by day, week and month with the keyboard, and focus follows", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue="2026-12-21" />);
    day("21 December 2026").focus();
    await user.keyboard("{ArrowRight}");
    expect(day("22 December 2026")).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(day("29 December 2026")).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("grid", { name: "January 2027" })).toBeInTheDocument();
    expect(day("5 January 2027")).toHaveFocus();
    await user.keyboard("{Home}");
    expect(day("4 January 2027")).toHaveFocus();
    await user.keyboard("{End}");
    expect(day("10 January 2027")).toHaveFocus();
    await user.keyboard("{PageUp}");
    expect(day("10 December 2026")).toHaveFocus();
    await user.keyboard("{Shift>}{PageDown}{/Shift}");
    expect(day("10 December 2027")).toHaveFocus();
  });

  it("chooses the focused day with Enter", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Calendar defaultValue="2026-12-21" onValueChange={onValueChange} />);
    day("21 December 2026").focus();
    await user.keyboard("{ArrowLeft}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("2026-12-20");
  });

  it("changes month with its buttons", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue="2026-12-21" />);
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByRole("grid", { name: "January 2027" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    expect(screen.getByRole("grid", { name: "November 2026" })).toBeInTheDocument();
  });

  it("keeps to its limits", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Calendar defaultValue="2026-12-21" min="2026-12-19" max="2026-12-23" onValueChange={onValueChange} />);
    expect(day("18 December 2026")).toBeDisabled();
    expect(day("24 December 2026")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Previous month" })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("button", { name: "Next month" })).toHaveAttribute("aria-disabled", "true");
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
    await user.click(day("24 December 2026"));
    expect(onValueChange).not.toHaveBeenCalled();
    day("21 December 2026").focus();
    await user.keyboard("{PageDown}");
    expect(day("23 December 2026")).toHaveFocus();
  });

  it("leaves focus on a month button after a key that went nowhere", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue="2026-12-21" />);
    day("21 December 2026").focus();
    await user.keyboard("{Home}");
    expect(day("21 December 2026")).toHaveFocus();
    const next = screen.getByRole("button", { name: "Next month" });
    await user.click(next);
    expect(screen.getByRole("grid", { name: "January 2027" })).toBeInTheDocument();
    expect(next).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("grid", { name: "February 2027" })).toBeInTheDocument();
    expect(next).toHaveFocus();
  });

  it("leaves the browser its own keys", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue="2026-12-21" />);
    day("21 December 2026").focus();
    await user.keyboard("{Alt>}{ArrowLeft}{/Alt}{Control>}{PageDown}{/Control}");
    expect(day("21 December 2026")).toHaveFocus();
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
  });

  it("says which day is chosen on the day itself", () => {
    render(<Calendar defaultValue="2026-12-21" />);
    expect(day("21 December 2026")).toHaveAttribute("aria-pressed", "true");
    expect(day("22 December 2026")).not.toHaveAttribute("aria-pressed");
  });

  it("stays on the last day it can write", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue="9999-12-31" />);
    day("31 December 9999").focus();
    await user.keyboard("{ArrowRight}{PageDown}");
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByRole("grid", { name: "December 9999" })).toBeInTheDocument();
  });

  it("ignores a last day that comes before the first", () => {
    render(<Calendar defaultValue="2026-12-21" min="2026-12-20" max="2026-12-01" />);
    expect(day("19 December 2026")).toBeDisabled();
    expect(day("25 December 2026")).toBeEnabled();
  });

  it("falls back to its own language for one the runtime does not know", () => {
    render(<Calendar defaultValue="2026-12-21" locale="en_GB" />);
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
  });

  it("marks today, and opens on today when it has no value", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 17, 9, 30));
    render(<Calendar />);
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
    expect(day("17 December 2026")).toHaveAttribute("aria-current", "date");
    expect(day("17 December 2026")).toHaveAttribute("tabindex", "0");
    expect(day("18 December 2026")).not.toHaveAttribute("aria-current");
  });

  it("ignores a value that is not a day", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 17, 9, 30));
    render(<Calendar value="2026-02-31" />);
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
    expect(document.querySelector('[aria-selected="true"]')).toBeNull();
  });

  it("starts the week where it is told to, in the language it is given", () => {
    render(<Calendar defaultValue="2026-12-21" weekStartsOn={0} locale="fr-FR" />);
    expect(screen.getAllByRole("columnheader")[0]).toHaveTextContent("dimanche");
    expect(screen.getByRole("grid", { name: "décembre 2026" })).toBeInTheDocument();
  });
});

describe("DatePicker", () => {
  it("shows a placeholder, then the chosen day in words", () => {
    render(
      <>
        <DatePicker />
        <DatePicker value="2026-12-21" />
      </>,
    );
    expect(screen.getByRole("button", { name: "Pick a date" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "21 December 2026" })).toBeInTheDocument();
    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
  });

  it("opens a calendar on the chosen day, takes a new one, closes and gives focus back", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DatePicker defaultValue="2026-12-21" onValueChange={onValueChange} name="pickup" />);
    const trigger = screen.getByRole("button", { name: "21 December 2026" });
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Pick a date" });
    expect(within(dialog).getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
    expect(day("21 December 2026")).toHaveFocus();
    await user.keyboard("{ArrowRight}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("2026-12-22");
    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "22 December 2026" })).toHaveFocus();
    expect(document.querySelector('input[name="pickup"]')).toHaveValue("2026-12-22");
  });

  it("closes with Escape and keeps the day it had", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DatePicker defaultValue="2026-12-21" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "21 December 2026" }));
    await screen.findByRole("dialog");
    await user.keyboard("{ArrowRight}{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "21 December 2026" })).toBeInTheDocument();
  });

  it("takes its name from a field label and still reads out the day", () => {
    render(
      <Field>
        <Label>Pickup day</Label>
        <DatePicker value="2026-12-21" />
        <Description>We open at noon.</Description>
      </Field>,
    );
    const trigger = screen.getByRole("button", { name: "Pickup day" });
    expect(trigger).toHaveAccessibleDescription("21 December 2026 We open at noon.");
  });

  it("reads out the day when something else names the field", () => {
    render(
      <>
        <DatePicker aria-label="Start date" defaultValue="2026-12-21" />
        <label htmlFor="end">End date</label>
        <DatePicker id="end" defaultValue="2026-12-24" />
      </>,
    );
    expect(screen.getByRole("button", { name: "Start date" })).toHaveAccessibleDescription("21 December 2026");
    expect(screen.getByRole("button", { name: "End date" })).toHaveAccessibleDescription("24 December 2026");
  });

  it("is cleared by a parent that sets its value back to nothing", async () => {
    const user = userEvent.setup();
    function Pickup() {
      const [value, setValue] = useState<string | undefined>(undefined);
      return (
        <>
          <DatePicker value={value} onValueChange={setValue} defaultValue="2026-12-21" name="pickup" />
          <button type="button" onClick={() => setValue(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Pickup />);
    await user.click(screen.getByRole("button", { name: "21 December 2026" }));
    await screen.findByRole("dialog");
    await user.keyboard("{ArrowRight}{Enter}");
    expect(screen.getByRole("button", { name: "22 December 2026" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("button", { name: "Pick a date" })).toBeInTheDocument();
    expect(document.querySelector('input[name="pickup"]')).toHaveValue("");
  });

  it("shows no day for null, and keeps a disabled day out of the form", () => {
    render(
      <form data-testid="form">
        <DatePicker value={null} defaultValue="2026-12-21" />
        <DatePicker name="due" defaultValue="2026-12-24" disabled />
      </form>,
    );
    expect(screen.getByRole("button", { name: "Pick a date" })).toBeInTheDocument();
    expect(document.querySelector('input[name="due"]')).toBeDisabled();
    expect(new FormData(screen.getByTestId<HTMLFormElement>("form")).get("due")).toBeNull();
  });

  it("names its month buttons in the language it is given", async () => {
    const user = userEvent.setup();
    render(<DatePicker defaultValue="2026-12-21" locale="fr-FR" previousLabel="Mois précédent" nextLabel="Mois suivant" />);
    await user.click(screen.getByRole("button", { name: "21 décembre 2026" }));
    await screen.findByRole("dialog");
    expect(screen.getByRole("button", { name: "Mois précédent" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mois suivant" })).toBeInTheDocument();
  });

  it("does not open when disabled, and ignores a value that is not a day", async () => {
    const user = userEvent.setup();
    render(<DatePicker value="soon" disabled />);
    const trigger = screen.getByRole("button", { name: "Pick a date" });
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("interactive components", () => {
  it("have no accessibility violations together", async () => {
    const { container } = render(
      <main>
        <SideNavigation label="Main">
          <SideNavigationItem href="/">Home</SideNavigationItem>
          <SideNavigationItem href="/orders" current>
            Orders
          </SideNavigationItem>
        </SideNavigation>
        <SegmentedControl label="Period" defaultValue="today">
          <Segment value="today">Today</Segment>
          <Segment value="week">This week</Segment>
        </SegmentedControl>
        <Slider label="Sweetness" defaultValue={50} />
        <Field>
          <Label>Pickup day</Label>
          <DatePicker defaultValue="2026-12-21" />
        </Field>
        <Calendar defaultValue="2026-12-21" min="2026-12-10" />
        <Pagination page={6} count={12} getHref={(page) => `?page=${page}`} />
      </main>,
    );
    expect(await axe(container, { rules: { "color-contrast": { enabled: false } } })).toHaveNoViolations();
  });
});
