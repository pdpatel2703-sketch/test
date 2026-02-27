
// import React, { useEffect, useState } from "react";
// import { db, auth } from "./Firebase";
// import { collection, query, where, onSnapshot } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";

// function EmployeeLeaveStatus() {
//   const [requests, setRequests] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
//       if (!user) {
//         setRequests([]);
//         setLoading(false);
//         return;
//       }

//       const q = query(
//         collection(db, "leaveRequests"),
//         where("uid", "==", user.uid)   // ← SHOW ONLY CURRENT EMPLOYEE DATA
//       );

//       const unsubscribeFirestore = onSnapshot(q, (snapshot) => {
//         const data = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));

//         setRequests(data);
//         setLoading(false);
//       });

//       return () => unsubscribeFirestore();
//     });

//     return () => unsubscribeAuth();
//   }, []);

//   if (loading) {
//     return <h2 style={{ marginLeft: 20 }}>Loading...</h2>;
//   }

//   return (
//     <div style={{ marginLeft: "20px", padding: "20px" }}>
//       <h1 style={{ fontSize: "40px", fontWeight: "bold" }}>My Leave Status</h1>

//       {requests.length === 0 ? (
//         <p style={{ fontSize: "18px", marginTop: "20px" }}>
//           No leave request found.
//         </p>
//       ) : (
//         requests.map((req) => (
//           <div
//             key={req.id}
//             style={{
//               background: "#fff",
//               width: "350px",
//               padding: "20px",
//               borderRadius: "10px",
//               marginTop: "20px",
//               boxShadow: "0 0 8px rgba(0,0,0,0.1)",
//             }}
//           >
//             <p><strong>Name:</strong> {req.name}</p>
//             <p><strong>Reason:</strong> {req.reason}</p>
//             <p><strong>From:</strong> {req.fromDate}</p>
//             <p><strong>To:</strong> {req.toDate}</p>
//             <p>
//               <strong>Status:</strong>{" "}
//               <span
//                 style={{
//                   color:
//                     req.status === "Approved"
//                       ? "green"
//                       : req.status === "Rejected"
//                       ? "red"
//                       : "orange",
//                 }}
//               >
//                 {req.status}
//               </span>
//             </p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default EmployeeLeaveStatus;


import React, { useEffect, useState } from "react";
import { db, auth } from "./Firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import "./App.css";   // <<< ADD THIS

function EmployeeLeaveStatus() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setRequests([]);
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, "leaveRequests"),
        where("uid", "==", user.uid)
      );

      const unsubscribeFirestore = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setRequests(data);
        setLoading(false);
      });

      return () => unsubscribeFirestore();
    });

    return () => unsubscribeAuth();
  }, []);

  if (loading) {
    return <h2 style={{ marginLeft: 20 }}>Loading...</h2>;
  }

  return (
    <div>
    <nav className="navbar">
  <div className="logo">HR Management System</div></nav>
  <div className="leave-status-page">
      <h1 className="leave-status-title">My Leave Status</h1>

      <div className="leave-cards-container">
        {requests.length === 0 ? (
          <p className="no-request">No leave request found.</p>
        ) : (
          requests.map((req) => (
            <div key={req.id} className="leave-card">
              <p><strong>Name:</strong> {req.name}</p>
              <p><strong>Reason:</strong> {req.reason}</p>
              <p><strong>From:</strong> {req.fromDate}</p>
              <p><strong>To:</strong> {req.toDate}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    req.status === "Approved"
                      ? "status-approved"
                      : req.status === "Rejected"
                      ? "status-rejected"
                      : "status-pending"
                  }
                >
                  {req.status}
                </span>
              </p>
            </div>
          ))
        )}
      </div>
  </div>
  </div>
);

}

export default EmployeeLeaveStatus;
