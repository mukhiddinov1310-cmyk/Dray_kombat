import React, { useEffect, useState } from 'react'
import MiniCoin from "../src/assets/miniCoin.png"
import Coin from "../src/assets/Coin.png"
import Mouse from "../src/assets/mouse.png"
import Flash from "../src/assets/Flash.png"
import Union from "../src/assets/Union.png"
import Bolta from "../src/assets/bolta.png"
import Peoples from "../src/assets/Peoples.png"
import tanga from "../src/assets/tanga.png"
import tillatanga from "../src/assets/tillatanga.png"

const App = () => {

  let [count, setCount] = useState(0);
  let [amount, setAmount] = useState(1);
  let [finish, setFinish] = useState(100);
  let [limit, setLimit] = useState(100);
  let [balance, setBalance] = useState(100);

  const birgaOshir = () => {
    if(count >= finish){
      setAmount(amount * 2)
      setFinish(finish * 3)
    }

    if(balance > 0){
        setCount(count + amount);
        setBalance(balance - 1)

    }

    setCount(count + amount)
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setBalance((prevBalance) =>{
        if (prevBalance <limit) {
          return prevBalance + 1;
        }
      })
    }, 1000);
    return () => clearInterval(timer);
  }, [limit] );

  return (
    <>
 
      <header className='flex justify-around mt-6.25'>
          <div className='flex flex-col bg-[#32363C] rounded-[10px] w-29.25 h-12. text-center '>
              <div className='flex flex-col items-center '>
                <p className='font-medium text-[11px] text-[#F79841]'>Earn per tap</p>
                <p className='flex items-center font-medium text-[11px] text-white'>
                  <img src={MiniCoin} alt="" /> +{amount}
                </p>
              </div>
          </div>

          <div className='flex flex-col bg-[#32363C] rounded-[10px] w-29.25 h-12. text-center '>
            <div className='flex flex-col items-center '>
              <p className='font-medium text-[11px] text-[#6F72E2]'>Coins to level up</p>
              <p className='font-medium text-[11px] text-white'>
                {finish - count}
              </p>
            </div>
          </div>

          <div className='flex flex-col bg-[#32363C] rounded-[10px] w-29.25 h-12. text-center '>
            <div className='flex flex-col items-center '>
              <p className='font-medium text-[11px] text-[#84CB69]'>Profit per hour</p>
              <p className='flex items-center font-medium text-[11px] text-white'>
                <img src={MiniCoin} alt="" /> +{amount * 3600}
              </p>
            </div>
          </div>
      </header>


      <main>

        <section className='mt-6 flex flex-col items-center justify-center'>

          <h1 className='flex items-center font-bold text-white text-[40px]'>
            <img src={Coin} alt="" /> {count}
          </h1>

          <div 
            onClick={birgaOshir} 
            className='shadow-lg active:scale-95 active:shadow-inner transition-all duration-300 w-80.5 h-80.5 rounded-[50%] border-15 border-[#5155DA] bg-[#2B2D74] my-12'
          >
            <img className='mx-14.75' src={Mouse} alt="" />
          </div>

        </section>

        <section className='flex justify-around mt-6'>
          <p className='flex text-white gap-2.75 font-semibold text-[14px] '>
            <img src={Flash} alt="" /> {limit} / {balance}
          </p>
          <p className='text-white font-semibold text-[14px]'>Boost</p>
        </section>

      </main>

      <footer className='mt-20 flex items-center justify-around'>
        <button className='flex flex-col'>
          <img className='w-6' src={Union} alt="" />
        </button>

        <button className='flex flex-col'>
          <img src={Bolta} alt="" />
        </button>

        <button className='flex flex-col'>
          <img src={Peoples} alt="" />
        </button>

        <button className='flex flex-col'>
          <img src={tanga} alt="" />
        </button>

        <button className='flex flex-col'>
          <img src={tillatanga} alt="" />
        </button>
      </footer>

    </>
  )
}

export default App