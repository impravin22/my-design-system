import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Avatar } from "../avatar";
import { Breadcrumb, BreadcrumbItem } from "../breadcrumb";
import { Button } from "../button";
import { EmptyState } from "../empty-state";
import { Link } from "../link";
import { List, ListItem } from "../list";
import { Progress } from "../progress";
import { Separator } from "../separator";
import { Skeleton } from "../skeleton";
import { Spinner } from "../spinner";
import { Tag } from "../tag";

afterEach(() => {
  cleanup();
});

describe("Spinner", () => {
  it("says what is happening, with a default", () => {
    render(
      <>
        <Spinner data-testid="plain" />
        <Spinner data-testid="named" label="Sending the order" />
      </>,
    );
    expect(screen.getByTestId("plain")).toHaveAttribute("role", "status");
    expect(screen.getByTestId("plain")).toHaveTextContent("Loading");
    expect(screen.getByTestId("named")).toHaveTextContent("Sending the order");
  });

  it("turns only for people who have not asked for less motion", () => {
    render(<Spinner data-testid="spinner" size="lg" />);
    const icon = screen.getByTestId("spinner").querySelector("svg");
    expect(icon).toHaveClass("motion-safe:animate-spin", "size-8");
    expect(icon).not.toHaveClass("animate-spin");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Skeleton", () => {
  it("is hidden from screen readers and takes its size from className", () => {
    render(<Skeleton data-testid="line" className="h-4 w-60" />);
    const line = screen.getByTestId("line");
    expect(line).toHaveAttribute("aria-hidden", "true");
    expect(line).toHaveClass("h-4", "w-60", "rounded-sm");
  });

  it("draws a circle on request", () => {
    render(<Skeleton data-testid="circle" shape="circle" className="size-12" />);
    expect(screen.getByTestId("circle")).toHaveClass("rounded-full");
    expect(screen.getByTestId("circle")).not.toHaveClass("rounded-sm");
  });
});

describe("Separator", () => {
  it("is a horizontal separator unless told otherwise", () => {
    render(<Separator />);
    const line = screen.getByRole("separator");
    expect(line).not.toHaveAttribute("aria-orientation");
    expect(line).toHaveClass("h-px", "w-full");
  });

  it("reports a vertical line as vertical", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
    expect(screen.getByRole("separator")).toHaveClass("w-px");
  });

  it("says nothing when it is only decoration", () => {
    render(<Separator decorative data-testid="line" orientation="vertical" />);
    expect(screen.queryByRole("separator")).not.toBeInTheDocument();
    expect(screen.getByTestId("line")).toHaveAttribute("role", "none");
    expect(screen.getByTestId("line")).not.toHaveAttribute("aria-orientation");
  });
});

describe("Progress", () => {
  it("is named by its label and shows the number", () => {
    render(<Progress label="Uploading photos" value={25} />);
    const bar = screen.getByRole("progressbar", { name: "Uploading photos" });
    expect(bar).toHaveAttribute("aria-valuenow", "25");
    expect(screen.getByText("25%")).toBeInTheDocument();
  });

  it("writes the number the same way wherever it runs, unless told otherwise", () => {
    render(
      <>
        <Progress label="Uploading photos" value={25} />
        <Progress label="Fotos werden geladen" value={25} locale="de-DE" />
      </>,
    );
    expect(screen.getByRole("progressbar", { name: "Uploading photos" })).toHaveAttribute("aria-valuetext", "25%");
    expect(screen.getByRole("progressbar", { name: "Fotos werden geladen" })).toHaveAttribute("aria-valuetext", "25\u00a0%");
  });

  it("counts a value that is not a number as the start", () => {
    render(<Progress label="Uploading photos" value={Number.NaN} />);
    expect(screen.getByRole("progressbar", { name: "Uploading photos" })).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByText("0%")).toBeInTheDocument();
  });

  it("respects another range", () => {
    render(<Progress label="Cups made" value={3} max={12} />);
    const bar = screen.getByRole("progressbar", { name: "Cups made" });
    expect(bar).toHaveAttribute("aria-valuemax", "12");
    expect(bar).toHaveAttribute("aria-valuenow", "3");
    expect(bar).toHaveAttribute("aria-valuetext", "25%");
    expect(screen.getByText("25%")).toBeInTheDocument();
  });
});

