import React,{ useState } from 'react'



export default function TextForm(props) {
    const handleUpClick =()=>{
        console.log("Uppercase was clicked" + text);
        let newText =text.toUpperCase();
        setText(newText)
    }
    const handleLoClick =()=>{
        console.log("Lowercase was clicked" + text);
        let newText =text.toLowerCase();
        setText(newText)
    }
   
     




    const handleOnChange =(event)=>{
        console.log("On change");
        setText(event.target.value)
        
    }







    const [text, setText] = useState(" "); 
  return (
    <>
   
      <div className="container bg-info"style={{color: props.mode === 'dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">

          <textarea className="form-control " value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark'?'grey':'white',color: props.mode === 'dark'?'white':'black'}} id="mybox" rows="8"></textarea>
          <button className="btn btn-primary my-3 mx-2" onClick={handleUpClick}>Covert to uppercase</button>
           <button className="btn btn-primary my-3 mx-2" onClick={handleLoClick}>Covert to lowercase</button>
        

        </div>
      </div>
    
    <div className="container my-2 border border-info"style={{color: props.mode === 'dark'?'white':'black'}}>
      <h2 className="hello text-info" >Your text summary</h2>
      <p>{text.split(" ").length-1}words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length}mintues read</p>
      <h2 className="hello text-info" >Preview</h2>
      <p>{text.length>0?text:"your something in the textbox preview it here "}</p>
    </div>
  </>
  )
}
