import ClickCounter from "./components/hooks/useEffect"
import CounterReduce from "./components/hooks/useReducer"
import TextAppear from "./components/hooks/useRef"


function App() {


  return (
    <>
      <ClickCounter />
      <br />
      <TextAppear />
      <br />
      <CounterReduce/>
    </>
  )
}

export default App
