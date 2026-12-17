import React from "react";
import { useState } from "react";
import { convertConverter } from "../utils/conversionUtils";

function CurrencyConverter() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rate, setRate] = useState(83);
  const [result, setResult] = useState(null);

  function handleConvert() {
    const value = Number(amount);

    if (amount.trim() === "" || !Number.isFinite(value) || value < 0) {
      setResult("Enter a valid amount");
      return;
    }

    const converted = convertConverter(value, rate);
    setResult(converted.toFixed(2));
  }

  function handleSwap() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setRate(1 / rate);
    setResult(null);
  }

  return (
    <div>
      <h2>Currency Calculator</h2>

      <label>Amount</label>
      <input
        type="number"
        min="0"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div>
        <label>From</label>
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      <div>
        <label>To</label>
        <select
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      <button onClick={handleSwap}>Swap</button>
      <button onClick={handleConvert}>Convert</button>

      {result !== null && (
        <h3>
          {typeof result === "number" ? result : result}
          {typeof result === "string" && result === "Enter a valid amount"
            ? ""
            : ` ${toCurrency}`}
        </h3>
      )}

      <p>Example rate: 1 USD = 83 INR</p>
    </div>
  );
}

export default CurrencyConverter;