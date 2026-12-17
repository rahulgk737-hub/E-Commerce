import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import axios from 'axios'
const GetData = () =>{

    const[data,setData] = useState([])
  useEffect( ()=>{
    axios.get('http://localhost:4000/weather')
    .then((res) => setData(res.data))
  },[])

    return(
        <>
        <table>
            <thead>
                <tr>
                <td>Name</td>
                <td>Temp</td>
                {/*<td>Id</td> */}
        </tr>
            </thead>
        </table>
        <div>
            {
                data.map((i) =>{
                    return(
                        <>
                        <tbody>
                            <td>{i.name}</td>
                            <td>{i.city}</td>
                           {/* <td>{i.id}</td> */ }
                        </tbody>
                        </>
                    )
                })
            }
        </div>
        </>
    )
}
export default GetData
