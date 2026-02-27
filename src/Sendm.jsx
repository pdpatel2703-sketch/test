import React, { useState } from "react";
import { db } from "./Firebase";
import { collection, addDoc } from "firebase/firestore";

function HireEmployee() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    interviewDate: "",
    interviewTime: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendHireRequest = async () => {
    try {
      await addDoc(collection(db, "hiringRequests"), form);
      alert("Hiring email sent to employee!");
    } catch (e) {
      alert("Error: " + e.message);
    }
  };

  return (
    <div className="hire-box">
      <h2>Hire Employee</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="position" placeholder="Position" onChange={handleChange} />

      <input name="interviewDate" type="date" onChange={handleChange} />
      <input name="interviewTime" type="time" onChange={handleChange} />

      <button onClick={sendHireRequest}>Send Hiring Mail</button>
    </div>
  );
}

export default HireEmployee;
