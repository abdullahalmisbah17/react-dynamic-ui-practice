import { useState } from "react";

export default function Practice1() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Abdullah al misbah");

  const changeName = () => {
    setName("Misbah");
  };
  return (
    <>
      <div className=" mt-3 border-b-cyan-400">
        <h1 className="text-blue-200">Hello, {name}</h1>
        <button onClick={changeName} className="border rounded-sm  mt-2">
          Change Name
        </button>
      </div>

      <div className="border mt-5">
        <h1>Counter App</h1>
        <h2>count: {count}</h2>
        <div className=" flex flex-row justify-center gap-2 mx-auto">
          <button
            className="p-1 bg-blue-400"
            onClick={() => setCount(count + 1)}
          >
            Increment
          </button>
          <button
            className="p-1 bg-red-500"
            onClick={() => setCount(count - 1)}
          >
            Decrement
          </button>
          <button className="p-1 bg-cyan-800" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </>
  );
}
