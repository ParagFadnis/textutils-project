import { useState } from "react"
import React  from 'react'

export default function About() {
    let DarkMode="Enable Dark Mode";
    let LightMode="Enable Light Mode";

    let newstate={
        color:'white',
        backgroundColor:'black'
    };

    const [btntext, setbtntext] = useState("Enable Dark Mode")

    const[mystyle,setmystyle]=useState({
        color:'black',
        backgroundColor:'white'
    })

    const handleonclick=()=>{
        if(mystyle.color=='black'){
            setmystyle({
                color:'white',
                backgroundColor:'black'

            })
            setbtntext(LightMode);
        }else{
            setmystyle({
                color:'black',
                backgroundColor:'white'
            })
            setbtntext(DarkMode)
        }
    }
    // let mystyle={
    //     color:'white',
    //     backgroundColor:'black'
    // };
    // let mystyle2={
    //     color:'red',
    //     backgroundColor:'yellow'
    // }
  return (
    <>
    
    <div className="card container" style={mystyle}>
        <div className="card-header" style={mystyle}>
            Featured
        </div>
        <div className="container" style={mystyle}>
            <h5 className="card-title">Special title treatment</h5>
            <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
            
        </div>
        
    </div>
    <div className="container my-3"> 
            <button type="button" className="btn btn-danger" onClick={handleonclick}>{btntext}</button>
    </div>
    </>
  )
}

