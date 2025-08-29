import React from "react";
const InputCur = ({
  label,
  disable=false,
  onAmountChange,
  options=[],
  amount,
  selectcurrency,
  onCurrencyChange
}) => {
  return (
    <div>
      <div className="rounded-md bg-yellow-50 w-full h-20 px-2">
        <div className="flex my-1 text-gray-400 justify-between items-center py-1.5">
          <label htmlFor={label}>{label}</label>
          <label>Currency Type</label>
        </div>
        <div className="flex mt-2 justify-between items-end">
          <input value={amount} type="number" onChange={(e)=>{onAmountChange && onAmountChange(Number(e.target.value))}} name="" id="" disabled={disable} className=" outline-none  bg-transparent  w-40" />
          
          <select name="" value={selectcurrency}  onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)} className="bg-white outline-none rounded-md">
            {options.map((currency)=>(
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
export default InputCur;