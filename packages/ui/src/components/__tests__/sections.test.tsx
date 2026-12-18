import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnchorLinks } from "../anchor-links";
import { Bento, BentoTile } from "../bento";
import { Button, ButtonLink } from "../button";
import { CallToAction } from "../call-to-action";
import { Carousel } from "../carousel";
import { Feature, FeatureList } from "../feature-list";
import { Hero } from "../hero";
import { LanguageSwitcher } from "../language-switcher";
import { ProductCard } from "../product-card";
import { Quote } from "../quote";
import { SearchBar } from "../search-bar";
import { SiteFooter, SiteFooterList } from "../site-footer";
import { SiteHeader } from "../site-header";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Hero", () => {
  it("opens the page with one heading, a sentence, actions and a picture", () => {
    render(
      <Hero
        title="Every bubble tells a story"
        description="Taiwanese bubble tea in Barrackpore."
        actions={<Button>Order a drink</Button>}
        note="Open every day from 12 noon to 10 pm."
        media={<img src="/tea.webp" alt="Thai Sunset" />}
      />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Every bubble tells a story" })).toBeInTheDocument();
    expect(screen.getByText("Taiwanese bubble tea in Barrackpore.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Order a drink" })).toBeInTheDocument();
    expect(screen.getByText("Open every day from 12 noon to 10 pm.")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Thai Sunset" })).toBeInTheDocument();
  });

  it("can sit lower on a page, and needs nothing but a title", () => {
    const { container } = render(<Hero title="Menu" titleAs="h2" />);
    expect(screen.getByRole("heading", { level: 2, name: "Menu" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-slot=hero] > *")).toHaveLength(1);
  });
});

describe("AnchorLinks", () => {
  const links = [
    { href: "#menu", label: "Menu" },
    { href: "#visit", label: "Visit" },
  ];

  it("is a named set of links to places on the page", () => {
    render(<AnchorLinks links={links} />);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(within(nav).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["#menu", "#visit"]);
    expect(within(nav).getByRole("link", { name: "Menu" })).not.toHaveAttribute("aria-current");
  });

  it("marks the section that is in view", () => {
    let report: IntersectionObserverCallback = () => undefined;
    const observe = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          report = callback;
        }
        observe = observe;
        disconnect = vi.fn();
      },
    );
    render(
      <>
        <AnchorLinks links={links} aria-label="Sections" />
        <section id="menu" />
        <section id="visit" />
      </>,
    );
    expect(observe).toHaveBeenCalledTimes(2);
    const visit = document.getElementById("visit");
    act(() => report([{ isIntersecting: true, target: visit } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));
    const nav = screen.getByRole("navigation", { name: "Sections" });
    expect(within(nav).getByRole("link", { name: "Visit" })).toHaveAttribute("aria-current", "location");
    expect(within(nav).getByRole("link", { name: "Menu" })).not.toHaveAttribute("aria-current");

    const menu = document.getElementById("menu");
    act(() => report([{ isIntersecting: true, target: menu } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(within(nav).getByRole("link", { name: "Menu" })).toHaveAttribute("aria-current", "location");
    expect(within(nav).getByRole("link", { name: "Visit" })).not.toHaveAttribute("aria-current");

    act(() =>
      report(
        [
          { isIntersecting: false, target: menu },
          { isIntersecting: false, target: visit },
        ] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver,
      ),
    );
    expect(within(nav).queryByRole("link", { current: "location" })).not.toBeInTheDocument();
  });

  it("finds a section whose address is written with percent signs", () => {
    const observe = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = observe;
        disconnect = vi.fn();
      },
    );
    render(
      <>
        <AnchorLinks links={[{ href: "#%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%81", label: "Menu" }]} />
        <section id="মেনু" />
      </>,
    );
    expect(observe).toHaveBeenCalledWith(document.getElementById("মেনু"));
  });
});

