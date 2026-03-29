import { render, screen } from "@testing-library/react";
import CurrencySelect, { type CurrencySelectProps } from "./CurrencySelect";
import currenciesData from "../data/currences.json";

const defaultProps: CurrencySelectProps = {
  defaultCurrency: "USD",
  currenciesList: [],
  handleCurrency: vi.fn(),
};

test("render currency select component with blank list", () => {
  render(<CurrencySelect {...defaultProps} />);
  const input = screen.getByTestId("currency-input");
  expect(input).toBeInTheDocument();
  const datalist = screen.getByTestId("currency-options");
  expect(datalist).toBeInTheDocument();
  //   expect(datalist).toBeEmptyDOMElement();
  expect(datalist.children).toHaveLength(0);
});

test("currency select input test", async () => {
  render(<CurrencySelect {...defaultProps} />);
  const input = screen.getByTestId("currency-input");
  expect(input).toHaveValue("USD");
});

test("test option with currencies list", () => {
  const currenciesList = Object.keys(currenciesData);
  render(
    <CurrencySelect
      {...{ ...defaultProps, currenciesList: Object.keys(currenciesData) }}
    />,
  );
  const options = screen.getAllByRole("option", { hidden: true });
  expect(options).toHaveLength(currenciesList.length);
});
