




// AdminLeaveRequests.jsx
// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";

// function AdminLeaveRequests() {
//   const [requests, setRequests] = useState([]);

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
//       setRequests(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
//     });
//     return () => unsub();
//   }, []);

//   const updateStatus = async (id, status) => {
//     await updateDoc(doc(db, "leaveRequests", id), { status });
//   };

//   return (
//     <div>
//       <h2>All Leave Requests</h2>

//       <table border="1" cellPadding="10">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Employee ID</th>
//             <th>Reason</th>
//             <th>Dates</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {requests.map((req) => (
//             <tr key={req.id}>
//               <td>{req.name}</td>
//               <td>{req.empId}</td>
//               <td>{req.reason}</td>
//               <td>{req.fromDate} to {req.toDate}</td>
//               <td>{req.status}</td>

//               <td>
//                 <button onClick={() => updateStatus(req.id, "Approved")}>
//                   Approve
//                 </button>

//                 <button onClick={() => updateStatus(req.id, "Rejected")}>
//                   Reject
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default AdminLeaveRequests;


// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";

// function AdminLeaveRequests() {
//   const [requests, setRequests] = useState([]);

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "leaveRequests"), (snap) => {
//       setRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
//     });
//     return () => unsub();
//   }, []);

//   const updateStatus = async (id, status) => {
//     await updateDoc(doc(db, "leaveRequests", id), { status });
//   };

//   return (
//     <div>
//       <h2>All Leave Requests</h2>

//       {requests.map((r) => (
//         <div key={r.id}>
//           <p><b>{r.name}</b> ({r.empId})</p>
//           <p>{r.reason}</p>
//           <p>Status: {r.status}</p>

//           <button onClick={() => updateStatus(r.id, "Approved")}>Approve</button>
//           <button onClick={() => updateStatus(r.id, "Rejected")}>Reject</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminLeaveRequests;



// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import {
//   collection,
//   onSnapshot,
//   updateDoc,
//   doc
// } from "firebase/firestore";

// function AdminLeaveRequests() {
//   const [requests, setRequests] = useState([]);

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "leaveRequests"), (snap) => {
//       setRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
//     });

//     return () => unsub();
//   }, []);

//   const updateStatus = async (id, status) => {
//     await updateDoc(doc(db, "leaveRequests", id), { status });
//   };

//   return (
//     <div>
//       <h2>Leave Requests</h2>

//       {requests.map((req) => (
//         <div key={req.id} style={{ border: "1px solid black", margin: 10, padding: 10 }}>
//           <p><b>Name:</b> {req.name}</p>
//           <p><b>Emp ID:</b> {req.empId}</p>
//           <p><b>Reason:</b> {req.reason}</p>
//           <p><b>From:</b> {req.fromDate}</p>
//           <p><b>To:</b> {req.toDate}</p>
//           <p><b>Status:</b> {req.status}</p>

//           <button onClick={() => updateStatus(req.id, "Approved")}>Approve</button>
//           <button onClick={() => updateStatus(req.id, "Rejected")}>Reject</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminLeaveRequests;


import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";

function AdminLeaveRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "leaveRequests"), (snap) => {
      setRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "leaveRequests", id), { status });
  };

  return (
    <div className="leave-page">
      <div className="navbar">
          <h3 className="emp">Welcome, Admin</h3>
          {/* <button className="logout-btn">Logout</button> */}
        </div>

      <h2 className="leave-title">Leave Requests</h2>

      <div className="leave-list">
        {requests.map((req) => (
          <div
            key={req.id}
            className={`leave-card ${req.status?.toLowerCase()}`}
          >
            <p><b>Name:</b> {req.name}</p>
            <p><b>Emp ID:</b> {req.empId}</p>
            <p><b>Reason:</b> {req.reason}</p>
            <p><b>From:</b> {req.fromDate}</p>
            <p><b>To:</b> {req.toDate}</p>
            <p><b>Status:</b> <span className="badge">{req.status}</span></p>

            <div className="btn-group">
              <button
                className="approve-btn"
                onClick={() => updateStatus(req.id, "Approved")}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => updateStatus(req.id, "Rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminLeaveRequests;