describe("FeatureList", () => {
  it("gives each feature a heading, its text and an action", () => {
    render(
      <FeatureList>
        <Feature title="Made to order" action={<a href="#visit">Find the shop</a>}>
          Taiwanese bubble tea, made to order.
        </Feature>
        <Feature title="Seven kinds of drink" titleAs="h2">
          Milk tea, fruit tea and more.
        </Feature>
      </FeatureList>,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Made to order" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Seven kinds of drink" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Find the shop" })).toHaveAttribute("href", "#visit");
    expect(screen.getByText("Milk tea, fruit tea and more.")).toBeInTheDocument();
  });
});

describe("ProductCard", () => {
  it("is an article with a name, a note and a price", () => {
    render(<ProductCard title="Thai Sunset" description="Bright Thai milk tea." price="Iced ₹179" media={<img src="/t.webp" alt="" />} />);
    const card = screen.getByRole("article");
    expect(within(card).getByRole("heading", { level: 3, name: "Thai Sunset" })).toBeInTheDocument();
    expect(within(card).getByText("Bright Thai milk tea.")).toBeInTheDocument();
    expect(within(card).getByText("Iced ₹179")).toBeInTheDocument();
    expect(within(card).queryByRole("link")).not.toBeInTheDocument();
  });

  it("lets a button inside it take its own click", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<ProductCard title="Thai Sunset" href="#thai-sunset" price={<Button onClick={onAdd}>Add</Button>} />);
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Add" }).closest("div")).toHaveClass("[&_button]:z-10");
  });

  it("links its name when it has somewhere to go, and can use a router link", () => {
    render(
      <>
        <ProductCard title="Thai Sunset" href="/menu/thai-sunset" />
        <ProductCard title="Kiwi Island Tea" render={<a href="/menu/kiwi" data-router="yes" />} />
      </>,
    );
    expect(screen.getByRole("link", { name: "Thai Sunset" })).toHaveAttribute("href", "/menu/thai-sunset");
    expect(screen.getByRole("link", { name: "Kiwi Island Tea" })).toHaveAttribute("data-router", "yes");
  });
});

describe("Carousel", () => {
  const shelf = () =>
    render(
      <Carousel label="Drinks on the menu" heading={<h2>On the menu</h2>} previousLabel="Earlier drinks" nextLabel="More drinks">
        <p>Thai Sunset</p>
        <p>Kiwi Island Tea</p>
        <p>Kyoto Matcha Latte</p>
      </Carousel>,
    );

  const sized = (strip: HTMLElement, scrollLeft: number) => {
    Object.defineProperties(strip, {
      scrollWidth: { configurable: true, value: 1000 },
      clientWidth: { configurable: true, value: 400 },
      scrollLeft: { configurable: true, writable: true, value: scrollLeft },
    });
    fireEvent.scroll(strip);
  };

  it("is a named list that takes focus, with one item for each child", () => {
    shelf();
    const strip = screen.getByRole("list", { name: "Drinks on the menu" });
    expect(strip).toHaveAttribute("tabindex", "0");
    expect(within(strip).getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("heading", { name: "On the menu" })).toBeInTheDocument();
  });

  it("knows when it is at an end, and stays focusable there", () => {
    shelf();
    const strip = screen.getByRole("list", { name: "Drinks on the menu" });
    const earlier = screen.getByRole("button", { name: "Earlier drinks" });
    const more = screen.getByRole("button", { name: "More drinks" });
    sized(strip, 0);
    expect(earlier).toHaveAttribute("aria-disabled", "true");
    expect(more).not.toHaveAttribute("aria-disabled");
    expect(earlier).not.toBeDisabled();
    sized(strip, 600);
    expect(earlier).not.toHaveAttribute("aria-disabled");
    expect(more).toHaveAttribute("aria-disabled", "true");
  });

  it("moves by most of its width, and not at all from an end", async () => {
    const user = userEvent.setup();
    shelf();
    const strip = screen.getByRole("list", { name: "Drinks on the menu" });
    const scrollBy = vi.fn();
    strip.scrollBy = scrollBy;
    sized(strip, 0);
    await user.click(screen.getByRole("button", { name: "Earlier drinks" }));
    expect(scrollBy).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "More drinks" }));
    expect(scrollBy).toHaveBeenCalledWith({ left: 320, behavior: "smooth" });
  });

  it("acts on where the strip is now, not on what it last measured", async () => {
    const user = userEvent.setup();
    shelf();
    const strip = screen.getByRole("list", { name: "Drinks on the menu" });
    const scrollBy = vi.fn();
    strip.scrollBy = scrollBy;
    // The content grew without a scroll or a resize, so the buttons still say it is at its end.
    Object.defineProperties(strip, {
      scrollWidth: { configurable: true, value: 1000 },
      clientWidth: { configurable: true, value: 400 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });
    await user.click(screen.getByRole("button", { name: "More drinks" }));
    expect(scrollBy).toHaveBeenCalledTimes(1);
  });

  it("does not glide for someone who asked for less motion", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
    shelf();
    const strip = screen.getByRole("list", { name: "Drinks on the menu" });
    const scrollBy = vi.fn();
    strip.scrollBy = scrollBy;
    sized(strip, 0);
    await user.click(screen.getByRole("button", { name: "More drinks" }));
    expect(scrollBy).toHaveBeenCalledWith({ left: 320, behavior: "auto" });
  });
});