describe("Avatar", () => {
  it("shows two initials and is named after the person", () => {
    render(<Avatar name="Mei Lin Chen" />);
    expect(screen.getByRole("img", { name: "Mei Lin Chen" })).toHaveTextContent(/^MC$/);
  });

  it("shows one initial when small, or when there is one name", () => {
    render(
      <>
        <Avatar name="Mei Lin" size="sm" />
        <Avatar name="  arjun " />
      </>,
    );
    expect(screen.getByRole("img", { name: "Mei Lin" })).toHaveTextContent(/^M$/);
    expect(screen.getByRole("img", { name: "arjun" })).toHaveTextContent(/^A$/);
  });

  it("is hidden when the name is written beside it", () => {
    render(<Avatar name="Mei Lin" decorative data-testid="avatar" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByTestId("avatar")).toHaveAttribute("aria-hidden", "true");
  });

  it("falls back to initials until the picture has loaded, and survives an empty name", () => {
    render(
      <>
        <Avatar name="Mei Lin" src="/people/mei.jpg" />
        <Avatar name="" data-testid="nobody" />
      </>,
    );
    expect(screen.getByRole("img", { name: "Mei Lin" })).toHaveTextContent("ML");
    expect(screen.getByTestId("nobody")).toHaveTextContent("");
    expect(screen.getByTestId("nobody")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("nobody")).not.toHaveAttribute("role");
  });
});

describe("Tag", () => {
  it("has no button unless it can be removed", () => {
    render(<Tag>Less ice</Tag>);
    expect(screen.getByText("Less ice")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("names its remove button after the tag and calls back", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<Tag onRemove={onRemove}>Less ice</Tag>);
    const remove = screen.getByRole("button", { name: "Remove Less ice" });
    expect(remove).toHaveAttribute("type", "button");
    await user.click(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("takes the word for remove in another language", () => {
    render(
      <Tag onRemove={() => undefined} removeLabel="Quitar">
        Menos hielo
      </Tag>,
    );
    expect(screen.getByRole("button", { name: "Quitar Menos hielo" })).toBeInTheDocument();
  });

  it("names the button after text that is not a plain string", () => {
    render(
      <Tag onRemove={() => undefined}>
        <strong>2</strong> pearls
      </Tag>,
    );
    expect(screen.getByRole("button", { name: "Remove 2 pearls" })).toBeInTheDocument();
  });

  it("calls back with nothing, not with the click", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<Tag onRemove={onRemove}>Less ice</Tag>);
    await user.click(screen.getByRole("button", { name: "Remove Less ice" }));
    expect(onRemove).toHaveBeenCalledWith();
  });
});

describe("Link", () => {
  it("is an underlined anchor", () => {
    render(<Link href="/menu">See the full menu</Link>);
    const link = screen.getByRole("link", { name: "See the full menu" });
    expect(link).toHaveAttribute("href", "/menu");
    expect(link).toHaveClass("underline");
    expect(link).not.toHaveAttribute("rel");
  });

  it("cuts the tie to the opener for a new tab and keeps the rel it was given", () => {
    render(
      <>
        <Link href="https://example.com" target="_blank">
          Partner
        </Link>
        <Link href="https://example.com" target="_blank" rel="author">
          Author
        </Link>
      </>,
    );
    expect(screen.getByRole("link", { name: "Partner" })).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: "Author" })).toHaveAttribute("rel", "author noopener noreferrer");
  });

  it("reads the target whatever its case, and does not repeat a word rel already has", () => {
    render(
      <Link href="https://example.com" target="_BLANK" rel="noreferrer nofollow">
        Partner
      </Link>,
    );
    expect(screen.getByRole("link", { name: "Partner" })).toHaveAttribute("rel", "noreferrer nofollow noopener");
  });

  it("can render a router link and keeps its own look", () => {
    render(
      <Link render={<a href="/orders" data-router="yes" />} className="font-semibold">
        Orders
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Orders" });
    expect(link).toHaveAttribute("data-router", "yes");
    expect(link).toHaveClass("underline", "font-semibold");
  });
});

