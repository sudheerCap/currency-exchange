import { render, screen } from "@testing-library/react";
import CountdownTimer, { type CountdownProps } from "./CountDownTimer";
const defaultProps: CountdownProps = {
  initialSeconds: 60,
  amount: 10,
  fromCurrency: "INR",
  convertedAmount: "93",
  toCurrency: "USD",
};

test("countdown timer test with zero seconds", () => {
  render(<CountdownTimer {...{...defaultProps, initialSeconds: 0,  setConverted: vi.fn()}} />);
  const heading = screen.getByRole("heading");
  expect(heading).toBeInTheDocument();
});

test("countdown timer test", () => {
  render(<CountdownTimer {...defaultProps} />);
  const heading = screen.getByRole("heading");
  expect(heading).toBeInTheDocument();
  expect(heading).toHaveTextContent("Expires In: 01:00");
  screen.debug();
});
