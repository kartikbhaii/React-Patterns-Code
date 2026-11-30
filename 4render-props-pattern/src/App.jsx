// import CarTracker from './messy/CarTracker'
// import BikeTracker from './messy/BikeTracker';

import MouseTracker from "./with-pattern/MouseTracker";

import "./App.css";

function App() {
  return (
    <div className="flex flex-col items-center p-2">
      {/* <CarTracker />
    <BikeTracker /> */}

      <MouseTracker
       
        render={(pos) => (
          <p>
            🚗 Car is at: ({pos.x}, {pos.y})
          </p>
        )}
      />

      <MouseTracker
        
        render={(pos) => (
          <p>
            🚴‍♀️ Bike is at: ({pos.x}, {pos.y})
          </p>
        )}
      />
    </div>
  );
}

export default App;
