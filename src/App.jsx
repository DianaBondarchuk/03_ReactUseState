import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [text, setText] = useState('This text can be edited')
  const [tempText, setTempText] = useState(text)
  const [edit, setEdit] = useState(false)

  return (
    <div style={{ padding: '30px' }}>

      <h2>Task 1</h2>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <hr />

      <h2>Task 2</h2>
      <div>Counter value: {count}</div>
      <button onClick={() => setCount(count + 1)}>+1</button>

      <hr />

      <h2>Task 3</h2>
      <div>Current value: {count}</div>
      <button onClick={() => setCount(count + 10)}>+10</button>
      <button onClick={() => setCount(count - 100)}>-100</button>
      <button onClick={() => setCount(count + 25)}>+25</button>

      <hr />

      <h2>Task 4</h2>
      <div style={{ border: '1px solid gray', padding: '10px', width: '300px' }}>
        <h3>Green Garden Restaurant</h3>
        <img
          src="https://picsum.photos/300/200?random=15"
          alt="restaurant"
          width="100%"
        />
        <p>Address: Lviv, Main Street 12</p>
        <p>Rating: 4.7</p>
        <p>Cuisine: European</p>
      </div>

      <hr />

      <h2>Task 5</h2>

      {edit ? (
        <>
          <input
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
          />
          <br /><br />
          <button onClick={() => {
            setText(tempText)
            setEdit(false)
          }}>
            Save
          </button>
        </>
      ) : (
        <>
          <p>{text}</p>
          <button onClick={() => {
            setTempText(text)
            setEdit(true)
          }}>
            Edit
          </button>
        </>
      )}

    </div>
  )
}

export default App