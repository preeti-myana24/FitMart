import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Stars from "./Stars";

describe("Stars", () => {
  it("renders five star icons", () => {
    const { container } = render(<Stars rating={3.5} />);

    const stars = container.querySelectorAll("svg");

    expect(stars.length).toBe(5);
  });
});