import React, { useState } from 'react'
import './App.css';

const App = () => {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState(0);
  const [message, setMessage] = useState('');
  const [error,setError] = useState(false);
  const bmical = () => {
    if (weight <= 0 || height <= 0) {
      setBmi(0);
      setMessage('Please enter valid weight and height.');
      setError(true);
      return; // Stop execution if inputs are invalid
    }
    let val = parseFloat(weight / (height * height)).toFixed(2);
    setBmi(val);

    if (val < 18.5) {
      setMessage('UnderWeight...');
    }
    else if (val >= 18.5 && val <= 24.9) {
      setMessage('Normal Weight...');
    }
    else if (val >= 25 && val <= 29.9) {
      setMessage('Over Weight...');
    }
    else {
      setMessage('Obesity...');
    }
    setHeight(0);
    setWeight(0);
  }
  return (
    <>
      <div className='h-screen w-screen flex justify-center items-center
    bg-linear-to-br from-gray-900 to-black text-white'>
        <div>
          <h1 className='text-4xl font-bold text-center'>BMI CALCULATOR</h1>
          <div className='rounded-2xl bg-linear-to-r from-zinc-300 to-slate-300 p-8
           font-bold text-blue-950 mt-2 animate-pulse-slow'>
            <div className='mt-4 flex flex-col'>
              <label htmlFor='weight' className='text-2xl my-4'>Weight (Kg)</label>
              <input onChange={(e) => setWeight(e.target.value)} type="number" value={weight}
                className={`bg-gray-800 rounded-md px-8 py-2 text-white 
              ${error ? 'animate-shake' : ''}`}
                 />
            </div>
            <div className='mt-4 flex flex-col'>
              <label htmlFor='height' className='text-2xl my-4'>Height (mtr)</label>
              <input onChange={(e) => setHeight(e.target.value)} type="number" value={height}
                className={`bg-gray-800 rounded-md px-8 py-2 text-white 
              ${error ? 'animate-shake' : ''}`} />
            </div>
            <div>
              <button className='text-2xl font-bold mt-8 bg-sky-500 w-full py-2 rounded-lg
           hover:bg-sky-700' onClick={bmical}>Calculate</button>
            </div>
            {bmi > 0 && (
              <h2 className="text-3xl font-bold mt-4 transition-opacity duration-700 opacity-100 animate-fadeIn">
                Your BMI: {bmi}
              </h2>

            )}

          </div>
          <div className='text-2xl mt-6 '>
            <h2 className='text-center animate-fadeIn'>
              {message}
            </h2>
          </div>

        </div>
      </div>
    </>
  )
}

export default App