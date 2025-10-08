import User from "./User"
export default function Listshow({data,deleteuser}){
    return(
        <div className="bg-white rounded-xl mt-5 ">
          <ul>
            {data.map((item)=>(
              <User key={item.id} deleteuser={deleteuser} item={item}/>
          ))}
            
          </ul>
          
        </div>
    )
}