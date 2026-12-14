
import { useReducer } from "react"
import { toggleReducer } from '../reducer/toggle-reducer.js'


const Toggle = ({reducer = toggleReducer}) => {

    const [state, dispatch] = useReducer(reducer, {on: false, clicks: 0})
    const {on, clicks} = state;



    function handleToggle (){
        dispatch({type: "toggle"})
    }

  return (
  <div className="flex justify-center">
    <button
      onClick={handleToggle}
      className={`mt-6 px-6 py-4 rounded-md text-white cursor-pointer ${
        on ? 'bg-green-500' : 'bg-red-500'
      }`}
    >
      {on ? "ON" : "OFF"} (Clicks: {clicks})
    </button>
  </div>
)
}

export default Toggle
