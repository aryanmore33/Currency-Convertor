import { useState } from 'react';
import Currency from './components/currency';
import useCurrency from './hooks/useCurrency';
import './App.css';

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyData = useCurrency(from);
  const options = currencyData ? Object.keys(currencyData) : [];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    if (currencyData && currencyData[to]) {
      setConvertedAmount(amount * currencyData[to]);
    } else {
      alert("Currency data not available");
    }
  };

  return (
    <div className="bg-black h-screen bg-[url(https://img.freepik.com/premium-vector/global-currency-background_115579-800.jpg)] flex items-center justify-center flex-col">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          convert();
        }}
      >
        <div className='flex flex-col items-center justify-center mt-10 bg-slate-500/50 p-10 rounded-lg shadow-lg border-2 border-sky-300'>
          <h1 className='text-5xl text-sky-100 font-semibold mb-10'>Currency Converter</h1>

          <Currency
            placeholder="From:"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setFrom(currency)}
            onAmountChange={(amount) => setAmount(amount)}
            selectCurrency={from}
          />

          <button
            type="button"
            className='max-w-lg text-xl px-4 py-2 my-2 bg-sky-400 text-white rounded-lg shadow-lg hover:bg-sky-200 hover:text-black'
            onClick={swap}
          >
            SWAP
          </button>

          <Currency
            placeholder="To:"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}
            amountDisabled={true}
          />

          <br />
          <button
            type="submit"
            className='bg-blue-600 p-3 text-xl text-white hover:bg-blue-800 rounded-lg shadow-lg w-lg'
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
