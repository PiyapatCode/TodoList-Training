
export default function User({item,deleteuser}){
    return(
        <>
        <li className="items-center border border-solid border-gray-800
         border-l-0 border-r-0 
         border-t-0 flex justify-between p-2">
           <input type="checkbox" className="cursor-pointer w-20 h-8"/>
           
            <p>{item.name}</p>
            
                <button onClick={()=>deleteuser(item.id)} className="text-white cursor-pointer hover:bg-blue-800 bg-blue-700 p-2 rounded-xs">
                    Delete
                </button>
            
            </li>
        </>
    )
}