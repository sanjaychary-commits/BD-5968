import { useState ,useEffect} from "react";
import { useParams } from "react-router-dom";
import { useNavigate,Link } from "react-router-dom";
import './updateform.css'

function UpdateForm() {
  const navigate = useNavigate();
  let value=JSON.parse(localStorage.getItem("Token"));
  let[Token,setToken]=useState(false)
   
  let { id } = useParams();
  // let [DBDATA,setDBDATA]=useState({
  //   id: "",
  //   name: "",
  //   email: "",
  //   password: "",
  //   number: "",
  // })
  let [Form, setForm] = useState({
    id: "",
    Name: "",
    Email: "",
    Password: "",
    Number: "",
  });



  let send = (e) => {
    console.log(id);
    e.preventDefault();
    console.log(Form);
    let value = JSON.parse(localStorage.getItem("Token"));
    fetch(`http://localhost:3000/patch/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `${value}`,
      },
      body: JSON.stringify(Form),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error occurred");
        }
        return response.json();
      })
      .then((result) => {
        console.log("Success:", result);
        navigate("/Crud");
      })
      .catch((error) => {
         alert("Login Man first")
         navigate('/')
        console.error("Error:", error);
      });
  };

useEffect(()=>{
    if(value){
        setToken(true)
    }
},[Token])

useEffect(()=>{
  fetch(`http://localhost:3000/getbyid/${id}`)
  .then((data)=>{
   return data.json()
    console.log(data)
  })
  .then((data)=>{
    let DBDATA=data.data.rows[0]
    console.log(DBDATA)
    setForm(DBDATA)
  })

},[])

  return (
    <>
{
    Token ?
    <div class='update-container'>
  <form class='update-form'>
        {/* <label>id</label> */}
        {/* <input
          type="text"
          value={Form.id}
          onChange={(e) => setForm({ ...Form, id: e.target.value })}
        ></input> */}
        <label>Name</label>
        <input
          type="text"
          value={Form.name}
          onChange={(e) => setForm({ ...Form, Name: e.target.value })}
        ></input>
        <label>Email</label>
        <input
          type="text"
          value={Form.email}
          onChange={(e) => setForm({ ...Form, Email: e.target.value })}
        ></input>
        <label>Password11</label>
        <input 
          type="text"
          value={Form.password}
          onChange={(e) => setForm({ ...Form, Password: e.target.value })}
        ></input>
        <label>Number</label>
        <input
          type="text"
          value={Form.phone_number}
          onChange={(e) => setForm({ ...Form, Number: e.target.value })}
        ></input>
        <button onClick={(e) => send(e)}>submit</button>
      </form>


    </div>:
    <>
    <h2>login man first</h2>
        <Link to='/'>Login</Link>

    </>
}



    </>
  );
}

export default UpdateForm;
