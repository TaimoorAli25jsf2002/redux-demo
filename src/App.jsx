import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'



//  Import Redux hooks and actions
import { useSelector, useDispatch } from 'react-redux'
import { increment } from './redux/counterSlice.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const dispatch = useDispatch(); // used to send actions
  const count = useSelector((state) => state.counter.value); // read current count

  return (
    <>
      <Navbar />  {/* same as before */}

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React + Redux</h1>
      <div className="card">

      
        <button onClick={() => dispatch(increment())}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test Redux HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <Footer />
    </>
  )
}

export default App;
