import "./about.css"
function About(){
    return(
        <div className="diary-empty-info">
            <h2>About This Project</h2>
            <p>I built this Digital Diary app for my practice purpose to 
                apply core frontend concepts and showcase more projects.</p>

                <h4>Note :-</h4>
                <p>I have used AI Tool(Gemini) for Styling Purpose only.</p>
                <p>Every Logic Written by Myself only. </p>
            <h3>Features Added</h3>
            <ul>
                <li>Create entries with content and date (with empty-field and 
                    future-date checks)</li>
                <li>Select any date to view its entry, edit/update it, 
                    or delete it</li>
                <li>Save entries and Light/Dark theme in localStorage</li>
                <li>Navigate between diary and login with basic login state</li>
            </ul>
            <h3>Upcoming Feature</h3>
            <p>Individual user logins with a backend so every user logs 
                in separately and only accesses their own data.</p>

            <h3>Technologies Used</h3>
            <p>React, React Router, JavaScript (ES6+), HTML, CSS ,Gemini AI ( used for styles only )</p>
            <h3>Main React Topics Used</h3>
            <p>Context API (createContext, useContext), useState, useEffect, 
                React Router, conditional rendering, and list rendering 
                (.map)</p>
            <h3>Links & Contact</h3>
            <div className="diary-empty-links">
                <a href="https://www.linkedin.com/in/krishna-setti/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://github.com/Krishna4307" target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://krishna4307.github.io/My-Updated-portfolio/" target="_blank" rel="noreferrer">Portfolio</a>
                <a href="tel:+917993428895">+91 7993428895</a>
                <a href="mailto:ramakrishnasetti547@gmail.com">ramakrishnasetti547@gmail.com</a>
            </div>
        </div>
    )
}
export default About;