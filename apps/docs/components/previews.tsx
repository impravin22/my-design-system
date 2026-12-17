"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  Description,
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Error,
  Field,
  Input,
  Label,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetBody,
  SheetClose,
  SheetDescription,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  Textarea,
  ToastProvider,
  Toaster,
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
  useToast,
} from "@impravin22/ui";
import type { ComponentSlug } from "@impravin22/ui/api";
import type { JSX } from "react";

const triggerClass =
  "inline-flex h-10 items-center rounded-[var(--ds-button-radius,0.625rem)] bg-primary px-4 text-sm font-medium text-primary-foreground";
const quietClass =
  "inline-flex h-10 items-center rounded-[var(--ds-button-radius,0.625rem)] border border-border bg-background px-4 text-sm font-medium text-foreground";

const longCopy = [
  "The dialog height is capped with the dialog max-height token, which resolves to the smaller of 85dvh and 40rem.",
  "The header and footer stay in view. Only this body scrolls, so a long confirmation never pushes actions off the screen.",
  "Switch to High contrast and the border grows to the semantic border width without a component change.",
  "Blend N Bubbles brings its own colors, typeface, and corner radii while this layout stays the same.",
  "Keyboard users can tab from the trigger into the dialog, then to the close action, and dismiss with Escape.",
  "The overlay uses the theme overlay token, so dark and high-contrast dim the page differently.",
];

function ButtonPreview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button loading>Saving</Button>
    </div>
  );
}

function InputPreview() {
  return (
    <Field>
      <Label>Display name</Label>
      <Input placeholder="Pearl" autoComplete="name" />
      <Description>Shown on the order ticket.</Description>
    </Field>
  );
}

function TextareaPreview() {
  return (
    <Field>
      <Label>Tasting notes</Label>
      <Textarea rows={4} placeholder="Brown sugar, roasted tea, cold foam" />
    </Field>
  );
}

function FieldPreview() {
  return (
    <Field>
      <Label>Email</Label>
      <Input type="email" defaultValue="tea@" autoComplete="email" />
      <Description>Receipts go here.</Description>
      <Error>Enter a complete email address.</Error>
    </Field>
  );
}

function CheckboxPreview() {
  return <Checkbox label="Extra pearls" defaultChecked />;
}

function RadioPreview() {
  return (
    <RadioGroup defaultValue="amber" aria-label="Sweetness">
      <Radio value="amber" label="Amber" />
      <Radio value="classic" label="Classic" />
      <Radio value="honey" label="Honey" />
    </RadioGroup>
  );
}

function SwitchPreview() {
  return <Switch label="Ice blended" defaultChecked />;
}

function SelectPreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field>
        <Label>Tea</Label>
        <Select
          defaultValue="milk"
          items={[
            { value: "milk", label: "Milk tea" },
            { value: "jasmine", label: "Jasmine" },
            { value: "oolong", label: "Oolong" },
          ]}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="milk">Milk tea</SelectItem>
            <SelectItem value="jasmine">Jasmine</SelectItem>
            <SelectItem value="oolong">Oolong</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <Label>Seasonal</Label>
        <Select loading>
          <SelectTrigger>
            <SelectValue placeholder="Loading menu" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="peach">Peach</SelectItem>
          </SelectContent>
        </Select>
        <Description>The trigger stays disabled while loading.</Description>
      </Field>
    </div>
  );
}

function ComboboxPreview() {
  return (
    <Field>
      <Label>Topping</Label>
      <Combobox
        placeholder="Search toppings"
        items={[
          { value: "pearl", label: "Tapioca pearls" },
          { value: "jelly", label: "Grass jelly" },
          { value: "pudding", label: "Egg pudding" },
        ]}
      />
    </Field>
  );
}

function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger className={triggerClass}>Open dialog</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Order details</DialogTitle>
          <DialogDescription>A tall dialog keeps its actions on screen.</DialogDescription>
        </DialogHeader>
        <DialogBody className="grid gap-3">
          {longCopy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose className={quietClass}>Close</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}

function AlertDialogPreview() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className={triggerClass}>Discard draft</AlertDialogTrigger>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard this order?</AlertDialogTitle>
          <AlertDialogDescription>This confirmation stays inside the viewport.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody className="grid gap-3">
          {longCopy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose className={quietClass}>Keep editing</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}

function SheetPreview() {
  return (
    <Sheet>
      <SheetTrigger className={triggerClass}>Open sheet</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Bag</SheetTitle>
          <SheetDescription>The sheet fills the viewport and scrolls inside.</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid gap-3">
          {longCopy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </SheetBody>
        <div className="p-6">
          <SheetClose className={quietClass}>Done</SheetClose>
        </div>
      </SheetPopup>
    </Sheet>
  );
}

function PopoverPreview() {
  return (
    <Popover>
      <PopoverTrigger className={triggerClass}>Steep time</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Jasmine</PopoverTitle>
        <PopoverDescription>Steep for four minutes, just off the boil.</PopoverDescription>
      </PopoverPopup>
    </Popover>
  );
}

function TooltipPreview() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger className={quietClass}>Calories</TooltipTrigger>
        <TooltipPopup>A regular milk tea is about 240 kcal.</TooltipPopup>
      </Tooltip>
    </TooltipProvider>
  );
}

