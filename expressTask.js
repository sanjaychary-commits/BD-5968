let express=require('express')
let cors=require('cors')
let jwt=require('jsonwebtoken')
let app=express()
let {pool}=require('./db.js')
let Data=[]
let JWTSECRECTKEY="SANJYVIJAYQWER"
//Middleware
app.use(express.json()) 
app.use(cors())


  let db=pool.connect()



let UserData=[{email:"sanjay@gmail.com",password:'sanjaychar'}]

function ValidationCheck(req,res,next){
     let Userdata=req.body
     if (Userdata.Name &&  Userdata.Email && Userdata.Password && Userdata.Number){
        if (Userdata.Email.endsWith("gmail.com")&& Userdata.Number.length==10){
              console.log("sucess")
              next()
        }else{
            res.send("fail email or Number is wrong")
        }
     }
}


function ValidationCheck2(req, res, next) {
    let Userdata = req.body;

    if (Userdata.Email) {
        if (!Userdata.Email.endsWith("@gmail.com")) {
            return res.status(400).send("Invalid Gmail format");
        }
    }

    if (Userdata.Number) {
        if (String(Userdata.Number).length !== 10) {
            return res.status(400).send("Number must be 10 digits");
        }
    }

    next();
}

let Logincheck=(req,res,next)=>{
       let {email,password}=req.body
       if (email && password){
            if (email.endsWith("@gmail.com")  && password.length==10){
                next()
            }else{
                res.send("check fields correctly")
            }
       }else{
         res.send("enter input fields")
       }
}


//  Authentication
app.post('/login',Logincheck,(req,res)=>{
        let {email,password}=req.body
        console.log(email,password)
        let NewObj = UserData.filter((item)=> item.email==email && item.password==password)
        if (!NewObj){
            res.json({"error user Not Found":NewObj})
        }
        console.log(NewObj)
        payload={
            email:NewObj.email,
            password:NewObj.password
        }

        let token = jwt.sign(payload,JWTSECRECTKEY)
        res.json({"store":token})
})

let Authentication=(req,res,next)=>{
       let Token=req.headers.authorization
       let CheckToken=jwt.verify(Token,JWTSECRECTKEY)
       if (CheckToken){
           next()
       }else{
          res.send("Login first")
       }
}


app.get('/',async(req,res)=>{
    let Data= await pool.query('SELECT * FROM users')
      res.json({"Data":Data.rows})
})

app.post('/senddata',Authentication,ValidationCheck
,async (req,res)=>{
      let data=req.body
      try{
        const queryText = 'INSERT INTO users (name, email, password, phone_number) VALUES ($1, $2, $3, $4) RETURNING *';
        const values = [data.Name, data.Email, data.Password, data.Number];
        let fetchData = await pool.query(queryText, values);
        res.json({"result":fetchData.rows})

      }catch(err){
         res.json({"err":err.message})
      }
  
})

app.put('/updateman/:id',(req,res)=>{
    try{
      const idToUpdate = req.params.id
      let updateData=req.body
      let UpdatedData1=Data.find(item=>item.id==idToUpdate)
      UpdatedData1.Name=updateData.Name
      UpdatedData1.Email=updateData.Email
      res.json({"update":Data})
    }catch(err){
        res.json({"error":err})
    }
})


app.get('/getbyid/:id',async(req,res)=>{
    try{
    let Userid = req.params.id;
    let data=await pool.query('select * from users where id=$1',[Userid])
    res.json({"data":data})
}catch(err){
    res.json({"error":err.message})
}


})


app.patch('/patch/:id',Authentication, ValidationCheck2, async (req, res) => {
 
    try {
           let Userid = req.params.id;
           let userdata = req.body;
           console.log(userdata.Email)
        let result = await pool.query('SELECT * FROM users WHERE id = $1', [Userid]);
        let person = result.rows[0];

        if (!person) {
            return res.status(404).send("User not found");
        }

        let newName = userdata.Name || person.name;
        let newEmail = userdata.Email || person.email;
        let newPassword = userdata.Password || person.password;
        let newNumber = userdata.Number || person.phone_number;


        const updateQuery = `
            UPDATE users 
            SET name = $1, email = $2, password = $3, phone_number = $4 
            WHERE id = $5 
            RETURNING *`;
        
        const finalResult = await pool.query(updateQuery, [newName, newEmail, newPassword, newNumber, Userid]);

        res.json({ 
            "Message": "Updated Successfully", 
            "Data": finalResult.rows[0] 
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ "error": err.message });
    }
});



app.delete('/Delete/:id',Authentication, async (req, res) => {
    try{
    let id = req.params.id;
    let Data=await pool.query('DELETE FROM users WHERE id =$1',[id])

     res.json({
            "Message": "Updated Successfully", 
            "Data": Data.rows
        });
    }catch(err){
       res.json({"error":err.message})
    }
});


app.listen(3000,()=>{
    console.log("sanjay server is running")
})