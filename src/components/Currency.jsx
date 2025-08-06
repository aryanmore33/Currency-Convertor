import React from 'react';

const Currency = ({
  placeholder,
  amount = 0,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisabled = false,
  currencyDisabled = false,
}) => {
  return (
    <div className='bg-white p-6 rounded-lg shadow-lg w-lg flex'>
      <div>
        <p className='text-gray-400 text-lg'>{placeholder}</p>
        <input
          type="number"
          className='border-2 outline-none my-3 border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:border-blue-500'
          placeholder='Enter amount'
          disabled={amountDisabled}
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>

      <div className='ml-auto'>
        <p className='text-gray-400 text-lg'>Currency type :</p>
        <select
          className='border-2 my-3 border-gray-300 rounded-lg p-2 w-full outline-none focus:border-blue-500'
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisabled}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Currency;
