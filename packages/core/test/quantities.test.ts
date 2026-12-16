import { describe, expect, it } from "vitest";
import { checkAllArithmetic, checkArithmetic, largestStorage, parseQuantities } from "../src/index";

describe("parseQuantities", () => {
  it("reads sizes, rates and counts into base units", () => {
    const q = parseQuantities("We expect 10M users, 5 GB/day of writes and 2k QPS at peak, with 200 ms latency.");
    const by = (raw: string) => q.find((x) => x.raw.startsWith(raw))!;
    expect(by("10M")).toMatchObject({ value: 10e6, dim: "count" });
    expect(by("5 GB")).toMatchObject({ dim: "rate" });
    expect(by("5 GB").value).toBeCloseTo(5e9 / 86400, 0);
    expect(by("2k")).toMatchObject({ value: 2000, dim: "rate" });
    expect(by("200 ms")).toMatchObject({ value: 0.2, dim: "time" });
  });

  it("skips bare numbers and unknown words", () => {
    expect(parseQuantities("We have 3 options and 42 reasons")).toEqual([]);
  });

  it("handles thousands separators and binary units", () => {
    expect(parseQuantities("1,500 users")[0].value).toBe(1500);
    expect(parseQuantities("4 GiB")[0].value).toBe(4 * 1024 ** 3);
  });

  it("finds the largest storage figure", () => {
    expect(largestStorage("500 GB now, 2 TB in five years")).toBe(2e12);
    expect(largestStorage("nothing here")).toBe(0);
  });
});

describe("checkArithmetic", () => {
  it("accepts correct arithmetic, including rounded answers", () => {
    expect(checkArithmetic("10M x 500 bytes = 5 GB")?.status).toBe("ok");
    expect(checkArithmetic("10M × 500 bytes = 5 GB")?.status).toBe("ok");
    expect(checkArithmetic("10M/day = 115 QPS")?.status).toBe("ok");
    expect(checkArithmetic("100M / 86400 = 1157 QPS")?.status).toBe("ok");
  });

  it("flags wrong arithmetic with what the answer should be", () => {
    const v = checkArithmetic("10M x 500 bytes = 50 GB");
    expect(v?.status).toBe("wrong");
    expect(v && v.status === "wrong" && v.message).toMatch(/5 GB/);
    expect(checkArithmetic("10M/day = 1150 QPS")?.status).toBe("wrong");
    const perDay = checkArithmetic("10M x 500 bytes = 50 GB per day");
    expect(perDay?.status).toBe("wrong");
    expect(perDay && perDay.status === "wrong" && perDay.message).toMatch(/about 5 GB per day, not 50 GB per day/);
    expect(checkArithmetic("10M x 500 bytes = 5 GB per day")?.status).toBe("ok");
  });

  it("returns null for anything it cannot check, never a false 'wrong'", () => {
    expect(checkArithmetic("we need a lot of storage")).toBeNull();
    expect(checkArithmetic("DAU = 10M users")).toBeNull();
    expect(checkArithmetic("peak is about 3x average = 6k QPS")).toBeNull();
    expect(checkArithmetic("")).toBeNull();
  });

  it("checks every line of a section", () => {
    const text = "writes: 10M x 500 bytes = 5 GB\nnote\nreads: 10M x 500 bytes = 50 GB";
    expect(checkAllArithmetic(text).map((v) => v.status)).toEqual(["ok", "wrong"]);
  });
});
