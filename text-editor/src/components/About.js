function About() {
  return (
    <div className="container ">
        <h2>About Us</h2>
        <div className="accordion">
            <details className="accordion-item" name="accordionExample" open>
                <summary className="accordion-header">
                    What is TextEditor?
                    <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
                </summary>
            <div className="accordion-body">
            <p>TextEditor allows you to analyze and modify the text you enter. You can change it to UPPERCASE, lowercase, remove extra spaces, find any emails present in the text, see the word and character count and also see how long it would take an average person to read the entire text.</p> 
            </div>
            </details>
            <details className="accordion-item" name="accordionExample">
            <summary className="accordion-header">
            Why TextEditor
            <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
            </summary>
            <div className="accordion-body">
            <p>I built this tool in my react learning journey. This the first thing I have built using react where i got to learn about basics of react, useState, useEffect and routing</p> 
            </div>
            </details>
            <details className="accordion-item" name="accordionExample">
            <summary className="accordion-header">
            Who am I?
            <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
            </summary>
            <div className="accordion-body">
            <p>My name is Prince Negi and currently I am final year CSE student at VIT Bhopal. I wish to learn a lot more about react in the upcoming time. Thank you for your time.</p>
            </div>
            </details>
        </div>

    </div>
  )
}

export default About;
