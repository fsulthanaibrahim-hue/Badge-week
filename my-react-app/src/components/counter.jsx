// import { useState } from "react";

// export default function Counter() {
//     const [count, setCount] = useState(0);
//     const [timerId, setTimerId] = useState(null);

//     function start() {
//         const id = setInterval(() => {
//             setCount((c) => c + 1)
//         }, 1000);
//         setTimerId(id);
//     }
//     function stop() {
//         clearInterval(timerId);
//     }

//     return (
//         <div>
//             <h1>{count}</h1>
//             <button onClick={start}>Start</button>
//             <button onClick={stop}>Stop</button>
//         </div>
//     );
// }


import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
    return (
       <div> 
        <h1>{count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button> 
      </div>  
    );
}
export default Counter;