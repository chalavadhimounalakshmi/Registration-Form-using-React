
////Task-6 Registration Form

import React, { useState } from 'react';
import './RegistrationForm.css';

export default function RegistrationForm() {

    let [uname, setname] = useState("");
    let [pswd, setpswd] = useState("");
    let [email, setemail] = useState("");
    let [Gender, setGender] = useState("");
    let [skills, setskills] = useState([]);
    let [course, setcourse] = useState("");
    let [city, setcity] = useState("");

    let handleName = (e) => {
        setname(e.target.value);
    };

    let handlepswd = (e) => {
        setpswd(e.target.value);
    };

    let handleemail = (e) => {
        setemail(e.target.value);
    };

    let handleGender = (e) => {
        setGender(e.target.value);
    };

    let handleskills = (e) => {
        if (e.target.checked) {
            setskills([...skills, e.target.value]);
        } else {
            setskills(skills.filter((skill) => {
                return skill !== e.target.value;
            }));
        }
    };

    let handlecourse = (e) => {
        setcourse(e.target.value);
    };

    let handlecity = (e) => {
        setcity(e.target.value);
    };

    let handleSubmit = (e) => {
        e.preventDefault();

        console.log("UserName:", uname);
        console.log("Password:", pswd);
        console.log("Email:", email);
        console.log("Gender:", Gender);
        console.log("Skills:", skills);
        console.log("Course:", course);
        console.log("City:", city);
    };

    return (
        <div className="registration-page">

            <div className="registration-card">

                <h1>Registration Form</h1>
                <h5>Create Your Account</h5>

                <form onSubmit={handleSubmit}>

                    <label>User Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        onChange={handleName}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        onChange={handleemail}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        onChange={handlepswd}
                        required
                    />

                    <label>Gender</label>

                    <div className="gender-options">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                onChange={handleGender}
                                required
                            />
                            Male
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                onChange={handleGender}
                            />
                            Female
                        </label>
                    </div>

                    <label>Skills</label>

                    <div className="skills-options">
                        <label>
                            <input
                                type="checkbox"
                                value="HTML"
                                onChange={handleskills}
                            />
                            HTML
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="CSS"
                                onChange={handleskills}
                            />
                            CSS
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="JavaScript"
                                onChange={handleskills}
                            />
                            JavaScript
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="React"
                                onChange={handleskills}
                            />
                            React
                        </label>
                    </div>

                    <label>Select Course</label>

                    <select onChange={handlecourse} required>
                        <option value="">-- Select Course --</option>
                        <option value="Python Full Stack">
                            Python Full Stack
                        </option>
                        <option value="Java Full Stack">
                            Java Full Stack
                        </option>
                        <option value="MERN Stack">
                            MERN Stack
                        </option>
                        <option value="Data Science">
                            Data Science
                        </option>
                        <option value="UI/UX Design">
                            UI/UX Design
                        </option>
                    </select>

                    <label>City</label>

                    <input
                        type="text"
                        placeholder="Enter your city"
                        onChange={handlecity}
                        required
                    />

                    <button type="submit">
                        Register Now
                    </button>

                </form>

            </div>

        </div>
    );
}
