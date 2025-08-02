import { useState } from "react";

const SignUp = () => {

    const [form, setForm] = useState({
        name: '',
        email: '',
        username: '',
        password: ''
    });

    // const handleFormField = (e) => {
    //     setForm({
    //         ...form,
    //         [e.target.id]: e.target.value
    //     })
    // }

    const handleFormField = (fieldName) => (e) => {
        setForm({
            ...form,
            [fieldName]: e.target.value
        })
    }

    const handleRegistration = () => {
        console.log(form);
    }

    return (
        <>
            <h1>Sign Up</h1>
            <div>
                <div className="field">
                    <label>Name</label>
                    <input placeholder="Enter your name" onChange={handleFormField("name")}/>
                    {form.name}
                </div>
                <div className="field">
                    <label>Email</label>
                    <input placeholder="Enter your email" onChange={handleFormField("email")}/>
                </div>
                <div className="field">
                    <label>Username</label>
                    <input placeholder="Enter your username" onChange={handleFormField("username")} />
                </div>
                <div className="field">
                    <label>Password</label>
                    <input type="text" placeholder="Enter your password" onChange={handleFormField("password")} />
                </div>
                <div className="field btn-field">
                    <button onClick={handleRegistration}>Register</button>
                </div>
            </div>
        </>
    )
}

export default SignUp;