import React, { useEffect, useState } from "react";
import Card from "./components/card";

function App() {
  const size = 8;
  const [data, setData] = useState([]);
  const [num, setNum] = useState(1);

  const start = (num - 1) * size;
  const end = num * size;
  const currentData = data.slice(start, end);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log(err));
  }, []);

  const prevHandler = () => {
    if (num > 1) setNum(num - 1);
  };

  const nextHandler = () => {
    if (num < Math.ceil(data.length / size)) setNum(num + 1);
  };

  return (
    <>
      
      <div className="container">
        {currentData.map((item) => (
          <Card 
            key={item.id}
            id={item.id} 
            title={item.title} 
            completed={item.completed} 
          />
        ))}
      <div className="buttons">
        <button disabled={num === 1} onClick={prevHandler}>Previous</button>
        <span> Page {num} of {Math.ceil(data.length / size)} </span>
        <button disabled={num === Math.ceil(data.length / size)} onClick={nextHandler}>Next</button>
      </div>
      </div>
    </>
  );
}

export default App;


























/** bad code but working **/

// import React, { useEffect, useState } from "react";
// import Card from "./components/card";

// function App() {

//   const size = 10;
//   const [data, setData] = useState(null);
//   const [filter, setFilter] = useState(null);

//   const [num, setNum] = useState(1);
//   const [start, setStart] = useState(0);
//   const [end, setEnd] = useState(size);

//   const renderTodos = () => {
//     if(data) {
//       const filteredData = data.slice(start, end);
//       setFilter(filteredData);
//     }
//   };

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/todos")
//       .then((res) => res.json())
//       .then((data) => setData(data))
//       .catch((err) => console.log(err));

//   }, []);
  
  
//   const prevHandler = () => {
//     if(num > 1) {
//       let val = num - 1; 
//       setNum(val);
//       setStart((val - 1) * size);
//       setEnd(val * size);
//     }
//   };

//   const nextHandler = () => {
//     if(data && num < Math.ceil(data.length/size)) {
//       let val = num + 1;
//       setNum(val);
//       setStart((val - 1) * size);
//       setEnd(val * size);
//     }
//   };

//   useEffect(() => {
//      renderTodos();
//   }, [data, start, end]);

  
//   console.log(num, start, end);

//   return (
//     <>
//       <div className="container">
//         {filter &&
//           filter.map((item) => (
//             <Card 
//               id={item.id} 
//               title={item.title} 
//               completed={item.completed} 
//             />
//           ))}
//       </div>
//       <div className="buttons">
//         <button onClick={prevHandler}>Previous</button>
//         <button onClick={nextHandler}>next</button>
//       </div>
//     </>
//   );
// }

// export default App;
