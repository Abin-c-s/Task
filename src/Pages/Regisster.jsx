import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  // ✅ State for all inputs
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  // ✅ Handle input changes dynamically
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // ✅ Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.phone || !formData.email || !formData.password || !formData.confirmPassword) {
      alert("Please fill in all fields")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }

    const userData = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      password: formData.password
    }

    localStorage.setItem("userData", JSON.stringify(userData))
    localStorage.setItem("isLoggedIn", "true")

    alert("Registration Successful!")
    navigate("/dashboard")
  }

  return (
    <>
      <div className="border rounded p-5 w-[400px] mx-auto mt-10 shadow-md">
        <h1 className="text-2xl text-center mb-4 font-semibold">Register Page</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="Enter Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create Your Password"
            value={formData.password}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Your Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 mt-3 rounded hover:bg-blue-700 transition-all"
          >
            Register
          </button>
        </form>
      </div>
    </>
  )
}

export default Register
