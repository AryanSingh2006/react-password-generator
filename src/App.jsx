import { useState, useCallback, useEffect, useRef } from "react"

function App() {
  //Implementation of useState
  const [length, setLength] = useState(8)
  const [num, setNum] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  //Implementation of useRef
  const passwordRef = useRef(null)

  //Implementation of useCallback
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (num) str += "0123456789"
    if (char) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)
  }, [length, num, char])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])


  //Implementation of useEffect
  useEffect(() => {
    passwordGenerator()
  }, [length, num, char, passwordGenerator])

  return (
    <>
      <div className="bg-black flex justify-center w-full h-screen">
        <div className="bg-gray-700 w-2xl h-40 rounded-3xl mt-20 p-4">
          <div className="text-white text-3xl mb-2 text-center">Password Generator</div>
          <div
            className="flex justify-center">
            <input
              type="text"
              value={password}
              className="bg-white rounded-2xl w-full h-auto outline-none px-2 py-2"
              placeholder="Generated Password will appear here"
              readOnly
              ref={passwordRef}
            />
            <button
              onClick={copyPasswordToClipboard}
              className="bg-blue-600 rounded-2xl px-2 py-2 mx-2
          transform transition-transform duration-200 hover:scale-110"
            >Copy</button>
          </div>
          <div className="mx-4 flex items-center">
            <div className="flex items-center gap-2 mr-6">
              <input type="range" min={6} max={100}
                value={length}
                className="cursor-pointer"
                onChange={(e) => setLength(e.target.value)} />
              <label className="text-white">Length: {length}</label>
            </div>

            <div className="flex items-center gap-1 mr-4">
              <input
                type="checkbox"
                className="transform transition-transform duration-200 hover:scale-110"
                defaultChecked={num}
                id="numberInput"
                onChange={() => setNum(prev => !prev)}
              />
              <label htmlFor="numberInput" className="text-white">Numbers</label>
            </div>

            <div className="flex items-center gap-1">
              <input
                type="checkbox"
                className="transform transition-transform duration-200 hover:scale-110"
                defaultChecked={char}
                id="characterInput"
                onChange={() => setChar(prev => !prev)}
              />
              <label htmlFor="characterInput" className="text-white">Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
