import React from 'react'

function Cart({myCart}) {
  return (
    <>
      <div id='Cart_Main'>
      <div id='Cart_Main1'>
      <h1>This is my Cart</h1>
      </div>

      <div id='Cart_Main2'>
        {myCart.length === 0? (<div> <h3>Your Cart is  Empty Now</h3></div>):
        (<div>{myCart.map((items)=>(
          <div>
            <h1>Product : {items.name}</h1>
            <img src={items.source} alt="" id='cart_img'/>
          </div>
        ))}</div>)
        }
      </div>
     
      </div>
    </>
  )
}

export default Cart