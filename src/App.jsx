import { useState } from "react";
import InputBox from "./components/InputBox.jsx";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-full h-screen flex flex-nowrap justify-center items-center bg-cover bg-no-repeat bg-center "
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/29769669/pexels-photo-29769669.jpeg?_gl=1*16iatdl*_ga*ODE1NDkxOTQxLjE3NzA0NTczMDk.*_ga_8JE65Q40S6*czE3OTgxMDk5NzYkbzckZzEkdDE3OTgxMDk5NzckajU5JGwwJGgw')`,
      }}
    >
      <div className="bg-amber-500  w-2/3 min-h-screen bg-cover bg-no-repeat bg-center " style={{backgroundImage:`url('https://img.magnific.com/premium-photo/golden-black-rounded-indian-rupee-coin-isolated-shiny-golden-glow-background-3d-illustration_394271-25756.jpg')`}}>hi</div>
      <div className="w-2/3">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30 ">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => {
                  setFrom(currency);
                }}
                onAmountChange={(amount) => {
                  setAmount(amount);
                }}
                currencySelected={from}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => {
                  setTo(currency);
                }}
                onAmountChange={(amount) => {
                  setAmount(amount);
                }}
                currencySelected={to}
                amountDisable="true"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              Convert
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
