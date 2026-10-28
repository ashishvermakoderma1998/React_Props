import { useState } from 'react'
import Car from './Car'
import Bike from './Bike'


function App() {

  return (
    <>
<Car brand="Ford" model="Mustang" color="red" />

<Bike years={x} bikeinfo={y} />
    </>
  )
}

let x = [1964, 1965, 1966];
let y = {name: "Yamaha", model: "FZ"};

export default App
