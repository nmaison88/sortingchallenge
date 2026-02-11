import { sort } from "./index";

import sinon from "sinon";

const sandbox = sinon.createSandbox();

sandbox.stub(console, "log");

describe("sort function", () => {
  afterEach(() => {
    sandbox.restore();
  });

  it("should not consider volume < 1000000 as bulky", () => {
    expect(sort(100, 50, 40, 10)).toBe("STANDARD");
  });

  it("should return STANDARD for normal packages", () => {
    expect(sort(10, 10, 10, 10)).toBe("STANDARD");
  });

  it("should return SPECIAL for heavy but not large packages", () => {
    expect(sort(10, 10, 10, 25)).toBe("SPECIAL");
  });

  it("should return SPECIAL for large but not heavy packages (volume >= 1000000)", () => {
    expect(sort(100, 100, 100, 10)).toBe("SPECIAL");
  });

  it("should return SPECIAL for large but not heavy packages (dimension >= 150)", () => {
    expect(sort(150, 10, 10, 10)).toBe("SPECIAL");
    expect(sort(10, 150, 10, 10)).toBe("SPECIAL");
    expect(sort(10, 10, 150, 10)).toBe("SPECIAL");
  });

  it("should return REJECTED for packages that are both large and heavy", () => {
    expect(sort(150, 100, 100, 25)).toBe("REJECTED");
    expect(sort(100, 100, 100, 25)).toBe("REJECTED");
  });

  it("should handle fractional inputs by flooring them", () => {
    expect(sort(10.9, 10.9, 10.9, 10.9)).toBe("STANDARD");
    expect(sort(149.9, 10, 10, 10)).toBe("STANDARD");
    expect(sort(150.1, 10, 10, 10)).toBe("SPECIAL");
  });
});