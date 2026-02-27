
// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot, addDoc, doc, getDoc } from "firebase/firestore";
// import { useParams } from "react-router-dom";

// export default function TaskPage() {
//   const { id } = useParams(); // employee doc id
//   const [employeeName, setEmployeeName] = useState("");
//   const [tasks, setTasks] = useState([]);
//   const [form, setForm] = useState({
//     dueDate: "",
//     assignee: "",
//     note: "",
//     status: "",
//     empId: "",
//   });

//   useEffect(() => {
//     if (!id) return;

//     // Load employee data
//     const loadEmployee = async () => {
//       try {
//         const empRef = doc(db, "employees", id);
//         const snap = await getDoc(empRef);
//         if (snap.exists()) {
//           const data = snap.data();
//           setEmployeeName(data.name);
//           setForm((prev) => ({ ...prev, assignee: data.name, empId: data.empId }));
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     loadEmployee();

//     // Listen to tasks for this employee from the global tasks collection
//     const taskQuery = collection(db, "tasks");
//     const unsub = onSnapshot(taskQuery, (snapshot) => {
//       const filteredTasks = snapshot.docs
//         .map((doc) => ({ id: doc.id, ...doc.data() }))
//         .filter((task) => task.empId === form.empId);
//       setTasks(filteredTasks);
//     });

//     return () => unsub();
//   }, [id, form.empId]);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.dueDate || !form.status || !form.assignee || !form.empId) {
//       alert("Please fill all required fields including Employee ID");
//       return;
//     }

//     try {
//       const taskRef = collection(db, "tasks");
//       const newTask = {
//         dueDate: form.dueDate,
//         assignee: form.assignee,
//         note: form.note || "",
//         status: form.status,
//         empId: form.empId,
//         createdBy: "Admin",
//         createdDate: new Date().toLocaleDateString(),
//       };
//       await addDoc(taskRef, newTask);
//       alert("Task Added Successfully!");
//       setForm({ ...form, dueDate: "", note: "", status: "" });
//     } catch (err) {
//       console.error("Error adding task:", err);
//     }
//   };

//   return (
//     <div className="page-center">
//       <div className="task-container">
//         <h2>Tasks for: {employeeName}</h2>

//         <form onSubmit={handleSubmit} className="employee-form">
//           <div>
//             <label>Employee ID:</label>
//             <input type="text" name="empId" value={form.empId} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Due Date:</label>
//             <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Assignee:</label>
//             <input type="text" name="assignee" value={form.assignee} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Note:</label>
//             <input type="text" name="note" value={form.note} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Status:</label>
//             <select name="status" value={form.status} onChange={handleChange}>
//               <option value="">Select Status</option>
//               <option value="Pending">Pending</option>
//               <option value="In-Progress">In-Progress</option>
//               <option value="Completed">Completed</option>
//             </select>
//           </div>
//           <button type="submit">Add Task</button>
//         </form>

//         <div className="task-table-box">
//           <h3>Task List</h3>
//           <table>
//             <thead>
//               <tr>
//                 <th>Due Date</th>
//                 <th>Assignee</th>
//                 <th>Note</th>
//                 <th>Status</th>
//                 <th>Employee ID</th>
//                 <th>Created By</th>
//                 <th>Created Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {tasks.length > 0 ? (
//                 tasks.map((t) => (
//                   <tr key={t.id}>
//                     <td>{t.dueDate}</td>
//                     <td>{t.assignee}</td>
//                     <td>{t.note}</td>
//                     <td>{t.status}</td>
//                     <td>{t.empId}</td>
//                     <td>{t.createdBy}</td>
//                     <td>{t.createdDate}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7">No tasks added yet</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, onSnapshot, addDoc, doc, getDoc, query, where } from "firebase/firestore";
import { useParams } from "react-router-dom";

export default function TaskPage() {
  const { id } = useParams(); // Employee doc id from URL
  const [employeeName, setEmployeeName] = useState("");
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    dueDate: "",
    assignee: "",
    note: "",
    status: "",
    empId: "",
  });

  // Track the empId used for task filtering
  const [filterEmpId, setFilterEmpId] = useState("");

  // Load employee info if id is passed in URL
  useEffect(() => {
    if (!id) return;

    const loadEmployee = async () => {
      try {
        const empRef = doc(db, "employees", id);
        const snap = await getDoc(empRef);
        if (snap.exists()) {
          const data = snap.data();
          setEmployeeName(data.name);
          setForm((prev) => ({
            ...prev,
            assignee: data.name,
            empId: data.empId,
          }));
          setFilterEmpId(data.empId); // Set empId for task filtering
        }
      } catch (err) {
        console.error(err);
      }
    };

    loadEmployee();
  }, [id]);

  // Listen to tasks whenever filterEmpId changes
  useEffect(() => {
    if (!filterEmpId) return;

    const taskQuery = query(collection(db, "tasks"), where("empId", "==", filterEmpId));

    const unsub = onSnapshot(taskQuery, (snapshot) => {
      const taskList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setTasks(taskList);
    });

    return () => unsub();
  }, [filterEmpId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // If admin edits Employee ID, update the task filter
    if (name === "empId") {
      setFilterEmpId(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.dueDate || !form.status || !form.assignee || !form.empId) {
      alert("Please fill all required fields including Employee ID");
      return;
    }

    try {
      const taskRef = collection(db, "tasks");
      const newTask = {
        dueDate: form.dueDate,
        assignee: form.assignee,
        note: form.note || "",
        status: form.status,
        empId: form.empId,
        createdBy: "Admin",
        createdDate: new Date().toLocaleDateString(),
      };
      await addDoc(taskRef, newTask);
      alert("Task Added Successfully!");
      setForm((prev) => ({ ...prev, dueDate: "", note: "", status: "" }));
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  return (
    <div className="page-center">
      <div className="task-container">
        <h2>Tasks for: {employeeName}</h2>

        <form onSubmit={handleSubmit} className="employee-form">
          <div>
            <label>Employee ID:</label>
            <input type="text" name="empId" value={form.empId} onChange={handleChange} />
          </div>
          <div>
            <label>Due Date:</label>
            <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
          </div>
          <div>
            <label>Assignee:</label>
            <input type="text" name="assignee" value={form.assignee} onChange={handleChange} />
          </div>
          <div>
            <label>Note:</label>
            <input type="text" name="note" value={form.note} onChange={handleChange} />
          </div>
          <div>
            <label>Status:</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <button type="submit">Add Task</button>
        </form>

        <div className="task-table-box">
          <h3>Task List</h3>
          <table>
            <thead>
              <tr>
                <th>Due Date</th>
                <th>Assignee</th>
                <th>Note</th>
                <th>Status</th>
                <th>Employee ID</th>
                <th>Created By</th>
                <th>Created Date</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? (
                tasks.map((t) => (
                  <tr key={t.id}>
                    <td>{t.dueDate}</td>
                    <td>{t.assignee}</td>
                    <td>{t.note}</td>
                    <td>{t.status}</td>
                    <td>{t.empId}</td>
                    <td>{t.createdBy}</td>
                    <td>{t.createdDate}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No tasks added yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
