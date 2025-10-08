import Addlist from "./addlist"
import Listshow from "./listshow"
export default function Body({data,setData,deleteuser}){
    return(
        <div className="p-10 pr-20 pl-20">
        <div className="rounded-xl bg-gray-800 mt-2 p-2 ">
       <Addlist data={data} setData={setData}/>
       <Listshow data={data} deleteuser={deleteuser}/>
       <div>
          
       </div>
        </div>
        </div>
    )
}