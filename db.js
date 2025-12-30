require("dotenv").config()
let {Pool} =require('pg')


let pool= new Pool({
   database:process.env.DB_DATABASE,
   user:process.env.DB_USER,
   password:process.env.DB_PASSWORD,
    host:process.env.DB_HOST,
    port:process.env.DB_PORT

})

module.exports={
    pool
}

// pool.connect()
// .then((res)=>console.log(res))
// .catch((err)=>console.log(err))