import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Signup(){
    const navigate = useNavigate()
    const [details,setDetails] = useState({
        email:"",
        password:""
    })

    const handleChange = (e) => {
        setDetails({...details,[e.target.name]:e.target.value})
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        alert("Data Submitted Successfully")
        navigate("/home")
        handleSessionId()
    }

    function handleSessionId(){
        const date = new Date()
        const sessionId = date.now()
        localStorage.setItem("sessionId",sessionId)
    }

    return(
        <>
        <h1>Welcome to our Restaurant</h1>
        <div>
            <form onSubmit={handleSubmit}>
                <input 
                type='email'
                name="email"
                placeholder="Enter your email"
                value={details.email}
                onChange={handleChange}/>
                <input 
                type='password'
                name="password"
                placeholder="Enter your password"
                value={details.password}
                onChange={handleChange}/>
                <button type="submit">Submit</button>
            </form>
        </div>
        </>
    )
}

