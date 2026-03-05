import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
function Login() {
    const [user, SetUser] = useState({
        username: "",
        password: "",
    });
    const navigate = useNavigate();
    const handleChange = (e) => {
        SetUser({ ...user, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { username, password } = user;

        if (!username || !password) {
            console.log("Both Are Required");
            return;
        }
        try {
            const res = await fetch("http://localhost:3000/user/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            console.log(data);

            if (data.msg == "success") {
                localStorage.setItem("token",data.token);
                localStorage.setItem("user",JSON.stringify(data.user));
                alert("Login Successfully");
                navigate("/employees")
            }
        } catch (err) {
            console.log(err.message)
        }
    }
    return (
        <div className='container mt-4'>
            <div className='card shadow-sm mx-auto' style={{ maxWidth: "350px" }}>
                <div className='card-body'>
                    <h3 className='text-center mb-4'>Login</h3>
                    <form onSubmit={handleSubmit}>
                        <div className='mb-3'>
                            <input type="text" className='form-control' value={user.username} name="username" placeholder='Username' onChange={handleChange} />
                        </div>
                        <div className='mb-3'>
                            <input type="password" className='form-control' value={user.password} name="password" placeholder='Username' onChange={handleChange} />
                        </div>
                        <button className='btn btn-primary w-100'>Submit</button>
                    </form>

                </div>
            </div>

        </div>
    )
}

export default Login