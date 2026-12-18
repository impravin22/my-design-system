"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  DatePicker,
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
  EmptyState,
  Error,
  Field,
  Input,
  Label,
  Link,
  List,
  ListItem,
  Pagination,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  Radio,
  RadioGroup,
  Segment,
  SegmentedControl,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetBody,
  SheetClose,
  SheetDescription,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
  SideNavigation,
  SideNavigationItem,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TabPanel,
  Tabs,
  TabsList,
  Tag,
  Textarea,
  Toaster,
  ToastProvider,
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
  useToast,
} from "@impravin22/ui";
import type { ComponentSlug } from "@impravin22/ui/api";
import { sectionPreviews } from "./section-previews";
import { useEffect, useRef, useState, type JSX } from "react";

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
        <AlertTitle>New Town opens soon</AlertTitle>
        <AlertDescription>The opening date goes on Instagram first.</AlertDescription>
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

function SpinnerPreview() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" label="Sending the order" />
    </div>
  );
}

function SkeletonPreview() {
  return (
    <div aria-busy="true" className="flex items-center gap-4">
      <Skeleton shape="circle" className="size-12" />
      <div className="grid min-w-0 gap-2">
        <Skeleton className="h-4 w-60 max-w-full" />
        <Skeleton className="h-3 w-40" />
      </div>
    </div>
  );
}

function ProgressPreview() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Progress label="Resizing photos" value={25} />
      <Progress label="Uploading photos" value={60} />
      <Progress label="Photos uploaded" value={100} />
    </div>
  );
}

function SeparatorPreview() {
  return (
    <div className="grid max-w-xs gap-3 text-sm">
      <p>Brown sugar milk tea</p>
      <Separator />
      <div className="flex items-center gap-3">
        <span>Hot</span>
        <Separator orientation="vertical" />
        <span>Iced</span>
      </div>
    </div>
  );
}

function AvatarPreview() {
  return (
    <div className="flex items-center gap-4">
      <Avatar name="Mei Lin Chen" size="sm" />
      <Avatar name="Mei Lin Chen" />
      <Avatar name="Mei Lin Chen" size="lg" />
      <Avatar name="Mei Lin Chen" size="xl" />
    </div>
  );
}

const startingTags = ["Less ice", "Extra pearls", "Half sugar"];

function TagPreview() {
  const [tags, setTags] = useState(startingTags);
  const group = useRef<HTMLDivElement>(null);

  const focusAt = useRef<number | null>(null);

  // The pressed button is gone after each change, so focus moves to its neighbour instead of being lost.
  useEffect(() => {
    if (focusAt.current === null) return;
    const buttons = group.current?.querySelectorAll("button") ?? [];
    buttons[Math.min(focusAt.current, buttons.length - 1)]?.focus();
    focusAt.current = null;
  }, [tags]);

  const remove = (tag: string) => {
    focusAt.current = tags.indexOf(tag);
    setTags(tags.filter((item) => item !== tag));
  };

  const putBack = () => {
    focusAt.current = 0;
    setTags(startingTags);
  };

  return (
    <div ref={group} className="flex flex-wrap items-center gap-2">
      <Tag>Milk tea</Tag>
      {tags.map((tag) => (
        <Tag key={tag} onRemove={() => remove(tag)}>
          {tag}
        </Tag>
      ))}
      {tags.length < startingTags.length ? (
        <Button variant="ghost" size="sm" onClick={putBack}>
          Put them back
        </Button>
      ) : null}
    </div>
  );
}

function LinkPreview() {
  return (
    <p className="text-sm">
      A link goes somewhere. For something that acts, <Link href="../button/">see Button</Link>.
    </p>
  );
}

function BreadcrumbPreview() {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="../../">Home</BreadcrumbItem>
      <BreadcrumbItem href="../">Components</BreadcrumbItem>
      <BreadcrumbItem current>Breadcrumb</BreadcrumbItem>
    </Breadcrumb>
  );
}

function ListPreview() {
  return (
    <List className="max-w-md">
      <ListItem title="Table" description="Rows to compare, with numbers lined up." href="../table/" />
      <ListItem title="Badge" description="A status, in a word or two." href="../badge/" />
      <ListItem title="Tag" description="A choice someone made, such as a filter." href="../tag/" />
    </List>
  );
}

function EmptyStatePreview() {
  return (
    <EmptyState
      title="No orders yet"
      description="The first one will show up here by itself."
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6" />
        </svg>
      }
    >
      <Button>Take an order</Button>
    </EmptyState>
  );
}

const PAGES_OF_ORDERS = 12;

function PaginationPreview() {
  const [page, setPage] = useState(1);

  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Orders, page {page} of {PAGES_OF_ORDERS}
      </p>
      <Pagination aria-label="Pages of orders" page={page} count={PAGES_OF_ORDERS} onPageChange={setPage} />
    </div>
  );
}

function SliderPreview() {
  return <Slider className="max-w-xs" label="Sweetness" defaultValue={50} step={25} format={{ style: "unit", unit: "percent" }} />;
}

function SegmentedControlPreview() {
  return (
    <SegmentedControl label="Period" defaultValue="today">
      <Segment value="today">Today</Segment>
      <Segment value="week">This week</Segment>
      <Segment value="month">This month</Segment>
    </SegmentedControl>
  );
}

function DatePickerPreview() {
  return (
    <Field className="max-w-xs">
      <Label>Pickup day</Label>
      <DatePicker defaultValue="2026-12-21" />
      <Description>Arrow keys move by day, Page Up and Page Down by month.</Description>
    </Field>
  );
}

function NavIcon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function SideNavigationPreview() {
  return (
    <SideNavigation label="This site" className="w-56 max-w-full">
      <SideNavigationItem href="../../" icon={<NavIcon d="M2.5 7 8 2.5 13.5 7v6.5h-11V7ZM6.5 13.5v-4h3v4" />}>
        Home
      </SideNavigationItem>
      <SideNavigationItem href="../" current icon={<NavIcon d="M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z" />}>
        Components
      </SideNavigationItem>
      <SideNavigationItem href="../../themes/" icon={<NavIcon d="M8 2.5a5.5 5.5 0 1 0 0 11V2.5ZM8 2.5a5.5 5.5 0 0 1 0 11" />}>
        Themes
      </SideNavigationItem>
    </SideNavigation>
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
  spinner: SpinnerPreview,
  skeleton: SkeletonPreview,
  progress: ProgressPreview,
  separator: SeparatorPreview,
  avatar: AvatarPreview,
  tag: TagPreview,
  link: LinkPreview,
  breadcrumb: BreadcrumbPreview,
  list: ListPreview,
  "empty-state": EmptyStatePreview,
  pagination: PaginationPreview,
  slider: SliderPreview,
  "segmented-control": SegmentedControlPreview,
  "date-picker": DatePickerPreview,
  "side-navigation": SideNavigationPreview,
  ...sectionPreviews,
};

export function ComponentPreview({ slug }: { slug: ComponentSlug }) {
  const Preview = previews[slug];
  return <Preview />;
}
