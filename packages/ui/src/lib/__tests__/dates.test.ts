import { describe, expect, it } from "vitest";
import { addDays, addMonths, clampIso, dayLimits, monthGrid, parseIso, startOfMonth, toIso, validIso } from "../dates";

describe("parseIso", () => {
  it("reads a real day", () => {
    expect(parseIso("2026-12-21")).toEqual({ year: 2026, month: 12, day: 21 });
    expect(parseIso("2028-02-29")).toEqual({ year: 2028, month: 2, day: 29 });
  });

  it.each(["2026-02-30", "2026-13-01", "2026-00-10", "2026-1-5", "21/12/2026", "", "today", "2026-12-21T10:00:00Z"])(
    "refuses %j",
    (value) => {
      expect(parseIso(value)).toBeUndefined();
      expect(validIso(value)).toBeUndefined();
    },
  );

  it("refuses a missing value", () => {
    expect(parseIso(undefined)).toBeUndefined();
  });
});

describe("date steps", () => {
  it("writes a day back with leading zeros", () => {
    expect(toIso({ year: 2026, month: 3, day: 5 })).toBe("2026-03-05");
  });

  it("crosses months and years by day", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2026-12-21", 7)).toBe("2026-12-28");
  });

  it("keeps the day when stepping by month, or takes the last day there is", () => {
    expect(addMonths("2026-12-15", 1)).toBe("2027-01-15");
    expect(addMonths("2026-01-15", -1)).toBe("2025-12-15");
    expect(addMonths("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonths("2028-02-29", 12)).toBe("2029-02-28");
  });

  it("finds the first of the month", () => {
    expect(startOfMonth("2026-12-21")).toBe("2026-12-01");
  });

  it("keeps a day inside its limits", () => {
    expect(clampIso("2026-12-21", "2026-12-24", undefined)).toBe("2026-12-24");
    expect(clampIso("2026-12-21", undefined, "2026-12-10")).toBe("2026-12-10");
    expect(clampIso("2026-12-21", "2026-12-01", "2026-12-31")).toBe("2026-12-21");
    expect(clampIso("2026-12-21", "not a date", "2026-12-31")).toBe("2026-12-21");
  });

  it("ignores a last day that comes before the first", () => {
    expect(dayLimits("2026-12-20", "2026-12-01")).toEqual({ first: "2026-12-20", last: undefined });
    expect(clampIso("2026-12-25", "2026-12-20", "2026-12-01")).toBe("2026-12-25");
  });

  it("stays put when a step would leave the years it can write", () => {
    expect(addDays("9999-12-31", 1)).toBe("9999-12-31");
    expect(addDays("0000-01-01", -1)).toBe("0000-01-01");
    expect(addMonths("9999-12-15", 1)).toBe("9999-12-15");
    expect(addMonths("0000-01-15", -1)).toBe("0000-01-15");
    expect(addDays("2026-12-21", 1e12)).toBe("2026-12-21");
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, 0.5])("stays put for a step of %s", (amount) => {
    expect(addDays("2026-12-21", amount)).toBe("2026-12-21");
    expect(addMonths("2026-12-21", amount)).toBe("2026-12-21");
  });

  it("knows the century rule for leap years", () => {
    expect(parseIso("1900-02-29")).toBeUndefined();
    expect(parseIso("2000-02-29")).toEqual({ year: 2000, month: 2, day: 29 });
  });
});

describe("monthGrid", () => {
  it("lays December 2026 out from Monday, starting on a Tuesday", () => {
    const weeks = monthGrid(2026, 12, 1);
    expect(weeks[0]).toEqual([null, "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"]);
    expect(weeks.every((week) => week.length === 7)).toBe(true);
    expect(weeks.flat().filter(Boolean)).toHaveLength(31);
    expect(weeks.at(-1)).toContain("2026-12-31");
  });

  it("can start the week on Sunday", () => {
    expect(monthGrid(2026, 12, 0)[0]?.slice(0, 3)).toEqual([null, null, "2026-12-01"]);
  });

  it("gives February of a leap year 29 days", () => {
    expect(monthGrid(2028, 2, 1).flat().filter(Boolean)).toHaveLength(29);
  });
});
