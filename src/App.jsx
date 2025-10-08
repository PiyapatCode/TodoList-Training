import Header from './components/Header'
import './App.css'
import { useState } from 'react'

import Bodyer from './components/Body'
function App() {

  const [data,setData] = useState([
    {}])
    function deleteUser(id){
       const result =data.filter((user)=>user.id!==id)
       setData(result)
    }
   
  return (
    <>
     <Header/>
     <Bodyer data={data} deleteuser={deleteUser} setData={setData}/>
    </>
  )
}

export default App
