import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-2xl shadow-xl text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6"> Counter</h1>
        
        <div className="text-6xl font-mono font-bold text-indigo-600 mb-8">
          {count}
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => setCount(count - 1)}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
          >
            Decrement
          </button>

          <button 
            onClick={() => setCount(0)}
            className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
          >Reset
            
          </button>

          <button 
            onClick={() => setCount(count + 1)}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  )
}
