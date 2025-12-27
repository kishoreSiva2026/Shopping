import React from 'react'
import './Product.css'
function Products({props,changeValue}) {
  return (
    <div>

          <div id='Products_Container'>
            <div id='product'>
                <h1>{props.name}</h1>
            </div>

            <div id='product_image'>
                <img src={props.source} alt="" />
            </div>
            <div id='button'>
              <button onClick={()=>changeValue(props)}>Add to Cart</button>

            </div>
          </div>
    </div>
  )
}

export default Products