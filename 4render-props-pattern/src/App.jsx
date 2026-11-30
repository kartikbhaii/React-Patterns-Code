
import CarTracker from './messy/CarTracker'
import BikeTracker from './messy/BikeTracker';
import './App.css'

function App() {

  return (
    <div className='flex flex-col items-center p-2'>
    <CarTracker />
    <BikeTracker />
    </div>
  )
}

export default App;