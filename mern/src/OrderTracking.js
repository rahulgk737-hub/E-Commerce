import React from "react";
import { useEffect,useState } from "react";
import axios from 'axios'
const OrderTracking = () =>{
    const[orders,setOrders] = useState([]);
    const[search,setSearch] = useState("");
    useEffect(()=>{
        axios.get("http://localhost:4000/")
         .then((res) =>{setOrders(res.data)})
    },[])

const post = () =>{
    axios.post("http://localhost:4000/contact",
        {
            "name" :"steve",
            "role" : "babysitter"
        }
    )
}



    const find = orders.filter((item)=> item.orderId.toString().includes(search))
 return(
    <>
    <input onChange={(e)=>setSearch(e.target.value)}/>
    {/* {search} */}
   {find.map((i)=>{
    return(
        <>
       <p>{i.orderstatus}</p>
        </>
    )
   })}
   <button onClick={post}>Click</button>
    </>
)
}
export default OrderTracking