"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  EmptyState,
  Feature,
  FeatureList,
  Hero,
  Link,
  SearchBar,
} from "@impravin22/ui";
import { useRef, useState } from "react";
import { matchQuestions, questions } from "@/lib/shop";
import { ShopCallToAction, ShopFooter, ShopHeader, ShopStories } from "./section-previews";

/** From here the shop's links go to its page, one level up. */
const SHOP = "../";
const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=Blend+N+Bubbles+Barrackpore";

function Answers({ asked, onClear }: { asked: string; onClear: () => void }) {
  const found = matchQuestions(asked);

  return (
    <>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {asked === "" ? `${questions.length} questions.` : `${found.length} of ${questions.length} questions match.`}
      </p>
      {found.length === 0 ? (
        <EmptyState className="mt-6" title="No question matches" description="Try fewer words, or another one, such as open, delivery or events.">
          <Button variant="outline" onClick={onClear}>
            Show every question
          </Button>
        </EmptyState>
      ) : (
        <Accordion className="mt-6">
          {found.map((question) => (
            <AccordionItem key={question.ask} value={question.ask}>
              <AccordionTrigger>{question.ask}</AccordionTrigger>
              <AccordionPanel>{question.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </>
  );
}

/** A help page built from the sections, for the Blend N Bubbles shop. */
export function SupportPage() {
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);

  // The button that clears the search goes away with the empty state, so focus goes back to the field.
  const clear = () => {
    setQuery("");
    field.current?.focus();
  };

  return (
    // One main for the page. Inside it the shop's header and footer are not a second banner and footer for the docs site.
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <p className="max-w-xl py-6 text-sm text-muted-foreground">
        A help page built from the sections. Every answer is from the Blend N Bubbles shop. There is also a <Link href="../">shop page</Link>.
      </p>

      <ShopHeader base={SHOP} />
      <Hero title="How can we help?" description="Answers to what people ask before they come, and where to find us." />

      <section aria-label="Ways to reach a drink" className="pb-16">
        <FeatureList>
          <Feature
            title="Visit the shop"
            description="Shop 6, 68/16 Feeder Road, Barrackpore. Open every day from 12 noon to 10 pm."
            actions={<Link href={DIRECTIONS}>Get directions</Link>}
          />
          <Feature title="Have it delivered" description="Order on Zomato, Swiggy, Ownly or Toing." actions={<Link href={`${SHOP}#menu`}>See the menu</Link>} />
          <Feature
            title="Plan an event"
            description="We bring the counter to you, with 50 to 200 cups for birthdays, weddings, fests and offices."
            actions={<Link href={`${SHOP}#more`}>See stores and events</Link>}
          />
        </FeatureList>
      </section>

      <section aria-labelledby="questions-heading" className="grid gap-8 py-16 lg:grid-cols-12">
        <h2 id="questions-heading" className="min-w-0 text-3xl font-semibold lg:col-span-4">
          Questions people ask
        </h2>
        <div className="min-w-0 lg:col-span-8">
          <SearchBar
            label="Search the questions"
            placeholder="Open, delivery, events"
            value={query}
            onValueChange={setQuery}
            onSearch={setQuery}
            inputProps={{ ref: field }}
          />
          <Answers asked={query.trim()} onClear={clear} />
        </div>
      </section>

      <section aria-labelledby="stories-heading" className="py-16">
        <h2 id="stories-heading" className="mb-8 text-3xl font-semibold">
          More from the shop
        </h2>
        <ShopStories base={SHOP} />
      </section>

      <ShopCallToAction base={SHOP} />
      <ShopFooter base={SHOP} />
    </main>
  );
}
