import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("App", () => {
  it("renders the template value proposition", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /从业务代码开始/,
      }),
    ).toBeInTheDocument();
  });
});
