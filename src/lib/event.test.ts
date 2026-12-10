import { describe, expect, it } from "vitest";
import { EVENT_RELEASE, getCountdown } from "./event";

describe("fictional event release", () => {
  it("launches on February 20, 2027 in Brasília", () => {
    expect(EVENT_RELEASE).toBe("2027-02-20T00:00:00-03:00");
    expect(getCountdown(Date.parse("2027-02-19T00:00:00-03:00"))).toEqual({
      days: 1,
      hours: 0,
      minutes: 0,
      seconds: 0,
      released: false,
    });
  });
  it("never counts below zero after release", () => {
    expect(getCountdown(Date.parse("2027-02-21T03:00:00Z"))).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      released: true,
    });
  });
});
