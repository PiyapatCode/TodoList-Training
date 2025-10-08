import { useState } from "react"
export default function Addlist({data,setData}){
   const [name,setName] = useState("")
   function saveData(e){
      e.preventDefault()
      const person ={
         id:data.length+1,
         name:name
      }
      setData([...data,person])
      setName("")
   }
   return(
       <form onSubmit={saveData}>
         <div className="w-full flex bg-white p-2 border border-white justify-between rounded-xl">
            <div className="content-center">
            <label className="ml-3 mr-4" >Name</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className="w-65 outline-none border rounded-xs"/>
            </div>
            <button disabled={name.trim()===""} type="submit" className={`text-white cursor-pointer 
            mr-3 ${name.trim()===""?"bg-gray-500":"bg-blue-800"} rounded-xs p-2`}
            >ADD</button>
         </div>
       
       </form>
    )
}