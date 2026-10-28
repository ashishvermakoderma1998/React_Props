import React from 'react'

const Bike = (props) => {
    
    
  return (
    <div>
      <h2 style={{color:"red", backgroundColor:"blue"}}>My favorite bike is a {props.bikeinfo.name} {props.bikeinfo.model}!</h2>
      <p style={{color:"green", backgroundColor:"yellow"}}>But it has to from {props.years[0]}, {props.years[1]}, or {props.years[2]}.</p>
    </div>
  )
}



export default Bike
