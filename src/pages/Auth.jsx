import { useContext, useState } from "react"
import {useForm} from "react-hook-form"
import { AuthContext } from "../context/AuthContext"
import {useNavigate} from "react-router-dom"

export default function Auth() {

    const [mode, setMode] = useState("signup")
    const {register, handleSubmit, formState: {errors}} = useForm()
    const {signup, user, logout, login} = useContext(AuthContext)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

function onSubmit(data) {
    setError(null)
    let result
    if(mode === 'signup') {
        result = signup(data.email, data.password)
    }
    else{
        result = login(data.email, data.password)
    }
    if(result.success) {
        navigate("/")
    }
    else {
        setError(result.error)
    }
}

    return (
        <div>
            <div>
                <div>
                    <h1>{mode === "signup" ? "Sign Up": "Login"}</h1>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {error && <div>{error}</div>}
                        <div>
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" {...register('email', {required: "Email is required"})}/>
                            {errors.email && (<span>{errors.email.message}</span>)}
                        </div>
                        <div>
                            <label htmlFor="password">Password</label>
                            <input type="password" id="password" {...register('password', {required: "Password is required", minLength:{value: 6, message: "Password must be minimum 6 characters"}, maxLength:{value:12, message: "Password cannot exceed 12 charcters"}})}/>
                            {errors.password && (<span>{errors.password.message}</span>)}
                        </div>
                        <button type="submit">{mode === "signup" ? "Sign Up" : "Login"}</button>
                    </form>
                    <div>
                        {mode === "signup" ? <p>
                            Already have an account? <span onClick={() => setMode("login")}>Login</span>
                            </p>:
                            <p>Don't have an account? <span onClick={() => setMode("signup")}>Sign up</span></p>}
                    </div>
                </div>
            </div>
        </div>
    )
}