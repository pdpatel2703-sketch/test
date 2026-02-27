import React, { useState, useEffect } from "react";
import { db } from "./Firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

export default function AdminHolidayPage() {
  const [holidayName, setHolidayName] = useState("");
  const [holidayDate, setHolidayDate] = useState("");
  const [holidays, setHolidays] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "Holiday"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setHolidays(list);
    });

    return () => unsub();
  }, []);

  // -----------------------
  // Add Holiday
  // -----------------------
  const addHoliday = async () => {
    if (!holidayName || !holidayDate) {
      alert("Please fill both fields");
      return;
    }

    await addDoc(collection(db, "Holiday"), {
      name: holidayName,
      date: holidayDate,
      createdAt: serverTimestamp(),
    });

    setHolidayName("");
    setHolidayDate("");
  };

  // -----------------------
  // Delete Holiday
  // -----------------------
  const deleteHoliday = async (id) => {
    await deleteDoc(doc(db, "Holiday", id));
  };

  return (
    <div style={{marginInlineStart:"475px",marginTop:"60px"}}>
    <div style={{ padding: "20px" , }}>
       <div className="navbar">
          <h3 className="emp">Welcome, Admin</h3>
          {/* <button className="logout-btn">Logout</button> */}
        </div>
      <h2>Admin – Add Holiday</h2>

      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          width: "350px",
        
        }}
      >
        <label>Holiday Name</label>
        <input
          type="text"
          value={holidayName}
          onChange={(e) => setHolidayName(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            marginTop: "4px",
          }}
        />

        <label>Holiday Date</label>
        <input
          type="date"
          value={holidayDate}
          onChange={(e) => setHolidayDate(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            marginTop: "4px",
          }}
        />

        <button
          onClick={addHoliday}
          style={{
            width: "100%",
            padding: "10px",
            background: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add Holiday
        </button>
      </div>

      <h3>Holiday List</h3>

      {holidays.length === 0 && <p>No holidays added yet.</p>}

      {holidays.map((h) => (
        <div
          key={h.id}
          style={{
            marginBottom: "10px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            width: "350px",
          }}
        >
          <strong>{h.name}</strong> <br />
          <small>📅 {h.date}</small>

          <button
            onClick={() => deleteHoliday(h.id)}
            style={{
              float: "right",
              background: "red",
              color: "white",
              padding: "5px 10px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
    </div>
  );
}
