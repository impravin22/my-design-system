import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Alert, AlertTitle } from "../alert";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Description, Error, Field, Label } from "../field";
import { Input } from "../input";
import { Textarea } from "../textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";
import { Dialog, DialogBody, DialogHeader, DialogPopup, DialogTitle, DialogTrigger } from "../dialog";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableRow } from "../table";
import { Tabs, TabsList, Tab, TabPanel } from "../tabs";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "../accordion";

afterEach(() => {
  cleanup();
});

describe("Button", () => {
  it("takes its radius from the theme and lets className replace it", () => {
    render(
      <>
        <Button>Themed</Button>
        <Button className="rounded-none">Square</Button>
      </>,
    );
    const themed = screen.getByRole("button", { name: "Themed" });
    const square = screen.getByRole("button", { name: "Square" });
    expect(themed.className).toContain("rounded-[var(--ds-button-radius,0.625rem)]");
    expect(square.className).toContain("rounded-none");
    expect(square.className).not.toContain("--ds-button-radius");
  });

  it("defaults to type=button and does not submit a parent form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button>Save</Button>
      </form>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    await user.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits when type=submit is explicit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit">Send</Button>
      </form>,
    );
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("sets aria-busy and blocks interaction while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("keeps loading effective when the button is composed onto a non-button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button nativeButton={false} render={<div />} loading onClick={onClick}>
        Continue
      </Button>,
    );
    const control = screen.getByRole("button", { name: "Continue" });
    expect(control).toHaveAttribute("aria-busy", "true");
    expect(control).toHaveAttribute("aria-disabled", "true");
    expect(control.tagName).not.toBe("BUTTON");
    await user.click(control);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Alert", () => {
  it("interrupts only for a destructive message", () => {
    render(
      <>
        <Alert tone="destructive"><AlertTitle>Payment failed</AlertTitle></Alert>
        <Alert><AlertTitle>New Town opens soon</AlertTitle></Alert>
      </>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Payment failed");
    expect(screen.getByRole("status")).toHaveTextContent("New Town opens soon");
  });
});

describe("focus ring", () => {
  // Tailwind v4 outline-none sets the outline style that outline-2 reads, so the two cancel out.
  const folder = path.resolve(import.meta.dirname, "..");
  const files = readdirSync(folder).filter((file) => file.endsWith(".tsx"));

  it.each(files)("%s never hides the ring it draws", (file) => {
    const source = readFileSync(path.join(folder, file), "utf8");
    const clashes = (source.match(/"[^"\n]*"/g) ?? []).filter(
      (classes) => /(^|[\s"])outline-none/.test(classes) && /focus-(visible|within):outline-2/.test(classes),
    );
    expect(clashes).toEqual([]);
  });
});

describe("Table", () => {
  it("sends className to the frame, tableClassName to the table, and shows the caption on request", () => {
    render(
      <Table caption="Stock" showCaption className="max-h-40" tableClassName="table-fixed">
        <TableBody><TableRow><TableCell>Pearls</TableCell></TableRow></TableBody>
      </Table>,
    );
    expect(screen.getByRole("region", { name: "Stock" })).toHaveClass("max-h-40");
    expect(screen.getByRole("table", { name: "Stock" })).toHaveClass("table-fixed");
    expect(screen.getByText("Stock")).not.toHaveClass("sr-only");
  });

  it("names its scrolling frame after the caption and lets the keyboard reach it", async () => {
    render(
      <Table caption="Orders">
        <TableBody><TableRow><TableHead scope="row">1042</TableHead><TableCell align="end">2</TableCell></TableRow></TableBody>
      </Table>,
    );
    await userEvent.tab();
    expect(screen.getByRole("region", { name: "Orders" })).toHaveFocus();
    expect(screen.getByRole("table", { name: "Orders" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "1042" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "2" })).toHaveClass("text-right", "tabular-nums");
  });
});

describe("Checkbox", () => {
  const paths = (name: string): (string | null)[] =>
    [...screen.getByRole("checkbox", { name }).querySelectorAll("path")].map((path) => path.getAttribute("d"));

  it("draws a dash, not a tick, when only part of a group is chosen", () => {
    render(
      <>
        <Checkbox label="All toppings" indeterminate />
        <Checkbox label="Pearls" defaultChecked />
      </>,
    );
    expect(screen.getByRole("checkbox", { name: "All toppings" })).toHaveAttribute("aria-checked", "mixed");
    expect(paths("All toppings")).toEqual(["M3.5 8h9"]);
    expect(paths("Pearls")).toEqual(["M3.5 8.5 6.5 11.5 12.5 4.5"]);
  });
});

describe("Field", () => {
  it("omits aria-describedby when no description or error is rendered", () => {
    render(
      <Field>
        <Label>Email</Label>
        <Input />
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Email" })).not.toHaveAttribute("aria-describedby");
  });

  it("points aria-describedby only at a rendered description", () => {
    render(
      <Field>
        <Label>Email</Label>
        <Input />
        <Description>Used for sign-in.</Description>
        <Error match={false}>Ignored</Error>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    const ids = describedBy?.split(/\s+/) ?? [];
    expect(ids).toHaveLength(1);
    const described = document.getElementById(ids[0] ?? "");
    expect(described).toHaveTextContent("Used for sign-in.");
    expect(screen.queryByText("Ignored")).not.toBeInTheDocument();
  });

  it("includes description and error ids only when both are rendered", () => {
    render(
      <Field>
        <>
          <Label>Note</Label>
          <Textarea />
          <Description>Markdown is fine.</Description>
          <Error>Required</Error>
        </>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Note" });
    const ids = input.getAttribute("aria-describedby")?.split(/\s+/) ?? [];
    expect(ids).toHaveLength(2);
    for (const id of ids) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("does not reference an empty error", () => {
    render(
      <Field>
        <Label>Name</Label>
        <Input />
        <Error>{""}</Error>
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Name" })).not.toHaveAttribute("aria-describedby");
  });
});

describe("Select", () => {
  it("sets aria-busy and disables the trigger while loading", async () => {
    const user = userEvent.setup();
    render(
      <Select loading>
        <SelectTrigger>
          <SelectValue placeholder="Pick a tea" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="jasmine">Jasmine</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveAttribute("aria-busy", "true");
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("option", { name: "Jasmine" })).not.toBeInTheDocument();
  });
});

function expectScrollableDialog(popup: HTMLElement, bodySlot: string) {
  expect(popup.style.maxHeight).toContain("85dvh");
  expect(popup.style.overflow).toBe("hidden");
  const body = popup.querySelector(`[data-slot='${bodySlot}']`);
  expect(body).not.toBeNull();
  expect((body as HTMLElement).style.overflowY).toBe("auto");
  expect((body as HTMLElement).style.minHeight).toBe("0");
}

describe("Dialog", () => {
  it("caps height and scrolls the body", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger>Open dialog</DialogTrigger>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Tall dialog</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <p>First paragraph.</p>
            <p>Second paragraph that would otherwise push the footer off screen.</p>
          </DialogBody>
        </DialogPopup>
      </Dialog>,
    );
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    expectScrollableDialog(screen.getByRole("dialog"), "dialog-body");
  });
});

describe("AlertDialog", () => {
  it("caps height and scrolls the body", async () => {
    const user = userEvent.setup();
    render(
      <AlertDialog>
        <AlertDialogTrigger>Discard</AlertDialogTrigger>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Discard draft?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <p>This confirmation stays inside the viewport.</p>
          </AlertDialogBody>
        </AlertDialogPopup>
      </AlertDialog>,
    );
    await user.click(screen.getByRole("button", { name: "Discard" }));
    expectScrollableDialog(screen.getByRole("alertdialog"), "alert-dialog-body");
  });
});

describe("Tabs", () => {
  it("scrolls the tab list horizontally instead of letting tabs overflow", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="one">
        <TabsList>
          <Tab value="one">Overview</Tab>
          <Tab value="two">Ingredients</Tab>
          <Tab value="three">Method</Tab>
        </TabsList>
        <TabPanel value="one">Overview panel</TabPanel>
        <TabPanel value="two">Ingredients panel</TabPanel>
        <TabPanel value="three">Method panel</TabPanel>
      </Tabs>,
    );
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("data-overflow", "scroll");
    expect(list.className).toContain("overflow-x-auto");
    for (const tab of screen.getAllByRole("tab")) {
      expect(tab.className).toContain("shrink-0");
      expect(tab.className).toContain("whitespace-nowrap");
    }
    await user.click(screen.getByRole("tab", { name: "Method" }));
    expect(screen.getByRole("tab", { name: "Method" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Method panel")).toBeVisible();
  });
});

function ExampleAccordion({ multiple = false }: { multiple?: boolean }) {
  return (
    <Accordion multiple={multiple}>
      <AccordionItem value="one">
        <AccordionTrigger>First</AccordionTrigger>
        <AccordionPanel>First panel</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionPanel>Second panel</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="three" disabled>
        <AccordionTrigger>Third</AccordionTrigger>
        <AccordionPanel>Third panel</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="four">
        <AccordionTrigger>Fourth</AccordionTrigger>
        <AccordionPanel>Fourth panel</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

describe("Accordion", () => {
  it("opens a single panel at a time", async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion />);
    const first = screen.getByRole("button", { name: "First" });
    const second = screen.getByRole("button", { name: "Second" });
    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps multiple panels open when multiple is set", async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion multiple />);
    const first = screen.getByRole("button", { name: "First" });
    const second = screen.getByRole("button", { name: "Second" });
    await user.click(first);
    await user.click(second);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("does not open a disabled item", async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion />);
    const third = screen.getByRole("button", { name: "Third" });
    expect(third).toBeDisabled();
    await user.click(third);
    expect(third).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Third panel")).not.toBeInTheDocument();
  });

  it("moves focus with ArrowDown, ArrowUp, Home, and End, skipping disabled headers", async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion />);
    const first = screen.getByRole("button", { name: "First" });
    const second = screen.getByRole("button", { name: "Second" });
    const fourth = screen.getByRole("button", { name: "Fourth" });
    first.focus();
    await user.keyboard("{ArrowDown}");
    expect(second).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(fourth).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(second).toHaveFocus();
    await user.keyboard("{End}");
    expect(fourth).toHaveFocus();
    await user.keyboard("{Home}");
    expect(first).toHaveFocus();
  });

  it("exposes expanded state through aria-expanded and aria-controls", async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion />);
    const first = screen.getByRole("button", { name: "First" });
    expect(first).toHaveAttribute("aria-expanded", "false");
    const controls = first.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(controls ?? "")).toBeInTheDocument();
  });
});

describe("controlled field error", () => {
  it("drops the error id when the message is removed", () => {
    function Harness({ message }: { message?: string }) {
      return (
        <Field>
          <Label>City</Label>
          <Input />
          <Error>{message}</Error>
        </Field>
      );
    }
    const view = render(<Harness message="Pick a city" />);
    const input = screen.getByRole("textbox", { name: "City" });
    expect(document.getElementById(input.getAttribute("aria-describedby") ?? "")).toHaveTextContent("Pick a city");
    view.rerender(<Harness />);
    expect(input).not.toHaveAttribute("aria-describedby");
  });
});
