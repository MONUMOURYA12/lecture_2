import { useState } from "react"


function App() {
  const [color, setColor] =useState("Olive");
  return (
   <div className="w-full h-screen duration-200 p-8" style={{background:color}}>
      <h1 className="text-3xl font-bold text-white-600">
        Background Changer
      </h1> 

    <div className="fixed flex flex-wrap justify-center bottom-12px inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
        <button onClick={()=>
        setColor("Red")
        } className="bg-blue-500 text-white px-4 py-2 rounded-3xl radius-1" style={{background:"red"}}> Red
          </button>

          <button onClick={()=>
        setColor("Green")
        }
         className="bg-blue-500 text-white px-4 py-2 rounded-3xl radius-1" style={{background:"Green"}}> Green
          </button>

          <button onClick={()=>
        setColor("Blue")
        }
          className="bg-blue-500 text-white px-4 py-2 rounded-3xl radius-1" style={{background:"Blue"}}> Blue
          </button>
          <button onClick={()=>
        setColor("Yellow")
        } 
          className="bg-blue-500 text-white px-4 py-2 rounded-3xl radius-1" style={{background:"Yellow"}}> Yellow
          </button>
      </div>
    </div>
   </div>
  )
}

export default App
