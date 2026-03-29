import { type ChangeEvent } from "react";

export interface CurrencySelectProps {
  defaultCurrency: string;
  currenciesList: Array<string>;
  handleCurrency: (event: ChangeEvent<HTMLInputElement>) => void;
}

const CurrencySelect = (props: CurrencySelectProps) => {
  const { defaultCurrency = "", currenciesList = [], handleCurrency } = props;

  return (
    <div style={{width: "45%", display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <input
        data-testid="currency-input"
        type="text"
        list="currency-options"
        id="currency-choice"
        name="currency-choice"
        value={defaultCurrency}
        onChange={handleCurrency}
        placeholder="Search..."
        style={{
          width: "90%",
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "1.2rem",
        }}
      />
      <datalist id="currency-options" data-testid={"currency-options"}>
        {currenciesList.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>
    </div>
  );
};

export default CurrencySelect;
