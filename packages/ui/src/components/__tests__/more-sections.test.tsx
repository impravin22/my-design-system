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

  it("lets a button inside it take its own click", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<ArticleCard title="Our story" href="#story" description={<Button onClick={onSave}>Save</Button>} />);
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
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

  it("is not a figure without a caption, and can be decoration", () => {
    const { container } = render(<ImageFrame src="/thai.webp" alt="" />);
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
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
