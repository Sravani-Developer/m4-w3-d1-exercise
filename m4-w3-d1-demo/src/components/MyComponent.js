import React from 'react'

function MyComponent() {

  const dothis = () => {
    console.log("Input clicked");
  }

  return (
    <div>
      <h2>Register Form</h2>
      <input onClick={dothis} type="text" />
      <button>Submit</button>
    </div>
  )
}

export default MyComponent
