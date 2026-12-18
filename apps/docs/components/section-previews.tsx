"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  AnchorLinks,
  ArticleCard,
  Bento,
  BentoTile,
  Button,
  ButtonLink,
  CallToAction,
  Carousel,
  EmptyState,
  Feature,
  FeatureList,
  Hero,
  ImageFrame,
  LanguageSwitcher,
  Link,
  ProductCard,
  Quote,
  SearchBar,
  Segment,
  SegmentedControl,
  SiteFooter,
  SiteFooterLink,
  SiteFooterList,
  SiteHeader,
  SiteHeaderLink,
  Skeleton,
} from "@impravin22/ui";
import type { ComponentSlug } from "@impravin22/ui/api";
import { useState, type JSX } from "react";
import { drinks, languages, PHOTO_HEIGHT, PHOTO_WIDTH, photo, places, questions, type Drink } from "@/lib/shop";

/** From a component page, the shop's links go to the same section on the template page. */
const TEMPLATE = "../../templates/";

type Placed = { base?: string };
type MenuState = "ready" | "loading" | "empty" | "error";

const to = (base: string, id: string) => `${base}#${id}`;

function DrinkPhoto({ drink, alt = "", eager = false, className }: { drink: Drink; alt?: string; eager?: boolean; className?: string }) {
  return <img src={photo(drink.slug)} alt={alt} width={PHOTO_WIDTH} height={PHOTO_HEIGHT} loading={eager ? "eager" : "lazy"} className={className} />;
}

/** Looked up by name, so the picture and its description cannot drift apart if the list is reordered. */
const drinkCalled = (slug: Drink["slug"]): Drink => drinks.find((drink) => drink.slug === slug) ?? drinks[0];
const thaiSunset = drinkCalled("thai-sunset");
const matchaLatte = drinkCalled("kyoto-matcha-latte");

export function ShopHeader({ base = "" }: Placed) {
  return (
    <SiteHeader
      brand={<a href={to(base, "top")}>Blend N Bubbles</a>}
      actions={
        <ButtonLink size="sm" href={to(base, "visit")}>
          Order
        </ButtonLink>
      }
    >
      {places.map((place) => (
        <SiteHeaderLink key={place.id} href={to(base, place.id)}>
          {place.label}
        </SiteHeaderLink>
      ))}
    </SiteHeader>
  );
}

function ShopHero({ base = "", titleAs = "h1" }: Placed & { titleAs?: "h1" | "h2" }) {
  return (
    <Hero
      titleAs={titleAs}
      title="Every bubble tells a story"
      description="Taiwanese bubble tea in Barrackpore. New Town is next."
      note="Feeder Road, Barrackpore. Open every day from 12 noon to 10 pm."
      actions={
        <>
          <ButtonLink size="lg" href={to(base, "visit")}>
            Order a drink
          </ButtonLink>
          <ButtonLink size="lg" variant="outline" href={to(base, "menu")}>
            See the menu
          </ButtonLink>
        </>
      }
      media={
        <>
          <DrinkPhoto drink={thaiSunset} eager alt="Thai Sunset, a Thai milk tea over tapioca pearls" className="ms-auto aspect-[4/5] w-4/5 rounded-xl object-cover" />
          <DrinkPhoto
            drink={matchaLatte}
            eager
            alt="Kyoto Matcha Latte, layered green over ice"
            className="absolute start-0 bottom-8 aspect-[4/5] w-2/5 rounded-xl border-4 border-solid border-background object-cover shadow-lg"
          />
        </>
      }
    />
  );
}

function ShopAnchors({ base = "" }: Placed) {
  return <AnchorLinks links={places.map((place) => ({ href: to(base, place.id), label: place.label }))} />;
}

