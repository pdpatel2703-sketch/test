// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot } from "firebase/firestore";

// function AllEmployee() {
//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "employees"), (snapshot) => {
//       const list = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setEmployees(list);
//     });

//     return () => unsub();
//   }, []);

//   return (
//     <div>
//       <h3>All Employees</h3>
//       <table border="1" width="100%">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Emp ID</th>
//             <th>DOJ</th>
//             <th>DOB</th>
//           </tr>
//         </thead>

//         <tbody>
//           {employees.length === 0 ? (
//             <tr>
//               <td colSpan="6">No data found</td>
//             </tr>
//           ) : (
//             employees.map((emp) => (
//               <tr key={emp.id}>
//                 <td>{emp.name}</td>
//                 <td>{emp.email}</td>
//                 <td>{emp.phone}</td>
//                 <td>{emp.empId}</td>
//                 <td>{emp.doj}</td>
//                 <td>{emp.dob}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default AllEmployee;
import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  updateDoc,
  addDoc,
  doc,
} from "firebase/firestore";

function AllEmployee() {
  const [employees, setEmployees] = useState([]);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [empId, setEmpId] = useState("");
  const [dob, setDob] = useState("");
  const [doj, setDoj] = useState("");

  // Modes
  const [editMode, setEditMode] = useState(false);
  const [addMode, setAddMode] = useState(false);
  const [editEmpId, setEditEmpId] = useState("");

  // Fetch employees live
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "employees"), (snapshot) => {
      setEmployees(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  const clearForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setEmpId("");
    setDob("");
    setDoj("");
    setEditMode(false);
    setAddMode(false);
    setEditEmpId("");
  };

  // Start edit mode
  const startEdit = (emp) => {
    setEditMode(true);
    setAddMode(false);

    setEditEmpId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
    setPhone(emp.phone);
    setEmpId(emp.empId);
    setDob(emp.dob);
    setDoj(emp.doj);
  };

  // ➕ ADD EMPLOYEE
  const addEmployee = async () => {
    if (!name || !email || !phone) {
      alert("Please enter required fields!");
      return;
    }

    await addDoc(collection(db, "employees"), {
      name,
      email,
      phone,
      empId,
      dob,
      doj,
    });

    clearForm();
  };

  // UPDATE EMPLOYEE
  const updateEmployee = async () => {
    await updateDoc(doc(db, "employees", editEmpId), {
      name,
      email,
      phone,
      empId,
      dob,
      doj,
    });

    clearForm();
  };

  // DELETE EMPLOYEE
  const deleteEmployee = async (id) => {
    await deleteDoc(doc(db, "employees", id));
  };

  return (
    <div style={{ padding: "30px",marginRight:"-7%" }}>
      <h2>All Employees</h2>

      {/* ➕ ADD EMPLOYEE BUTTON */}
      

      {/* ADD OR EDIT FORM */}
      {(addMode || editMode) && (
        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "8px",
            width: "350px",
          }}
        >
          <h3>{editMode ? "Update Employee" : "Add Employee"}</h3>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          /><br /><br />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br /><br />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          /><br /><br />

          <input
            placeholder="Employee ID"
            value={empId}
            onChange={(e) => setEmpId(e.target.value)}
          /><br /><br />

          DOB:
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
          <br /><br />

          DOJ:
          <input type="date" value={doj} onChange={(e) => setDoj(e.target.value)} />
          <br /><br />

          {/* Buttons */}
          {editMode ? (
            <>
              <button onClick={updateEmployee}>Update</button>
              <button onClick={clearForm} style={{ marginLeft: "10px" }}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button onClick={addEmployee}>Add</button>
              <button onClick={clearForm} style={{ marginLeft: "10px" }}>
                Cancel
              </button>
            </>
          )}
        </div>
      )}

      {/* TABLE */}
      <table border="1" width="114%">
       <thead>
  <tr>
    <th>S.No</th>
    <th>Name</th>
    <th>Email</th>
    <th>Phone</th>
    <th>Emp ID</th>
    <th>DOJ</th>
    <th>DOB</th>
    <th>Actions</th>
  </tr>
</thead>


        <tbody>
  {employees.length === 0 ? (
    <tr>
      <td colSpan="8">No Employees Available</td>
    </tr>
  ) : (
    employees.map((emp, index) => (
      <tr key={emp.id}>
        <td>{index + 1}</td>   {/* Serial Number */}
        <td>{emp.name}</td>
        <td>{emp.email}</td>
        <td>{emp.phone}</td>
        <td>{emp.empId}</td>
        <td>{emp.doj}</td>
        <td>{emp.dob}</td>
        <td>
          <button
            onClick={() => {
              clearForm();
              setAddMode(true);
            }}
            style={{ marginBottom: "20px", padding: "10px 15px" }}
          >
            ADD
          </button>

          <button onClick={() => startEdit(emp)}>UPDATE</button>

          <button
            onClick={() => deleteEmployee(emp.id)}
            style={{ marginLeft: "10px", color: "red" }}
          >
            DELETE
          </button>
        </td>
      </tr>
    ))
  )}
</tbody>

      </table>
    </div>
  );
}

export default AllEmployee;

