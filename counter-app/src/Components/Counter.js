import { useState } from "react";
const Counter = () => {
  const [count, setCount] = useState(0);

  //1st Approach using 3 diff function

  //   const handleDecrement = () => {
  //     if (count > 0) setCount((prev) => prev - 1);
  //   };
  //   const handleIncrement = () => {
  //     setCount((prev) => prev + 1);
  //   };

  //   const handleReset = () => {
  //     setCount(0);
  //   };

  //2nd Approach

  const handleClick = (type) => {
    if (type === "decrement") {
      setCount((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (type === "increment") {
      setCount((prev) => prev + 1);
    } else if (type === "reset") {
      setCount(0);
    }
  };
  return (
    //1st Approach using 3 diff function call

    // <div className="container">
    //   <div className="counter-container">
    //     <button onClick={handleDecrement} disabled={count === 0}>
    //       -
    //     </button>
    //     <p>{count}</p>
    //     <button onClick={handleIncrement}>+</button>
    //   </div>
    //   <button onClick={handleReset}>RESET</button>
    // </div>
    //2nd Approach only using 1 function
    <div className="container">
      <div className="counter-container">
        <button onClick={() => handleClick("decrement")} disabled={count === 0}>
          -
        </button>
        <p>{count}</p>
        <button onClick={() => handleClick("increment")}>+</button>
      </div>
      <div className="reset-btn-cont">
        <button onClick={() => handleClick("reset")}>RESET</button>
      </div>
      
    </div>
  );
};
export default Counter;
