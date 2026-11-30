import { useState } from "react"


const BikeTracker = () => {
    const [pos, setPos] = useState({x: 0, y: 0})

    function handleMouseMove(e){
        setPos({x: e.clientX, y:e.clientY})
    }

  return (
   <div
    style={{
        border: '2px solid lightgrey',
        height: '300px',
        marginTop: '20px'
    }}
    onMouseMove={handleMouseMove}
>
    <p>
        🚴‍♀️ Bike is at: ({pos.x}, {pos.y})
    </p>
</div>
  )
}

export default BikeTracker