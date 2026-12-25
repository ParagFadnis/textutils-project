import React,{useState} from 'react'


export default function TextForm(props) {
    
    const[text,settext]=useState("Enter the text");
    const handleupclick=()=>{
        console.log("Clicked");
        let newText=text.toUpperCase();
        settext(newText);
    }
    const handleonchange=(event)=>{
        console.log("On Change");
        settext(event.target.value);
    }
  return (
    <>
    <div className="form-group" style={{backgroundColor:props.mode==='dark'?'black':'white',color:props.mode==='dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
        <textarea className="form-control" id="mybox" rows="8" value={text} onChange={handleonchange} style={{backgroundColor:props.mode==='dark'?'black':'white',color:props.mode==='dark'?'white':'black'}}></textarea>
        <button className="btn btn-primary" onClick={handleupclick}>Convert to uppercase</button>
    </div>

    <div className="container my-3" style={{backgroundColor:props.mode==='dark'?'black':'white',color:props.mode==='dark'?'white':'black'}}>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").length} minutes will be required</p>
    </div>

    </>
  )
}