describe("ButtonLink", () => {
  it("looks like a button and stays a link", () => {
    render(
      <>
        <ButtonLink href="/order" size="lg">
          Order a drink
        </ButtonLink>
        <ButtonLink render={<a href="/menu" data-router="yes" />} variant="outline">
          See the menu
        </ButtonLink>
      </>,
    );
    const order = screen.getByRole("link", { name: "Order a drink" });
    expect(order).toHaveAttribute("href", "/order");
    expect(order).not.toHaveAttribute("role");
    expect(order.style.borderWidth).toBe("var(--ds-button-border-width, 1px)");
    expect(screen.getByRole("link", { name: "See the menu" })).toHaveAttribute("data-router", "yes");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

describe("Bento", () => {
  it("lays out tiles of content", () => {
    render(
      <Bento>
        <BentoTile size="large" tone="primary">
          <h3>New Town is next</h3>
        </BentoTile>
        <BentoTile data-testid="small">
          <h3>Have it delivered</h3>
        </BentoTile>
      </Bento>,
    );
    expect(screen.getByRole("heading", { name: "New Town is next" })).toBeInTheDocument();
    expect(screen.getByTestId("small")).toHaveAttribute("data-slot", "bento-tile");
  });
});

describe("Quote", () => {
  it("is a figure with the words and where they come from", () => {
    render(
      <Quote source="From Taiwan to Kolkata, our story" cite="https://example.com/story">
        Started by three Indians living in Taiwan.
      </Quote>,
    );
    const figure = screen.getByRole("figure");
    expect(within(figure).getByText("Started by three Indians living in Taiwan.").tagName).toBe("BLOCKQUOTE");
    expect(within(figure).getByText("Started by three Indians living in Taiwan.")).toHaveAttribute("cite", "https://example.com/story");
    expect(within(figure).getByText("From Taiwan to Kolkata, our story").tagName).toBe("FIGCAPTION");
  });

  it("has no caption without a source", () => {
    const { container } = render(<Quote>Made to order.</Quote>);
    expect(container.querySelector("figcaption")).toBeNull();
  });
});

describe("CallToAction", () => {
  it("is a region named by its heading, with its actions", () => {
    render(
      <CallToAction title="Come by for a cup" description="Open every day.">
        <Button>Get directions</Button>
      </CallToAction>,
    );
    const band = screen.getByRole("region", { name: "Come by for a cup" });
    expect(within(band).getByRole("heading", { level: 2, name: "Come by for a cup" })).toBeInTheDocument();
    expect(within(band).getByText("Open every day.")).toBeInTheDocument();
    expect(within(band).getByRole("button", { name: "Get directions" })).toBeInTheDocument();
  });
});

describe("SiteHeader", () => {
  it("is a banner with the name, a named list of places and an action", () => {
    render(
      <SiteHeader brand={<a href="/">Blend N Bubbles</a>} actions={<Button>Order</Button>}>
        <a href="/menu" aria-current="page">
          Menu
        </a>
        <a href="/story">Story</a>
      </SiteHeader>,
    );
    const banner = screen.getByRole("banner");
    expect(within(banner).getByRole("link", { name: "Blend N Bubbles" })).toHaveAttribute("href", "/");
    const nav = within(banner).getByRole("navigation", { name: "Main" });
    expect(within(nav).getAllByRole("listitem")).toHaveLength(2);
    expect(within(nav).getByRole("link", { name: "Menu" })).toHaveAttribute("aria-current", "page");
    expect(within(banner).getByRole("button", { name: "Order" })).toBeInTheDocument();
  });

  it("has no navigation without places, and takes another name for it", () => {
    const { rerender } = render(<SiteHeader brand="Blend N Bubbles" />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    rerender(
      <SiteHeader brand="Blend N Bubbles" label="Shop">
        <a href="/menu">Menu</a>
      </SiteHeader>,
    );
    expect(screen.getByRole("navigation", { name: "Shop" })).toBeInTheDocument();
  });
});

describe("SiteFooter", () => {
  it("closes the page with the name and lists of links named by their titles", () => {
    render(
      <SiteFooter brand="Blend N Bubbles" description="Taiwanese bubble tea, made to order.">
        <SiteFooterList title="Shop">
          <a href="/menu">Menu</a>
          <a href="/order">Order</a>
        </SiteFooterList>
        <SiteFooterList title="About">
          <a href="/story">Story</a>
        </SiteFooterList>
      </SiteFooter>,
    );
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Taiwanese bubble tea, made to order.")).toBeInTheDocument();
    const shop = within(footer).getByRole("navigation", { name: "Shop" });
    expect(within(shop).getAllByRole("listitem")).toHaveLength(2);
    expect(within(footer).getByRole("navigation", { name: "About" })).toBeInTheDocument();
  });
});

describe("SearchBar", () => {
  it("is a search form whose field is named, and hands over what was typed", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    const onValueChange = vi.fn();
    render(<SearchBar label="Search the menu" placeholder="Matcha, mango" onSearch={onSearch} onValueChange={onValueChange} />);
    const field = within(screen.getByRole("search")).getByRole("searchbox", { name: "Search the menu" });
    await user.type(field, "  matcha ");
    expect(onValueChange).toHaveBeenLastCalledWith("  matcha ");
    await user.click(screen.getByRole("button", { name: "Search" }));
    expect(onSearch).toHaveBeenCalledWith("matcha");
    await user.clear(field);
    await user.type(field, "kiwi{Enter}");
    expect(onSearch).toHaveBeenLastCalledWith("kiwi");
  });

  it("sends the page to its address when nothing handles the search", () => {
    render(<SearchBar label="Search the menu" action="/search" name="drink" buttonLabel="Find" />);
    const form = screen.getByRole("search");
    expect(form).toHaveAttribute("action", "/search");
    expect(within(form).getByRole("searchbox")).toHaveAttribute("name", "drink");
    const submitted = fireEvent.submit(form);
    expect(submitted).toBe(true);
    expect(screen.getByRole("button", { name: "Find" })).toHaveAttribute("type", "submit");
  });

  it("can be kept by its parent", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SearchBar label="Search the menu" value="tea" onValueChange={onValueChange} />);
    const field = screen.getByRole("searchbox", { name: "Search the menu" });
    expect(field).toHaveValue("tea");
    await user.type(field, "s");
    expect(onValueChange).toHaveBeenCalledWith("teas");
    expect(field).toHaveValue("tea");
  });
});

describe("LanguageSwitcher", () => {
  const languages = [
    { code: "en", name: "English" },
    { code: "bn", name: "বাংলা" },
  ];

  it("is named, shows the language in its own words, and reports a change", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<LanguageSwitcher languages={languages} defaultValue="en" onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Language" });
    expect(trigger).toHaveTextContent("English");
    await user.click(trigger);
    const bengali = await screen.findByRole("option", { name: "বাংলা" });
    expect(bengali).toHaveAttribute("lang", "bn");
    await user.click(bengali);
    expect(onValueChange).toHaveBeenCalledWith("bn");
    expect(trigger).toHaveTextContent("বাংলা");
    expect(within(trigger).getByText("বাংলা")).toHaveAttribute("lang", "bn");
  });

  it("sends its code with a form, and can be switched off", () => {
    render(
      <form data-testid="form">
        <LanguageSwitcher languages={languages} defaultValue="bn" name="language" />
        <LanguageSwitcher languages={languages} defaultValue="en" label="Second language" disabled />
      </form>,
    );
    expect(new FormData(screen.getByTestId<HTMLFormElement>("form")).get("language")).toBe("bn");
    expect(screen.getByRole("combobox", { name: "Second language" })).toBeDisabled();
  });

  it("takes its name in another language", () => {
    render(<LanguageSwitcher languages={languages} value="bn" label="ভাষা" />);
    expect(screen.getByRole("combobox", { name: "ভাষা" })).toHaveTextContent("বাংলা");
  });
});

describe("sections", () => {
  it("have no accessibility violations together", async () => {
    const { container } = render(
      <>
        <SiteHeader brand={<a href="/">Blend N Bubbles</a>} actions={<Button>Order</Button>}>
          <a href="/menu">Menu</a>
        </SiteHeader>
        <main>
          <Hero title="Every bubble tells a story" description="Taiwanese bubble tea." media={<img src="/t.webp" alt="Thai Sunset" />} />
          <AnchorLinks links={[{ href: "#menu", label: "Menu" }]} />
          <FeatureList>
            <Feature title="Made to order" titleAs="h2">
              Made to order in Barrackpore.
            </Feature>
          </FeatureList>
          <section id="menu" aria-label="Menu">
            <Carousel label="Drinks on the menu" heading={<h2>On the menu</h2>}>
              <ProductCard title="Thai Sunset" price="Iced ₹179" href="/menu/thai-sunset" />
              <ProductCard title="Kiwi Island Tea" price="Iced ₹175" />
            </Carousel>
          </section>
          <Bento>
            <BentoTile size="large" tone="primary">
              <h2>New Town is next</h2>
            </BentoTile>
          </Bento>
          <Quote source="Our story">Started by three Indians living in Taiwan.</Quote>
          <CallToAction title="Come by for a cup">
            <Button>Get directions</Button>
          </CallToAction>
          <SearchBar label="Search the menu" />
          <LanguageSwitcher languages={[{ code: "en", name: "English" }]} defaultValue="en" />
        </main>
        <SiteFooter brand="Blend N Bubbles">
          <SiteFooterList title="Shop">
            <a href="/menu">Menu</a>
          </SiteFooterList>
        </SiteFooter>
      </>,
    );
    expect(await axe(container, { rules: { "color-contrast": { enabled: false } } })).toHaveNoViolations();
  });
});
