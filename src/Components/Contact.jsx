import React from 'react'

function Contact({setName}) {
  const addName=(event)=>{
    event.preventDefault();
    setName(event.target.uname.value)
  }

  return (
    <div><h1>This is Login form</h1>
    <div>
      <form onSubmit={addName}>
        <table>
          <tr>
            <td>User Name   : </td>
            <td><input type="text" name='uname' placeholder='Enter Your User Name Here' /></td>
          </tr>
          <br />
          <tr>
            <td>User Number : </td>
            <td><input type="number" name='unum' placeholder='Enter Your User Number Here' /></td>
          </tr>
          <tr>
            <td>User Email  : </td>
            <td><input type="email" name='uemail' placeholder='Enter Your User Email Here' /></td>
          </tr>
          <tr>
            <td><input type="submit"  /></td>
          </tr>
        </table>
      </form>
    </div>
    </div>
  )
}

export default Contact