import {useState} from 'react'
import './Form.css';



function Form({
    label = "Input Text Here",
    placeholder = "Write your text in this box.",
    showAlert
}) {
    const [text,setText] = useState("");

    const handleUpperCase = ()=>{
        console.log("Upper Case was clicked");
        showAlert("Text changed to UPPERCASE.","success");
        setText(text.toUpperCase());
    }

    const handleOnChange = (event) => {
        console.log("On change triggered");
        let currText = event.target.value;
        setText(currText);

    }

    const handleLowerCase = () =>{
        console.log("lower case was clicked");
        showAlert("Text changed to lowercase.","success");
        setText(text.toLowerCase());
    }

    const handleClear = () =>{
        console.log("Text area cleared");
        showAlert("Text cleared.","success");
        setText("");
    }

    const handleFindEmails = () =>{
        console.log("Find emails called");
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        const foundEmails = text.match(emailRegex);

        if (foundEmails) {
            setText(foundEmails.join("\n"));
            showAlert("Emails found","success");
        } else {
            setText("No emails found.");
            showAlert("No Emails found.","warning");
        }
    }

    const handleRemoveSpaces = () =>{
        console.log("Remove spaces called.");
        const textArr = text.split(" ");
        setText(textArr.filter(ele => ele!=="").join(" "));
    }
  return (
    <>
        <div className="form-field my-5 ">
        <label htmlFor="fieldTextarea" className="form-label">{label}</label>
        <textarea className="form-control" value= {text} onChange={handleOnChange} id="fieldTextarea" rows="10" placeholder={placeholder}></textarea>
        </div>
        <div className="buttons">
        <button className="btn btn-solid theme-primary" onClick={handleUpperCase} >UPPER CASE</button>
        <button className="btn btn-solid theme-primary" onClick={handleLowerCase}>lower case</button>
        <button className="btn btn-solid theme-primary" onClick={handleRemoveSpaces}>Remove Extra Spaces</button>
        <button className="btn btn-solid theme-primary" onClick={handleFindEmails}>Find Emails</button>
        <button type="button" className="btn-outline theme-danger" onClick={handleClear}>Clear Text</button>
        </div>
        <div className="container my-5">
            <h4>Your text contains {text.length===0? 0:text.trim().split(" ").length} words and {text.length} characters.</h4>
            <h4>Average reading time: {text.length===0? 0:Math.floor((text.trim().split(" ").length)/183)} mins and {text.length===0? 0:Math.floor((((text.trim().split(" ").length)%183)/183)*60)} secs</h4>
            <h3>Your Text:</h3>
            <p>{text}</p>
        </div>
    </>
  )
}

export default Form;