function ShopFeatures({ base = "", titleAs = "h2" }: Placed & { titleAs?: "h2" | "h3" }) {
  return (
    <FeatureList>
      <Feature
        titleAs={titleAs}
        title="Made to order"
        description="Taiwanese bubble tea, made to order in Barrackpore."
        actions={<Link href={to(base, "visit")}>Find the shop</Link>}
      />
      <Feature
        titleAs={titleAs}
        title="Seven kinds of drink"
        description="Milk tea, fruit tea, soda, coffee, smoothies, matcha and chocolate."
        actions={<Link href={to(base, "menu")}>See the menu</Link>}
      />
      <Feature
        titleAs={titleAs}
        title="Drinks that earn drinks"
        description="Join in one order."
        actions={<Link href={to(base, "more")}>See how it works</Link>}
      />
    </FeatureList>
  );
}

function DrinkCard({ drink }: { drink: Drink }) {
  return <ProductCard title={drink.name} description={drink.note} price={drink.price} media={<DrinkPhoto drink={drink} />} />;
}

const shelfHeading = (
  <>
    <h2 className="text-3xl font-semibold">On the menu</h2>
    <p className="mt-2 text-muted-foreground">Six of the drinks people ask for most.</p>
  </>
);

function MenuShelf({ state = "ready", base = "", onRetry }: Placed & { state?: MenuState; onRetry?: () => void }) {
  if (state === "error") {
    return (
      <div>
        {shelfHeading}
        <Alert tone="destructive" className="mt-8 max-w-xl">
          <AlertTitle>The menu did not load</AlertTitle>
          <AlertDescription>
            <p>Check the connection and try again.</p>
            <Button size="sm" variant="outline" className="mt-3" onClick={onRetry}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div>
        {shelfHeading}
        <EmptyState className="mt-8" title="The menu is being changed" description="New drinks will show up here by themselves.">
          <ButtonLink variant="outline" href={to(base, "visit")}>
            Ask at the counter
          </ButtonLink>
        </EmptyState>
      </div>
    );
  }

  if (state === "loading") {
    return (
      <div aria-busy="true">
        {shelfHeading}
        <p role="status" className="sr-only">
          Loading the menu
        </p>
        <div className="mt-8 flex gap-6 overflow-hidden pb-4">
          {drinks.slice(0, 5).map((drink) => (
            <div key={drink.slug} className="w-56 shrink-0 sm:w-64">
              <Skeleton className="aspect-[4/5] w-full rounded-lg" />
              <Skeleton className="mt-4 h-5 w-3/4" />
              <Skeleton className="mt-2 h-4 w-full" />
              <Skeleton className="mt-3 h-4 w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <Carousel label="Drinks on the menu" heading={shelfHeading} previousLabel="Earlier drinks" nextLabel="More drinks">
      {drinks.map((drink) => (
        <DrinkCard key={drink.slug} drink={drink} />
      ))}
    </Carousel>
  );
}

function ShopBento({ base = "" }: Placed) {
  return (
    <Bento>
      <BentoTile size="large" tone="primary">
        <h3 className="max-w-md text-4xl font-semibold text-balance sm:text-5xl">New Town is next</h3>
        <div>
          <p className="max-w-sm text-lg">Our second shop opens soon. The opening date goes on Instagram first.</p>
          <p className="mt-4">
            <Link href={to(base, "visit")} className="text-inherit">
              See the new shop
            </Link>
          </p>
        </div>
      </BentoTile>
      <BentoTile>
        <h3 className="text-xl font-semibold">Have it delivered</h3>
        <p className="text-sm">
          <Link href={to(base, "visit")}>Pick an app</Link>
        </p>
      </BentoTile>
      <BentoTile tone="accent">
        <div>
          <h3 className="text-xl font-semibold">We bring the counter to you</h3>
          <p className="mt-2 text-sm">50 to 200 cups for birthdays, weddings, fests and offices.</p>
        </div>
        <p className="text-sm">
          <Link href={to(base, "visit")} className="text-inherit">
            Plan an event
          </Link>
        </p>
      </BentoTile>
    </Bento>
  );
}

function ShopQuote() {
  return <Quote source="From Taiwan to Kolkata, our story">Blend N Bubbles was started by three Indians living in Taiwan and a friend in Kolkata.</Quote>;
}

function ShopQuestions() {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <h2 id="questions-heading" className="min-w-0 text-3xl font-semibold lg:col-span-4">
        Before you come
      </h2>
      <div className="min-w-0 lg:col-span-8">
        <Accordion defaultValue={["0"]}>
          {questions.map((question, index) => (
            <AccordionItem key={question.ask} value={String(index)}>
              <AccordionTrigger>{question.ask}</AccordionTrigger>
              <AccordionPanel>{question.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

/** A map search for the shop by name, so no address of ours can go stale. */
const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=Blend+N+Bubbles+Barrackpore";

export function ShopCallToAction({ base = "" }: Placed) {
  return (
    <CallToAction
      title="Come by for a cup"
      description="Shop 6, 68/16 Feeder Road, Barrackpore. Open every day from 12 noon to 10 pm."
      actions={
        <>
          <ButtonLink size="lg" href={DIRECTIONS}>
            Get directions
          </ButtonLink>
          <ButtonLink size="lg" variant="outline" href={to(base, "menu")}>
            See the menu
          </ButtonLink>
        </>
      }
    />
  );
}

export function ShopFooter({ base = "" }: Placed) {
  return (
    <SiteFooter brand="Blend N Bubbles" description="Taiwanese bubble tea, made to order in Barrackpore.">
      <SiteFooterList title="Shop">
        <SiteFooterLink href={to(base, "menu")}>Menu</SiteFooterLink>
        <SiteFooterLink href={to(base, "visit")}>Order</SiteFooterLink>
        <SiteFooterLink href={to(base, "more")}>Loyalty</SiteFooterLink>
      </SiteFooterList>
      <SiteFooterList title="About">
        <SiteFooterLink href={to(base, "story")}>Story</SiteFooterLink>
        <SiteFooterLink href={to(base, "more")}>Stores</SiteFooterLink>
        <SiteFooterLink href={to(base, "more")}>Events</SiteFooterLink>
      </SiteFooterList>
    </SiteFooter>
  );
}

function MenuSearch() {
  const [query, setQuery] = useState("");
  const asked = query.trim().toLowerCase();
  const found = asked === "" ? [] : drinks.filter((drink) => `${drink.name} ${drink.note}`.toLowerCase().includes(asked));
  const status =
    asked === ""
      ? "Type a drink or a flavour."
      : found.length === 0
        ? `Nothing on the menu matches "${query.trim()}".`
        : `${found.length} of ${drinks.length} drinks match.`;

  return (
    <div className="max-w-md min-w-0">
      <SearchBar label="Search the menu" placeholder="Matcha, mango, coffee" value={query} onValueChange={setQuery} onSearch={setQuery} />
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {status}
      </p>
      {found.length > 0 ? (
        <ul className="mt-2 grid gap-1 text-sm">
          {found.map((drink) => (
            <li key={drink.slug}>
              {drink.name}, {drink.price.toLowerCase()}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ShopLanguages() {
  return (
    <div className="min-w-0">
      <LanguageSwitcher languages={languages} defaultValue="en" className="w-48" />
      <p className="mt-3 text-sm text-muted-foreground">Each language is written in itself. The shop site is in English today.</p>
    </div>
  );
}

/** Three real pages of the shop site, with the words the site uses for them. */
const stories = [
  { kind: "Story", title: "From Taiwan to Kolkata", about: "How we started, and where the logo comes from.", id: "story" },
  { kind: "Stores", title: "New Town is next", about: "Our second shop opens soon.", id: "more" },
  { kind: "Events", title: "We bring the counter to you", about: "50 to 200 cups for birthdays, weddings, fests and offices.", id: "more" },
] as const;

export function ShopStories({ base = "", titleAs = "h3" }: Placed & { titleAs?: "h2" | "h3" }) {
  return (
    <div className="grid gap-10 md:grid-cols-3">
      {stories.map((story) => (
        <ArticleCard key={story.title} titleAs={titleAs} meta={story.kind} title={story.title} description={story.about} href={to(base, story.id)} />
      ))}
    </div>
  );
}

function ImageFramePreview() {
  return (
    <ImageFrame
      frameClassName="max-w-xs"
      ratio="portrait"
      src={photo(thaiSunset.slug)}
      alt="Thai Sunset, a Thai milk tea over tapioca pearls"
      width={PHOTO_WIDTH}
      height={PHOTO_HEIGHT}
      loading="lazy"
      caption={`${thaiSunset.name}. ${thaiSunset.price}.`}
    />
  );
}

function ProductCardPreview() {
  return (
    <div className="grid max-w-2xl gap-6 sm:grid-cols-3">
      {drinks.slice(1, 4).map((drink) => (
        <DrinkCard key={drink.slug} drink={drink} />
      ))}
    </div>
  );
}

export const sectionPreviews = {
  hero: () => <ShopHero base={TEMPLATE} titleAs="h2" />,
  "anchor-links": () => <ShopAnchors base={TEMPLATE} />,
  "feature-list": () => <ShopFeatures base={TEMPLATE} titleAs="h3" />,
  "product-card": ProductCardPreview,
  carousel: () => <MenuShelf base={TEMPLATE} />,
  bento: () => <ShopBento base={TEMPLATE} />,
  quote: ShopQuote,
  "call-to-action": () => <ShopCallToAction base={TEMPLATE} />,
  "site-header": () => <ShopHeader base={TEMPLATE} />,
  "site-footer": () => <ShopFooter base={TEMPLATE} />,
  "search-bar": MenuSearch,
  "language-switcher": ShopLanguages,
  "article-card": () => <ShopStories base={TEMPLATE} />,
  "image-frame": ImageFramePreview,
} satisfies Partial<Record<ComponentSlug, () => JSX.Element>>;

const states: readonly MenuState[] = ["ready", "loading", "empty", "error"];
const isMenuState = (value: string): value is MenuState => states.some((state) => state === value);

/** A whole page built from the sections, for the Blend N Bubbles shop. */
export function ShopPage() {
  const [menuState, setMenuState] = useState<MenuState>("ready");

  return (
    // One main for the page. Inside it the shop's header and footer are not a second banner and footer for the docs site.
    <main id="top" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <p className="max-w-xl text-sm text-muted-foreground">
          A whole page built from the sections. Every word and price is from the Blend N Bubbles shop. There is also a{" "}
          <Link href="support/">support page</Link>.
        </p>
        <SegmentedControl
          label="State of the menu section"
          value={menuState}
          onValueChange={(next) => {
            if (isMenuState(next)) setMenuState(next);
          }}
        >
          <Segment value="ready">Ready</Segment>
          <Segment value="loading">Loading</Segment>
          <Segment value="empty">Empty</Segment>
          <Segment value="error">Error</Segment>
        </SegmentedControl>
      </div>

      <ShopHeader />
      <div>
        <ShopHero />
        <ShopAnchors />
        <section aria-label="What to expect" className="py-16">
          <ShopFeatures />
        </section>
        <section id="menu" aria-label="On the menu" className="scroll-mt-36 py-8">
          <MenuShelf state={menuState} onRetry={() => setMenuState("ready")} />
        </section>
        <section id="more" aria-labelledby="more-heading" className="scroll-mt-36 py-16">
          <h2 id="more-heading" className="mb-8 text-3xl font-semibold">
            Stores and events
          </h2>
          <ShopBento />
        </section>
        <section id="story" aria-label="Our story" className="scroll-mt-36 py-16">
          <ShopQuote />
        </section>
        <section aria-labelledby="questions-heading" className="py-16">
          <ShopQuestions />
        </section>
        <div id="visit" className="scroll-mt-36">
          <ShopCallToAction />
        </div>
        <section aria-labelledby="parts-heading" className="py-16">
          <h2 id="parts-heading" className="text-3xl font-semibold">
            Smaller parts
          </h2>
          <div className="mt-8 grid gap-12 md:grid-cols-2">
            <MenuSearch />
            <ShopLanguages />
          </div>
        </section>
      </div>
      <ShopFooter />
    </main>
  );
}
