import {useState,useEffect} from 'react'
import {useNavigate,Link} from 'react-router-dom'
import './Formsubmission.css'
function Formsubmission(){
     let Navigate=useNavigate()
     let value=JSON.parse(localStorage.getItem("Token"));
     let[Token,setToken]=useState(false)

 let[Form,setForm]=useState({
    id:'',
    Name:'',
    Email:'',
    Password:'',
    Number:''
 })

let send = (e) => {
    e.preventDefault();
    let value=JSON.parse(localStorage.getItem("Token"))
    // console.log(value)
    fetch('http://localhost:3000/senddata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json','Authorization': `${value}` },
        body: JSON.stringify(Form)
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Server error occurred");
        }
        return response.json()
    })
    .then((result) => {
        console.log("Success:", result);
        Navigate('/Crud')

    })
    .catch((error) => {
        alert("Login Man first")
        Navigate('/')
        console.error("Error:", error);
    });
 }

 useEffect(()=>{
     if(value){
         setToken(true)
     }
 },[Token])

    return(
<>
{
Token?
<div class="form-container">
<form  className="form-box">
    <label>id</label>
    <input type='text' value={Form.id} onChange={(e)=>setForm({...Form,id:e.target.value})}></input>
    <label>Name</label>
    <input type='text'  value={Form.Name} onChange={(e)=>setForm({...Form,Name:e.target.value})}></input>
    <label>Email</label>
    <input type='text'  value={Form.Email} onChange={(e)=>setForm({...Form,Email:e.target.value})}></input>
        <label>Password</label>
    <input type='text'  value={Form.Password} onChange={(e)=>setForm({...Form,Password:e.target.value})}></input>
    <label>Number</label>
    <input type='text'  value={Form.Number} onChange={(e)=>setForm({...Form,Number:e.target.value})}></input>
    <button onClick={(e)=>send(e)}>submit</button>
</form>
</div>:
    <>
   <h1>login man first</h1>
    <Link to='/'>Login</Link>
    </>
}
</>
    )
}

export default Formsubmission