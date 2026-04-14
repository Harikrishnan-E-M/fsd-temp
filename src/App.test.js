import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders inventory heading", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /inventory management/i });
  expect(heading).toBeInTheDocument();
});
