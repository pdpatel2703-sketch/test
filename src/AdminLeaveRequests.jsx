import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, onSnapshot } from "firebase/firestore";

function AdminLeaveList() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRequests(list);
    });

    return () => unsub();
  }, []);

  return (
    <div className="admin-container">
      <h2>Leave Requests</h2>

      {requests.length === 0 ? (
        <p>No Leave Requests</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Name</th>
              <th>Emp ID</th>
              <th>Reason</th>
              <th>From</th>
              <th>To</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td>{req.name}</td>
                <td>{req.empId}</td>
                <td>{req.reason}</td>
                <td>{req.fromDate}</td>
                <td>{req.toDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminLeaveList;
