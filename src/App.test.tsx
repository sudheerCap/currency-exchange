import { render, screen } from "@testing-library/react";
import App from "./App";

test("test app component", () => {
  render(<App />);
  const heading = screen.getByRole("heading");
  console.log(heading);
  
  expect(heading).toBeInTheDocument();
});
