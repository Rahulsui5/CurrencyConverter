import { useState } from "react";
import "./App.css";
import InputCur from "./component/InputCur";
import useCurrencyInfor from "./hook/useCurrencyInfor";

function App() {
  const [amount, setamount] = useState(0);
  const [convertedamount, setconvertedamount] = useState(0);
  const [to, setto] = useState("inr");
  const [from, setFrom] = useState("usd");

  const currencyInfor = useCurrencyInfor(from);
  const options = Object.keys(currencyInfor);
  const convert=()=>{
    setconvertedamount(amount*currencyInfor[to])
  }

  const swapcurrency=()=>{
    setFrom(to)
    setto(from)
    setconvertedamount(amount)
    setamount(convertedamount)
  }
  return (
    <>
      <div
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg')",
        }}
        className="h-screen w-screen bg-cover flex justify-center items-center"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <div className="w-full max-w-md sm:w-[500px] p-5 m-5 backdrop-blur-sm border rounded-md">
            <div>
              <InputCur
                label="From"
                amount={amount}
                options={options}
                onAmountChange={(amount)=>{setamount(amount)}}
                onCurrencyChange={(from)=>{setFrom(from)}}
                selectcurrency={from}
              />
            </div>
            <div onClick={swapcurrency} className="w-full relative h-0.5">
              <button className="left-1/2 -translate-x-1/2 -translate-y-1/2 absolute  bg-blue-600 px-1.5 py-0.5 border-2 border-white text-white rounded-md  text-center">
                SWAP
              </button>
            </div>
            <div>
              <InputCur
                label="To"
                options={options}
                amount={convertedamount}
                onCurrencyChange={(to)=>{setto(to)}}
                selectcurrency={to}
                disable
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 p-2 mt-3 text-white rounded-md w-full text-center"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;
