import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen min-w-screen  bg-slate-400">
      <div className="flex flex-col justify-center items-center h-screen">
        <h1 className="text-3xl font-semibold bg-slate-600 px-4 py-2 rounded-2xl">
          COUNTER
        </h1>
        <h2 className="my-6 text-6xl font-semibold">{count}</h2>
        <div>
          <button className="font-semibold  text-4xl leading-none bg-slate-900 text-white w-20 h-20 rounded-full m-4 mt-10  active:scale-90" onClick={()=>setCount(count+1)}>+</button>
          <button className="font-semibold text-4xl leading-none bg-slate-900 text-white w-20 h-20 rounded-full m-4 mt-10  active:scale-90" onClick={()=>setCount(0)}>0</button>
          <button className="font-semibold text-4xl leading-none bg-slate-900 text-white w-20 h-20 rounded-full m-4 mt-10 active:scale-90" onClick={()=>setCount(count-1)}>-</button>
        </div>
      </div>
    </div>
  );
};

export default App;
