import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import './Login.css'
function Login(){
      const  navigate=useNavigate()
    let [Login, setLogin]=useState({
        email:'',
        password:''
    })
    let Loginsubmission=(e)=>{
        e.preventDefault()
            console.log(Login)
            fetch('http://localhost:3000/login',{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify(Login)
            })
            .then((data)=>data.json())
            .then((data)=>{console.log(data.store),
                 localStorage.setItem('Token',JSON.stringify(data.store))
                navigate('/Crud')
            })
            .catch((err)=>{
                alert('add details correctly')
                console.log(err)
            })
    } 
    return(
        <div className="login-container">
        <form className="login-form">
            <label>Login</label>
        <label>Email</label>
        <input type='text' value={Login.email} onChange={(e)=>setLogin({...Login,email:e.target.value})}></input>
        <label>password</label>
        <input type='text' value={Login.password}  onChange={(e)=>setLogin({...Login,password:e.target.value})}></input>
        <button onClick={(e)=>Loginsubmission(e)}>Login</button>
        </form>
        </div>
    )
}

export default Login