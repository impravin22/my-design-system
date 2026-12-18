import { describe, expect, it } from "vitest";
import { matchQuestions, questions } from "./shop";

const asked = (query: string) => matchQuestions(query).map((question) => question.ask);

describe("matchQuestions", () => {
  it("gives every question when nothing is typed, or only spaces and commas", () => {
    expect(matchQuestions("")).toBe(questions);
    expect(matchQuestions("  ,  , ")).toBe(questions);
  });

  it("finds a word in the question or in its answer, whatever its case", () => {
    expect(asked("open")).toEqual(["When are you open?", "Is New Town open yet?"]);
    expect(asked("ZOMATO")).toEqual(["Can I have it delivered?"]);
  });

  it("needs every word, in any order, with commas counted as spaces", () => {
    expect(asked("open, new town")).toEqual(["Is New Town open yet?"]);
    expect(asked("cups events")).toEqual(["Do you serve events?"]);
    expect(asked("open,delivered")).toEqual([]);
  });

  it("gives nothing when a word is not there", () => {
    expect(asked("zzz")).toEqual([]);
    expect(asked("open zzz")).toEqual([]);
  });

  it("reads what is typed as plain text, not as a pattern", () => {
    expect(asked(".*")).toEqual([]);
    expect(asked("(")).toEqual([]);
    expect(asked("68/16")).toEqual(["Where is the shop?"]);
  });

  it("copes with a very long search", () => {
    expect(asked("open ".repeat(5000))).toEqual(["When are you open?", "Is New Town open yet?"]);
  });
});
