import React from 'react'

function Login() {
  return (
    <>
    <div className='border rounded p-5 align-items-cnter '>
        <h1 className='text-2Xl text-center '>Login Page</h1>
        <div className='boreder align-items-center'>
            <label htmlFor="">Username</label>
            <input type="text" placeholder='Enter Your Username'/><br />
            <label htmlFor="">Password</label>
            <input type="text" placeholder='Enter the Password' />
        </div>

    </div>
    </>
  )
}

export default Login