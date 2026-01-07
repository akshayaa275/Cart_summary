import React from 'react'

const CartSummary = ({cart}) => {
    //calculate the total price from cart item
    //reduce() - add all items prices together
    //sum- total valve
    //price- current product price
    //total- is final amount
    //0- initial value of total

    const total = cart.reduce((sum, price) => sum+price , 0);
  return (
    <div>
        <h3>Total amount: ₹{total}</h3>
    </div>
  )
}

export default CartSummary