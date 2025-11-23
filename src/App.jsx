import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);


  return (
    
    <div
      className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500 "

    >
      
        <h1 className="text-white text-center my-3">Password generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />

          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
          >
            copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length: {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      
    </div>
  );
}

export default App;

//


/*  all four hooks in the project

✅ 1. useState – “Memory/Storage for Your Component”

Allows your component to remember a value that can change over time — like a variable that React watches. When you update it, React re-renders the component to show the new value.

🔧 Syntax:

const [state, setState] = useState(initialValue);



✅ 2. useEffect – “Do Something When Something Changes (or Mounts)”

Runs side effects in your component — like fetching data, listening for events, or updating the page title. Think of it like React’s version of lifecycle methods.

🔧 Syntax:

useEffect(() => {
  // do something
}, [dependencies]);


✅ 3. useCallback – “Remember This Function Unless You Have a Reason to Forget It”

It memorizes a function, so React won’t re-create it every time the component renders. This is useful when passing functions to child components and optimizing performance.

🔧 Syntax


const memoizedFunc = useCallback(() => {
  // some logic
}, [dependencies]);


 Example: Update function when value changes

const sayName = useCallback(() => {
  console.log(name);
}, [name]);
If name changes, it makes a new function.

If name doesn’t change, it reuses the same function.



4.✅ useRef – “Access or Hold Something Without Re-rendering”
🧠 What is useRef?
useRef creates a reference to a DOM element or a value that persists across renders without causing re-renders when it changes.

🔧 Syntax:

const myRef = useRef(initialValue);


myRef.current holds the actual value or reference.
Updating myRef.current = something does not re-render the component.



*/







/* 

🔹 1. passwordRef.current?.select();
✅ What it does:
It selects all the text inside the input box.

✅ Why it's needed:
Browsers often require the text to be selected first if you want to interact with it (especially for legacy or fallback copy methods).

✅ What is passwordRef.current?
useRef() gives us a way to directly access the input DOM element.

.current refers to the actual <input> element (like document.getElementById).

✅ Why ?. (optional chaining)?
It avoids errors if passwordRef.current is null or undefined, so it won’t crash your app.

🧠 Example in plain JS:

document.querySelector("input").select(); // Selects input text




🔹 2. passwordRef.current?.setSelectionRange(0, 999);
✅ What it does:
It sets the start and end positions of the selected text manually — from character 0 to 999.

✅ Why it's needed:
On mobile devices, the regular select() might not always select all text. So this line ensures the full range is selected — improving compatibility and user experience on touchscreens.

✅ Why 0, 999?
It says: start at character 0, go to character 999.

999 is a large number — larger than any realistic password — to make sure the full text is selected.



🔹 3. window.navigator.clipboard.writeText(password);
✅ What it does:
It copies the actual password string to the user’s clipboard.

✅ Why this method?
This is the modern, promise-based Clipboard API provided by browsers.


navigator.clipboard.writeText('some text')


✔️ It works without requiring the user to manually press Ctrl+C
✔️ Works in most modern browsers
❗ Needs secure context (i.e., https:// or localhost)




*/