import { button } from "framer-motion/client";
import { use, useEffect, useState } from "react";


useEffect(() => {
   // the actual side effect code runs here 

   return () => {
      // just optional cleanup code runs before the component unmounts or before the re-run
   };

}, [dependencies]); // <- dependency array to control when the effect runs



import { useEffect } from "react";

function Counter() {
   const [count, setCount] = useState(0);

   useEffect(() => {
      document.title = `You clickec ${count} times`
   }, [count]) // this only runs when the count changes

   return (
      <button onClick={() => setCount(count + 1)}>
         Count: {count} 
      </button>
   )
}

