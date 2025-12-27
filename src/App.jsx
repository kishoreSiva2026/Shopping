import logo from './logo.svg';
import './App.css';
import Main from './Components/Main';
import {  Link, Route, Routes } from 'react-router-dom';
import About from './Components/About';
import Contact from './Components/Contact';
import Cart from './Components/Cart';

import { useState } from 'react';


function App() {
 const [cartItems, setCartItems] = useState([]);
 const [username, setUserName] = useState("guest");


  return (
    <div className="App">

       <header>
             
        <div id='User_Profile'>
         <table>
          <tr>
            <td> <img src="https://vectorified.com/images/guest-icon-1.png" alt="" id='User_Image' /></td>
            <td><h3>{username}</h3></td>
          </tr>
         </table>
        </div>
              <div id='Table'>
            <table>
                <tr>
                    <td><b><Link to='/home' className='Nav_Bar'>Home</Link></b></td>
                    <td><b><Link to='/about' className='Nav_Bar'>About</Link></b></td>
                    <td><b><Link to='/contact' className='Nav_Bar'>Login</Link></b></td>
                    <td><b><Link to='/cart' className='Nav_Bar'>Cart</Link></b></td>
                   
                </tr>
            </table>
        </div>
       </header>




      <Routes>
        <Route path='/' element={<Main  />} />
        <Route path='/home' element={<Main changeValue={setCartItems} />} />
        <Route path='/about' element={<About/>}/>
        <Route  path='/contact' element={<Contact setName={setUserName}/>}/>
        <Route path='/cart' element={<Cart myCart={cartItems}/>}/>

      </Routes>
     
     
    </div>
  );
}

export default App;
