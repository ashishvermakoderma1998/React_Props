import React from 'react'

const Car = (props) => {
    
  return (
    <div>
        <h1>React Props by Ashish Kumar</h1>
        <h2 style={{color:"black", backgroundColor:"grey"}}>I am a {props.color} {props.brand} {props.model}!</h2>
        
    </div>
  )
}

export default Car
