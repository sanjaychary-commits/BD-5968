import { useState } from 'react'
import Crud from './Crud'
import Formsubmission from './Formsubmission'
import {Routes,Route} from 'react-router-dom'
import UpdateForm from './UpdateForm'
import Login from './Login'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/Crud' element={<Crud/>}/>
      <Route path='/Formsubmission' element={<Formsubmission/>}/>
      <Route path='/UpdateForm/:id' element={<UpdateForm/>}/>

     </Routes>
   </>
  )
}

export default App
