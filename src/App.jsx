import Header from './components/Header'
import './App.css'
import { useEffect, useState } from 'react'

import Bodyer from './components/Body'
function App() {

  const [data,setData] = useState(()=>{
      const saved = localStorage.getItem("saveData")
      return saved? JSON.parse(saved):[]
  })
    function deleteUser(id){
       const result =data.filter((user)=>user.id!==id)
       setData(result)
    }
   useEffect(()=>{
   localStorage.setItem("saveData",JSON.stringify(data))
   },[data])
  return (
    <>
     <Header/>
     <Bodyer data={data} deleteuser={deleteUser} setData={setData}/>
    </>
  )
}

export default App