function DropdownPreview() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={triggerClass}>Order actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuItem>Share receipt</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Cancel order</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TabsPreview() {
  const tabs = [
    ["notes", "Tasting notes"],
    ["origin", "Origin story"],
    ["brew", "Brew method"],
    ["pair", "Food pairing"],
    ["season", "Seasonal menu"],
    ["loyalty", "Loyalty stamps"],
  ] as const;

  return (
    <Tabs defaultValue="notes" className="max-w-full">
      <TabsList aria-label="Tea details">
        {tabs.map(([value, label]) => (
          <Tab key={value} value={value}>
            {label}
          </Tab>
        ))}
      </TabsList>
      {tabs.map(([value, label]) => (
        <TabPanel key={value} value={value}>
          {label} stays on one line. On a narrow viewport the tab list scrolls sideways instead of wrapping.
        </TabPanel>
      ))}
    </Tabs>
  );
}

function AccordionPreview() {
  return (
    <Accordion defaultValue={["brew"]}>
      <AccordionItem value="brew">
        <AccordionTrigger>How long do I steep it?</AccordionTrigger>
        <AccordionPanel>Four minutes for jasmine, three for a strong black tea.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="ice">
        <AccordionTrigger>Can I blend it?</AccordionTrigger>
        <AccordionPanel>Yes. Add ice after the tea has cooled slightly.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="sugar" disabled>
        <AccordionTrigger>Sugar levels</AccordionTrigger>
        <AccordionPanel>This panel is disabled.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

function ToastButton() {
  const { toast } = useToast();
  return (
    <Button
      type="button"
      onClick={() => toast({ title: "Order received", description: "Brown sugar milk tea is on the way." })}
    >
      Notify the counter
    </Button>
  );
}

function ToastPreview() {
  return (
    <ToastProvider>
      <ToastButton />
      <Toaster />
    </ToastProvider>
  );
}

function CardPreview() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Brown sugar milk tea</CardTitle>
        <CardDescription>Roasted sugar, black tea, and cold foam.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Served over ice with pearls.</p>
      </CardContent>
      <CardFooter>
        <Badge>Seasonal</Badge>
      </CardFooter>
    </Card>
  );
}

function BadgePreview() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Neutral</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Ready</Badge>
      <Badge variant="warning">Low stock</Badge>
      <Badge variant="destructive">Sold out</Badge>
    </div>
  );
}

function AlertPreview() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Alert>
        <AlertTitle>New Town opens at 11 today</AlertTitle>
        <AlertDescription>Orders placed now are ready from 11:15.</AlertDescription>
      </Alert>
      <Alert tone="success">
        <AlertTitle>Menu published</AlertTitle>
        <AlertDescription>The new prices are live on every screen.</AlertDescription>
      </Alert>
      <Alert tone="warning">
        <AlertTitle>Tapioca is running low</AlertTitle>
        <AlertDescription>Order more before Friday.</AlertDescription>
      </Alert>
      <Alert tone="destructive">
        <AlertTitle>Payment did not go through</AlertTitle>
        <AlertDescription>Check the card number and try again.</AlertDescription>
      </Alert>
    </div>
  );
}

const orders = [
  { id: "1042", drink: "Brown sugar milk tea", cups: 2, variant: "success", status: "Ready" },
  { id: "1043", drink: "Jasmine", cups: 1, variant: "neutral", status: "Making" },
  { id: "1044", drink: "Oolong", cups: 3, variant: "warning", status: "On hold" },
] as const;

function TablePreview() {
  return (
    <Table caption="Orders waiting at the counter">
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Drink</TableHead>
          <TableHead align="end">Cups</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableHead scope="row">{order.id}</TableHead>
            <TableCell>{order.drink}</TableCell>
            <TableCell align="end">{order.cups}</TableCell>
            <TableCell>
              <Badge variant={order.variant}>{order.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const previews: Record<ComponentSlug, () => JSX.Element> = {
  button: ButtonPreview,
  input: InputPreview,
  textarea: TextareaPreview,
  field: FieldPreview,
  checkbox: CheckboxPreview,
  radio: RadioPreview,
  switch: SwitchPreview,
  select: SelectPreview,
  combobox: ComboboxPreview,
  dialog: DialogPreview,
  "alert-dialog": AlertDialogPreview,
  sheet: SheetPreview,
  popover: PopoverPreview,
  tooltip: TooltipPreview,
  "dropdown-menu": DropdownPreview,
  tabs: TabsPreview,
  accordion: AccordionPreview,
  toast: ToastPreview,
  card: CardPreview,
  badge: BadgePreview,
  alert: AlertPreview,
  table: TablePreview,
};

export function ComponentPreview({ slug }: { slug: ComponentSlug }) {
  const Preview = previews[slug];
  return <Preview />;
}
