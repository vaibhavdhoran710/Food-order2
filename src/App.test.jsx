import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

describe("App", () => {
  it("renders the Home page with expected content", () => {
    render(<App />);

    expect(screen.getByText(/Favourite Food/i)).toBeInTheDocument();
    expect(screen.getByText(/Food Zone/i)).toBeInTheDocument();
  });
});
