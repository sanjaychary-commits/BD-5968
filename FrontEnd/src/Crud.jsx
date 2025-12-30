import {useState,useEffect} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import "./crud.css"
function Crud(){

    let navigate=useNavigate()
    let[TokenData,setTokenData]=useState(false)
    let[DisplayData,setDisplayData]=useState()
      let value=JSON.parse(localStorage.getItem("Token"));
      console.log(value)

   let getData=()=>{
       let data=fetch('http://localhost:3000')
       .then((data)=>data.json())
       .then((data)=>{setDisplayData(data);console.log(data)})
   }
   
  let DeleteMan=(id)=>{
    console.log(id)
     let value=JSON.parse(localStorage.getItem("Token"));
    fetch(`http://localhost:3000/Delete/${id}`,{
         method: 'DELETE',
          headers: {'Authorization': `${value}` }
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Server error occurred");
        }
        window.location.reload() 
    })
    .catch((error) => {
        console.error("Error:", error);
        alert("Login Man first")
        navigate('/')
    })
  }

useEffect(()=>{
    if(value){
        setTokenData(true)
    }
},[TokenData])

useEffect(()=>{
  let data=fetch(`http://localhost:3000/getbyid/${id}`)
  .then((data)=>{
     console.log(data)
  })
//   .then((data)=>{
//     console.log(data)
//   })
},[])



   return(
    <>
    {TokenData ?  
    <div class=' className="crud-container'>
    <Link to='/Formsubmission'>Send Data</Link>
    {DisplayData && 
    <>
        {DisplayData.Data.map((item,index)=>{
            return(
            <div className="card">
            <div style={{display:"flex",gap:"40px"}}className="info">
            <h3>{item.id}</h3>
            <h2>{item.name}</h2>
             <h2>{item.email}</h2>
             <h2>{item.password}</h2>
             <h2>{item.number}</h2>
             <Link to={`/UpdateForm/${item.id}`}>Edit</Link>
             {/* <Link to={`/UpdateForm/${item.id}`}>DELETE</Link> */}

             <button onClick={()=>DeleteMan(item.id)}>DELETE</button>
             </div>
            </div>
            )
        })}
        </>
    }
    </div>
    :
    <>
    <h2>login man</h2>
    <Link to='/'>Login</Link>
    </>

    }
    </>
   )
}
export default Crud