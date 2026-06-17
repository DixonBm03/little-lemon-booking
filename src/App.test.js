import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Little Lemon website", () => {
  render(<App />);
  expect(screen.getAllByText(/Little Lemon/i).length).toBeGreaterThan(0);
});