describe("Breadcrumb", () => {
  it("is a named trail whose last item is the current page, not a link", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem href="/orders">Orders</BreadcrumbItem>
        <BreadcrumbItem href="/orders/december">December</BreadcrumbItem>
        <BreadcrumbItem current>Order 1042</BreadcrumbItem>
      </Breadcrumb>,
    );
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getAllByRole("listitem")).toHaveLength(3);
    expect(within(trail).getAllByRole("link").map((link) => link.textContent)).toEqual(["Orders", "December"]);
    expect(screen.getByText("Order 1042")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Order 1042").tagName).toBe("SPAN");
  });

  it("gives the current item its id and data attributes, and no address", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbItem current id="here" data-page="menu" href="/menu">
          Menu
        </BreadcrumbItem>
      </Breadcrumb>,
    );
    const here = screen.getByText("Menu");
    expect(here).toHaveAttribute("id", "here");
    expect(here).toHaveAttribute("data-page", "menu");
    expect(here).not.toHaveAttribute("href");
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("takes another name and keeps its arrows out of the reading order", () => {
    render(
      <Breadcrumb aria-label="You are here">
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbItem current>Menu</BreadcrumbItem>
      </Breadcrumb>,
    );
    const trail = screen.getByRole("navigation", { name: "You are here" });
    for (const arrow of trail.querySelectorAll("svg")) expect(arrow).toHaveAttribute("aria-hidden", "true");
    expect(trail.querySelectorAll("svg")).toHaveLength(2);
  });
});

describe("EmptyState", () => {
  it("has a heading, a line of help and one action", () => {
    render(
      <EmptyState title="No orders yet" description="The first one will show up here by itself.">
        <Button>Take an order</Button>
      </EmptyState>,
    );
    expect(screen.getByRole("heading", { level: 3, name: "No orders yet" })).toBeInTheDocument();
    expect(screen.getByText("The first one will show up here by itself.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Take an order" })).toBeInTheDocument();
  });

  it("shows a description that is a number or a block", () => {
    render(
      <>
        <EmptyState title="Orders today" description={0} />
        <EmptyState
          title="No stores yet"
          description={
            <ul>
              <li>Barrackpore</li>
            </ul>
          }
        />
      </>,
    );
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("Barrackpore").closest("p")).toBeNull();
  });

  it("takes the heading level of the page it sits in and hides its picture", () => {
    render(<EmptyState title="Nothing found" titleAs="h2" icon={<svg data-testid="picture" />} />);
    expect(screen.getByRole("heading", { level: 2, name: "Nothing found" })).toBeInTheDocument();
    expect(screen.getByTestId("picture").parentElement).toHaveAttribute("aria-hidden", "true");
  });
});

describe("List", () => {
  it("is a list of rows, and only rows with somewhere to go are links", () => {
    render(
      <List>
        <ListItem title="Brown sugar milk tea" description="Less ice, extra pearls" trailing={2} href="/orders/1042" />
        <ListItem title="Jasmine" description="No sugar" trailing={0} />
      </List>,
    );
    expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(2);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/orders/1042");
    expect(links[0]).toHaveTextContent("Brown sugar milk tea");
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("can render a router link for a row", () => {
    render(
      <List>
        <ListItem title="Oolong" render={<a href="/orders/1044" data-router="yes" />} />
      </List>,
    );
    expect(screen.getByRole("link", { name: "Oolong" })).toHaveAttribute("data-router", "yes");
  });
});

describe("display components", () => {
  it("have no accessibility violations together", async () => {
    const { container } = render(
      <main>
        <Breadcrumb>
          <BreadcrumbItem href="/orders">Orders</BreadcrumbItem>
          <BreadcrumbItem current>Order 1042</BreadcrumbItem>
        </Breadcrumb>
        <Spinner label="Loading orders" />
        <div aria-busy="true">
          <Skeleton className="h-4 w-60" />
        </div>
        <Progress label="Uploading photos" value={60} />
        <Separator />
        <Avatar name="Mei Lin" />
        <Tag onRemove={() => undefined}>Less ice</Tag>
        <Link href="/menu">See the full menu</Link>
        <List>
          <ListItem title="Jasmine" description="No sugar" trailing={1} href="/orders/1043" />
          <ListItem title="Oolong" />
        </List>
        <EmptyState title="No orders yet" description="The first one will show up here by itself.">
          <Button>Take an order</Button>
        </EmptyState>
      </main>,
    );
    expect(await axe(container, { rules: { "color-contrast": { enabled: false } } })).toHaveNoViolations();
  });
});
