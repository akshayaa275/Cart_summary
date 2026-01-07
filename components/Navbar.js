import React from 'react'

export const Navbar = ({cartCount}) => {
  return (
    <div>
        <h3>cart items: {cartCount}</h3>
    </div>
  )
}

export default Navbar