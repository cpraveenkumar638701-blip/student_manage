
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./../StudentForm.css";

function StudentForm() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    course: "",
    address: ""
  });

 
  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedStudents =
      JSON.parse(localStorage.getItem("students")) || [];

    const newStudent = {
      id: Date.now(),
      ...student
    };
    
    const updatedStudents = [...savedStudents, newStudent];
    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("Student registered successfully!");

    
    navigate("/studentlist");
  };

  return (
    <div className="student-page">
        <Navbar/>
      <div className="student-card">

        <h1>Student Registration Form</h1>
        <p className="subtitle">
          Enter student details below
        </p>

        <form onSubmit={handleSubmit}>

       
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={student.phone}
              onChange={handleChange}
              placeholder="Enter 10 digit phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={student.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={student.dob}
              onChange={handleChange}
              required
            />
          </div>

          {/* Course */}
          <div className="form-group">
            <label>Course</label>
            <select
              name="course"
              value={student.course}
              onChange={handleChange}
              required
            >
             <optgroup label="UG Courses">
    <option value="BA English">BA English</option>
    <option value="BA Tamil">BA Tamil</option>
    <option value="BSc Computer Science">BSc Computer Science</option>
    <option value="BSc Mathematics">BSc Mathematics</option>
    <option value="BSc Physics">BSc Physics</option>
    <option value="BSc Chemistry">BSc Chemistry</option>
    <option value="BCA">BCA</option>
    <option value="BCom">BCom</option>
    <option value="BCom CA">BCom CA</option>
    <option value="BBA">BBA</option>
    <option value="BE Computer Science">BE Computer Science</option>
    <option value="BTech IT">BTech IT</option>
  </optgroup>

  <optgroup label="PG Courses">
    <option value="MCA">MCA</option>
    <option value="MBA">MBA</option>
    <option value="MSc Computer Science">MSc Computer Science</option>
    <option value="MSc Mathematics">MSc Mathematics</option>
    <option value="MCom">MCom</option>
    <option value="MA English">MA English</option>
    <option value="MTech IT">MTech IT</option>
  </optgroup>

  <optgroup label="Medical Courses">
    <option value="MBBS">MBBS</option>
    <option value="BDS">BDS</option>
    <option value="BSc Nursing">BSc Nursing</option>
    <option value="B.Pharm">B.Pharm</option>
    <option value="BPT">BPT</option>
  </optgroup>
</select>
          </div>

          {}
          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={student.address}
              onChange={handleChange}
              placeholder="Enter address"
              rows="3"
              required
            />
          </div>

          {}
          <button type="submit" className="register-btn">
            Register Student
          </button>

        </form>
      </div>
    </div>
  );
}

export default StudentForm;

