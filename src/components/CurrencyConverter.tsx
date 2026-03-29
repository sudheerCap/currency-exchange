import { useEffect, useState } from "react";
import CurrencySelect from "./CurrencySelect";
import CountdownTimer from "./CountDownTimer";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState<number>(1);
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [convertedAmount, setConvertedAmount] = useState<string>("0");
  const [isConverted, setConverted] = useState<boolean>(false);

  // Fetch supported currencies on mount
  useEffect(() => {
    fetch("https://openexchangerates.org/api/currencies.json")
      .then((res) => res.json())
      .then((data) => setCurrencies(Object.keys(data)));
  }, []);

  // Fetch exchange rate whenever currencies change
  useEffect(() => {
    setConverted(false);
    if (fromCurrency === toCurrency) {
      setExchangeRate(1);
      return;
    }

    fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
      .then((res) => res.json())
      .then((data) => setExchangeRate(data.rates[toCurrency]));
  }, [fromCurrency, toCurrency]);

  // Update converted amount when rate or input changes
  // useEffect(() => {
  //   setConvertedAmount((amount * exchangeRate).toFixed(2));
  // }, [amount, exchangeRate]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleConvert = () => {
    setConverted(true);
    setConvertedAmount((amount * exchangeRate).toFixed(2));
  };

  return (
    <div data-testid="currency-converter" style={{display: 'flex', flexDirection: "column", justifyContent: 'center', alignItems: 'center'}}>
      <h2>Currency Converter</h2>
      <div>
        <input
          data-testid="amountInput"
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ padding: "8px", fontSize: "1.2rem" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          // width: "90%",
          justifyContent: 'center',
          marginTop: '20px'
        }}
      >
        <CurrencySelect
          defaultCurrency={fromCurrency}
          currenciesList={currencies}
          handleCurrency={(e) => setFromCurrency(e.target.value)}
        />
        <button
          onClick={handleSwap}
          style={{
            cursor: "pointer",
            fontSize: "1.2rem",
            padding: "8px",
            width: "5%",
          }}
        >
          ⇄
        </button>
        <CurrencySelect
          defaultCurrency={toCurrency}
          currenciesList={currencies}
          handleCurrency={(e) => setToCurrency(e.target.value)}
        />
      </div>

      {isConverted && (
        <CountdownTimer
          initialSeconds={60}
          amount={amount}
          convertedAmount={convertedAmount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          setConverted={setConverted}
        />
      )}
      <div>
        <button
          data-testid="handleConvert"
          onClick={handleConvert}
          style={{ fontSize: "1.5rem", marginTop: "20px" }}
        >
          Convert
        </button>
      </div>
    </div>
  );
};

export default CurrencyConverter;
