import { axe } from "jest-axe";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "../accordion";
import { Alert, AlertDescription, AlertTitle } from "../alert";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";
import { Checkbox } from "../checkbox";
import { Combobox } from "../combobox";
import { Dialog, DialogBody, DialogHeader, DialogPopup, DialogTitle, DialogTrigger } from "../dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../dropdown-menu";
import { Description, Field, Label } from "../field";
import { Input } from "../input";
import { Popover, PopoverPopup, PopoverTrigger } from "../popover";
import { Radio, RadioGroup } from "../radio";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";
import { Switch } from "../switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table";
import { Tab, TabPanel, Tabs, TabsList } from "../tabs";
import { Textarea } from "../textarea";
import { ToastProvider, Toaster } from "../toast";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "../tooltip";
import { componentApi } from "../../api";
import "../../api-sync";

const rules = { "color-contrast": { enabled: false } };

async function expectAccessible(ui: ReactElement) {
  const { container } = render(ui);
  expect(await axe(container, { rules })).toHaveNoViolations();
}

describe("accessibility", () => {
  it("documents every component once, from source metadata", () => {
    expect(new Set(componentApi.map((component) => component.slug)).size).toBe(componentApi.length);
  });

  it("has no violations for buttons, fields, and choices", async () => {
    await expectAccessible(
      <form>
        <Button type="submit">Save</Button>
        <Field>
          <Label>Name</Label>
          <Input />
          <Description>Shown on your profile.</Description>
        </Field>
        <Field>
          <Label>Notes</Label>
          <Textarea />
        </Field>
        <Checkbox label="Subscribe" />
        <RadioGroup defaultValue="milk">
          <Radio value="milk" label="Milk tea" />
          <Radio value="black" label="Black tea" />
        </RadioGroup>
        <Switch label="Notifications" />
      </form>,
    );
  });

  it("has no violations for alerts and tables", async () => {
    await expectAccessible(
      <div>
        <Alert tone="destructive">
          <AlertTitle>Payment failed</AlertTitle>
          <AlertDescription>Try again.</AlertDescription>
        </Alert>
        <Table caption="Orders">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead align="end">Cups</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableHead scope="row">1042</TableHead>
              <TableCell align="end">2</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>,
    );
  });

  it("has no violations for select, combobox, tabs, and accordion", async () => {
    await expectAccessible(
      <div>
        <Field>
          <Label>Tea</Label>
          <Select defaultValue="jasmine">
            <SelectTrigger>
              <SelectValue placeholder="Pick" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jasmine">Jasmine</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <Label>Search teas</Label>
          <Combobox items={[{ value: "jasmine", label: "Jasmine" }]} placeholder="Search" />
        </Field>
        <Tabs defaultValue="one">
          <TabsList>
            <Tab value="one">One</Tab>
            <Tab value="two">Two</Tab>
          </TabsList>
          <TabPanel value="one">First</TabPanel>
          <TabPanel value="two">Second</TabPanel>
        </Tabs>
        <Accordion>
          <AccordionItem value="one">
            <AccordionTrigger>Question</AccordionTrigger>
            <AccordionPanel>Answer</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </div>,
    );
  });

  it("has no violations for an open dialog", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Notice</DialogTitle>
          </DialogHeader>
          <DialogBody>Details stay in view.</DialogBody>
        </DialogPopup>
      </Dialog>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(await axe(screen.getByRole("dialog"), { rules })).toHaveNoViolations();
    expect(container).toBeTruthy();
  });

  it("has no violations for menus, popovers, tooltips, cards, badges, and toasts", async () => {
    await expectAccessible(
      <TooltipProvider>
        <ToastProvider>
          <Card>
            <CardHeader>
              <CardTitle>Blend</CardTitle>
              <CardDescription>Milk tea</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge>New</Badge>
            </CardContent>
          </Card>
          <Popover>
            <PopoverTrigger>Details</PopoverTrigger>
            <PopoverPopup>More about the blend.</PopoverPopup>
          </Popover>
          <Tooltip>
            <TooltipTrigger aria-label="Help">?</TooltipTrigger>
            <TooltipPopup>Help text</TooltipPopup>
          </Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Toaster />
        </ToastProvider>
      </TooltipProvider>,
    );
  });
});
