import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArticleCard } from "../article-card";
import { Button } from "../button";
import { ImageFrame } from "../image-frame";

afterEach(() => {
  cleanup();
});

/** The nearest element, from this one upwards, whose class list has the given text in it. */
function wrapperWith(element: Element, text: string): Element | null {
  for (let node: Element | null = element; node !== null; node = node.parentElement) {
    if ((node.getAttribute("class") ?? "").includes(text)) return node;
  }
  return null;
}

describe("ArticleCard", () => {
  it("is an article with a headline, a line above it and a sentence below", () => {
    render(<ArticleCard meta="Story" title="From Taiwan to Kolkata" description="How we started." media={<img src="/s.webp" alt="" />} />);
    const card = screen.getByRole("article");
    expect(within(card).getByRole("heading", { level: 3, name: "From Taiwan to Kolkata" })).toBeInTheDocument();
    expect(within(card).getByText("Story")).toBeInTheDocument();
    expect(within(card).getByText("How we started.")).toBeInTheDocument();
    expect(within(card).queryByRole("link")).not.toBeInTheDocument();
  });

  it("links its headline when it has somewhere to go, at the level the page needs", () => {
    render(
      <>
        <ArticleCard title="New Town is next" href="/stores/new-town" titleAs="h2" />
        <ArticleCard title="Events" render={<a href="/events" data-router="yes" />} />
      </>,
    );
    expect(within(screen.getByRole("heading", { level: 2 })).getByRole("link", { name: "New Town is next" })).toHaveAttribute("href", "/stores/new-town");
    expect(screen.getByRole("link", { name: "Events" })).toHaveAttribute("data-router", "yes");
  });

  it("lifts a button in any slot above the link that covers the card", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(
      <ArticleCard
        title="Our story"
        href="#story"
        meta={<Button>Share</Button>}
        description={<Button onClick={onSave}>Save</Button>}
        media={
          <div>
            <img src="/s.webp" alt="" />
            <Button>Play</Button>
          </div>
        }
      />,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
    // jsdom does no hit-testing, so the classes that do the lifting are checked by name.
    for (const name of ["Share", "Save", "Play"]) {
      expect(wrapperWith(screen.getByRole("button", { name }), "[&_button]:z-10")).not.toBeNull();
    }
  });

  it("leaves an image frame its own shape, and takes an id and a class", () => {
    render(
      <ArticleCard
        id="story-card"
        className="max-w-sm"
        title="Our story"
        media={<ImageFrame src="/s.webp" alt="The first shop" ratio="portrait" />}
      />,
    );
    const card = screen.getByRole("article");
    expect(card).toHaveAttribute("id", "story-card");
    expect(card).toHaveClass("max-w-sm", "relative");
    // The card only crops a bare img. The frame marks its own picture, which the card's rule leaves out.
    const picture = screen.getByRole("img", { name: "The first shop" });
    expect(picture).toHaveAttribute("data-slot", "image-frame-image");
    expect(picture).toHaveClass("aspect-[4/5]");
    expect(wrapperWith(picture, "[&_img:not([data-slot])]:aspect-[3/2]")).not.toBeNull();
  });

  it("shows nothing for a slot that is only spaces", () => {
    render(<ArticleCard title="Our story" meta="   " description="" />);
    expect(screen.getByRole("article").children).toHaveLength(1);
  });
});

describe("ImageFrame", () => {
  it("is a figure with its caption, and passes the rest to the picture", () => {
    render(<ImageFrame src="/thai.webp" alt="Thai Sunset" caption="On the menu at ₹179 iced." width={600} height={750} loading="lazy" ratio="portrait" />);
    const figure = screen.getByRole("figure");
    const picture = within(figure).getByRole("img", { name: "Thai Sunset" });
    expect(picture).toHaveAttribute("src", "/thai.webp");
    expect(picture).toHaveAttribute("width", "600");
    expect(picture).toHaveAttribute("loading", "lazy");
    expect(within(figure).getByText("On the menu at ₹179 iced.").tagName).toBe("FIGCAPTION");
  });

  it("is not a figure without a caption, or with one that is only spaces, and can be decoration", () => {
    const { container } = render(
      <>
        <ImageFrame src="/thai.webp" alt="" />
        <ImageFrame src="/kiwi.webp" alt="" caption="  " />
      </>,
    );
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("puts className on the frame and imageClassName on the picture, in the shape asked for", () => {
    render(<ImageFrame src="/thai.webp" alt="Thai Sunset" ratio="wide" className="max-w-xs" imageClassName="rounded-none" />);
    const picture = screen.getByRole("img", { name: "Thai Sunset" });
    expect(picture).toHaveClass("aspect-video", "rounded-none");
    expect(picture).not.toHaveClass("rounded-lg", "max-w-xs");
    expect(picture.parentElement).toHaveClass("max-w-xs");
    expect(picture.parentElement).toHaveAttribute("data-slot", "image-frame");
  });

  it("keeps the alt and the src it was given, whatever else is passed", () => {
    const extra = { alt: "wrong", src: "/wrong.webp" } as object;
    render(<ImageFrame {...extra} src="/thai.webp" alt="Thai Sunset" />);
    const picture = screen.getByRole("img", { name: "Thai Sunset" });
    expect(picture).toHaveAttribute("src", "/thai.webp");
  });
});

describe("article card and image frame", () => {
  it("have no accessibility violations together", async () => {
    const { container } = render(
      <main>
        <h1>From the shop</h1>
        <ArticleCard titleAs="h2" meta="Story" title="From Taiwan to Kolkata" description="How we started." href="/story" />
        <ImageFrame src="/thai.webp" alt="Thai Sunset" caption="On the menu." />
      </main>,
    );
    expect(await axe(container, { rules: { "color-contrast": { enabled: false } } })).toHaveNoViolations();
  });
});
