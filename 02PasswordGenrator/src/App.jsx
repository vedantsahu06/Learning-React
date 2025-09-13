import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setnumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [pass, setpass] = useState("")

//useRef hook
const passwordRef=useRef(null)

  const passsGenrator = useCallback(() => {
    let password = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"

    if (charAllowed) str += "!@#$%^&*()[]{}*-+/"

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      password = password+str.charAt(char)

    }

    setpass(password)
  }, [length, numberAllowed, charAllowed, setpass])

 const copyPasstoClip = useCallback(() => {
  passwordRef.current?.select();
  window.navigator.clipboard.writeText(pass);
}, [pass]);

useEffect(()=>{passsGenrator()} , [length, numberAllowed, charAllowed,passsGenrator])

  return (
    <>
      <div style={{ backgroundColor: 'white' }}>
        <h1 className='text-orange-500'>Password Genrator</h1>
        <div className='rounded-lg'>
          <input type='text' value={pass} placeholder='password' readOnly ref={passwordRef} className='border-2 rounded-lg w-100'  >
          </input>
          <button style={{ backgroundColor: 'blue' }} onClick={copyPasstoClip} className='text-white mx-3 rounded-lg'> copy</button>
        </div>
        <div>
          <input type='range' min={8} max={100} value={length} onChange={(e) => {
            setLength(e.target.value)
          }} >
          </input>
          <label> length:{length}</label>
        </div>
        <div >
          <input type='checkbox' defaultChecked={numberAllowed} id='numberinput' onChange={() => {
            setnumberAllowed((prev) => !prev)
          }}></input>
          <label for='numberinput'>Numbers</label>

          <input type='checkbox' defaultChecked={charAllowed} id='charinput' onChange={() => {
            setcharAllowed((prev) => !prev)
          }}></input>
          <label for='charinput'>character</label>
        </div>
      </div>
    </>
  )
}

export default App
