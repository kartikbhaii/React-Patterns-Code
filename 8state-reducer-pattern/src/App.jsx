import './App.css'
import Toggle from './component/Toggle'
import { customToggleReducer } from './reducer/toggle-reducer'

function App() {
  return (
    <div>
      {/* default toggle */}
      <Toggle /> 


      {/* custom toggle, stops after 3 click. */}
      <Toggle reducer={customToggleReducer} />
    </div>
  )
}

export default App
