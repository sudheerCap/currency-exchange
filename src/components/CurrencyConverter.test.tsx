import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CurrencyConverter from "./CurrencyConverter";

test('test currency converter', () => {
    render(<CurrencyConverter />)
    const currencyConverter = screen.getByTestId('currency-converter');
    expect(currencyConverter).toBeInTheDocument();
    const heading = screen.getByRole('heading')
    expect(heading).toHaveTextContent("Currency Converter")
});

test('test input amount type', async () => {
    const users = userEvent.setup();
    render(<CurrencyConverter />);
    const amountInput = screen.getByTestId('amountInput');
    await users.clear(amountInput)
    await users.type(amountInput, '100');
    expect(amountInput).toHaveValue(100);
});

test('test to handle convert button', async () => {
    const user = userEvent.setup();
    render(<CurrencyConverter />);
    const button = screen.getByTestId('handleConvert');
    await user.click(button);
    const countdowntimer = screen.getByTestId('countdowntimer');
    expect(countdowntimer).toBeInTheDocument()
})