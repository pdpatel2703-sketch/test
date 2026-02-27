
// import React, { useEffect, useState } from "react";
// import { auth, db } from "./Firebase";
// import { collection, query, where, onSnapshot, getDocs } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import "./App.css";

// export default function ProfilePage() {
//   const [profile, setProfile] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [loadingTasks, setLoadingTasks] = useState(false);

//   useEffect(() => {
//     const unsubAuth = onAuthStateChanged(auth, async (user) => {
//       if (user?.email) {
//         await fetchEmployee(user.email);
//       }
//     });
//     return () => unsubAuth();
//   }, []);

//   const fetchEmployee = async (email) => {
//     try {
//       const empQuery = query(collection(db, "employees"), where("email", "==", email));
//       const snap = await getDocs(empQuery);

//       if (!snap.empty) {
//         const empSnap = snap.docs[0];
//         const empData = empSnap.data();

//         setProfile({ id: empSnap.id, ...empData });

//         loadTasks(empData.empId);
//       }
//     } catch (err) {
//       console.error("Error fetching employee:", err);
//     }
//   };

//   const loadTasks = (empId) => {
//     setLoadingTasks(true);

//     const taskQuery = query(collection(db, "tasks"), where("empId", "==", empId));

//     const unsubTasks = onSnapshot(
//       taskQuery,
//       (snapshot) => {
//         const taskList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//         setTasks(taskList);
//         setLoadingTasks(false);
//       },
//       (err) => {
//         console.error("Error loading tasks:", err);
//         setLoadingTasks(false);
//       }
//     );

//     return () => unsubTasks();
//   };

//   if (!profile) return <div className="loading">Loading Profile...</div>;
// function Info({ label, value }) {
//   return (
//     <div className="details-box">
//       <p className="details-label">{label}</p>
//       <p className="details-value">{value || "-"}</p>
//     </div>
//   );
// }

//   return (
//     <div className="profile-container">
//       <div className="max-container">

//         {/* ==== PROFILE CARD ==== */}
//         <div className="card">
//           <div className="profile-header">

//             {/* Left Side */}
//             <div className="profile-left">
//               <img
//                 src={profile.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//                 alt="Profile"
//                 className="profile-photo"
//               />
//               <h2 className="profile-name">{profile.name}</h2>
//               <p className="profile-role">Employee Profile</p>
//             </div>

//             {/* Right Side */}
//             <div className="profile-details">
//               <h3 className="profile-details-title">Profile Information</h3>

//               <div className="details-grid">
//                 <Info label="Employee ID" value={profile.empId} />
//                 <Info label="Phone" value={profile.phone} />
//                 <Info label="Email" value={profile.email} />
//                 <Info label="Date of Joining" value={profile.doj} />
//                 <Info label="Date of Birth" value={profile.dob} />
//                 <Info label="Title" value={profile.title} />
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* ==== TASK TABLE ==== */}
//         <div className="card">
//           <h3 className="profile-details-title">Assigned Tasks</h3>

//           <div className="table-container">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <Th title="Due Date" />
//                   <Th title="Assignee" />
//                   <Th title="Note" />
//                   <Th title="Status" />
//                   <Th title="Priority Type" />
//                   <Th title="Created Date" />
//                   <Th title="Created By" />
//                 </tr>
//               </thead>
//               <tbody>
//                 {loadingTasks ? (
//                   <tr>
//                     <td colSpan={7} className="no-data">Loading Tasks...</td>
//                   </tr>
//                 ) : tasks.length === 0 ? (
//                   <tr>
//                     <td colSpan={7} className="no-data">No Tasks Found</td>
//                   </tr>
//                 ) : (
//                   tasks.map((task) => (
//                     <tr key={task.id}>
//                       <Td value={formatDate(task.dueDate)} />
//                       <Td value={task.assignee} />
//                       <Td value={task.note} />
//                       <Td value={task.status} />
//                       <Td value={task.priority} />
//                       <Td value={formatDate(task.createdDate)} />
//                       <Td value={task.createdBy} />
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// /* ==== SMALL COMPONENTS ==== */
// function Info({ label, value }) {
//   return (
//     <div>
//       <p className="details-label">{label}</p>
//       <p className="details-value">{value || "-"}</p>
//     </div>
//   );
// }

// function Th({ title }) {
//   return <th>{title}</th>;
// }

// function Td({ value }) {
//   return <td>{value || "-"}</td>;
// }

// function formatDate(ts) {
//   if (!ts) return "-";
//   if (ts.toDate) return ts.toDate().toLocaleDateString();
//   return new Date(ts).toLocaleDateString();
// }
// import React, { useEffect, useState } from "react";
// import { auth, db } from "./Firebase";
// import {
//   collection,
//   query,
//   where,
//   onSnapshot,
//   getDocs,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import "./App.css";

// export default function ProfilePage() {
//   const [profile, setProfile] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [loadingTasks, setLoadingTasks] = useState(false);
//   const [uploading, setUploading] = useState(false);

//   // ===================== AUTH LISTENER =====================
//   useEffect(() => {
//     const unsubAuth = onAuthStateChanged(auth, async (user) => {
//       if (user?.email) {
//         await fetchEmployee(user.email);
//       }
//     });

//     return () => unsubAuth();
//   }, []);

//   // ===================== FETCH EMPLOYEE =====================
//   const fetchEmployee = async (email) => {
//     try {
//       const empQuery = query(
//         collection(db, "employees"),
//         where("email", "==", email)
//       );

//       const snap = await getDocs(empQuery);

//       if (!snap.empty) {
//         const empSnap = snap.docs[0];
//         const empData = empSnap.data();

//         setProfile({ id: empSnap.id, ...empData }); // Set profile
//         loadTasks(empData.empId); // Load tasks
//       }
//     } catch (err) {
//       console.error("Error fetching employee:", err);
//     }
//   };

//   // ===================== LOAD TASKS =====================
//   const loadTasks = (empId) => {
//     setLoadingTasks(true);

//     const taskQuery = query(
//       collection(db, "tasks"),
//       where("empId", "==", empId)
//     );

//     return onSnapshot(
//       taskQuery,
//       (snapshot) => {
//         const taskList = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setTasks(taskList);
//         setLoadingTasks(false);
//       },
//       (err) => {
//         console.error("Error loading tasks:", err);
//         setLoadingTasks(false);
//       }
//     );
//   };

//   // ===================== UPLOAD PROFILE PHOTO (base64 -> Firestore) =====================
//   const handlePhotoUpload = async (e) => {
//     const file = e.target.files && e.target.files[0];
//     if (!file || !profile) return;

//     // Optional: limit file size (e.g., 1.5MB) to avoid huge Firestore docs
//     const MAX_BYTES = 1.5 * 1024 * 1024; // 1.5MB
//     if (file.size > MAX_BYTES) {
//       alert("Image too large. Please choose an image smaller than 1.5 MB.");
//       return;
//     }

//     try {
//       setUploading(true);

//       // Read file as Data URL
//       const dataUrl = await readFileAsDataURL(file);

//       // Update Firestore document with dataUrl (string)
//       await updateDoc(doc(db, "employees", profile.id), {
//         photo: dataUrl,
//       });

//       // Update UI instantly
//       setProfile((prev) => ({ ...prev, photo: dataUrl }));

//       alert("Profile photo updated successfully!");
//     } catch (err) {
//       console.error("Upload Error:", err);
//       alert("Error uploading photo. See console for details.");
//     } finally {
//       setUploading(false);
//       // reset input value so same file can be chosen again if needed
//       if (e.target) e.target.value = "";
//     }
//   };

//   // helper to read file as data URL
//   const readFileAsDataURL = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onerror = () => {
//         reader.abort();
//         reject(new DOMException("Problem reading file."));
//       };
//       reader.onload = () => {
//         resolve(reader.result);
//       };
//       reader.readAsDataURL(file);
//     });

//   if (!profile) return <div className="loading">Loading Profile...</div>;

//   // ===================== SMALL INFO COMPONENT =====================
//   function Info({ label, value }) {
//     return (
//       <div className="details-box">
//         <p className="details-label">{label}</p>
//         <p className="details-value">{value || "-"}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="profile-container">
//       <div className="max-container">

//         {/* ============== PROFILE CARD ============== */}
//         <div className="card">
//           <div className="profile-header">

//             {/* LEFT SIDE */}
//             <div className="profile-left">
//               <img
//                 src={
//                   profile.photo ||
//                   "https://cdn-icons-png.flaticon.com/512/149/149071.png"
//                 }
//                 alt="Profile"
//                 className="profile-photo"
//               />

//               {/* Upload Button */}
//               <label htmlFor="photoUpload" className="upload-btn">
//                 {uploading ? "Uploading..." : "Upload Photo"}
//               </label>

//               <input
//                 id="photoUpload"
//                 type="file"
//                 accept="image/*"
//                 onChange={handlePhotoUpload}
//                 style={{ display: "none" }}
//               />

//               <p className="profile-role">Employee Profile</p>
//             </div>

//             {/* RIGHT SIDE */}
//             <div className="profile-details">
//               <h3 className="profile-details-title">Profile Information</h3>

//               <div className="details-grid">
//                 <Info label="Employee ID" value={profile.empId} />
//                 <Info label="Phone" value={profile.phone} />
//                 <Info label="Email" value={profile.email} />
//                 <Info label="Date of Joining" value={profile.doj} />
//                 <Info label="Date of Birth" value={profile.dob} />
//                 <Info label="Title" value={profile.title} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ============== TASK TABLE ============== */}
//         <div className="card">
//           <h3 className="profile-details-title">Assigned Tasks</h3>

//           <div className="table-container">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <Th title="Due Date" />
//                   <Th title="Assignee" />
//                   <Th title="Note" />
//                   <Th title="Status" />
//                   <Th title="Priority" />
//                   <Th title="Created Date" />
//                   <Th title="Created By" />
//                 </tr>
//               </thead>

//               <tbody>
//                 {loadingTasks ? (
//                   <tr>
//                     <td colSpan={7} className="no-data">
//                       Loading Tasks...
//                     </td>
//                   </tr>
//                 ) : tasks.length === 0 ? (
//                   <tr>
//                     <td colSpan={7} className="no-data">
//                       No Tasks Found
//                     </td>
//                   </tr>
//                 ) : (
//                   tasks.map((task) => (
//                     <tr key={task.id}>
//                       <Td value={formatDate(task.dueDate)} />
//                       <Td value={task.assignee} />
//                       <Td value={task.note} />
//                       <Td value={task.status} />
//                       <Td value={task.priority} />
//                       <Td value={formatDate(task.createdDate)} />
//                       <Td value={task.createdBy} />
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// /* ============== SMALL COMPONENTS ============== */
// function Th({ title }) {
//   return <th>{title}</th>;
// }

// function Td({ value }) {
//   return <td>{value || "-"}</td>;
// }

// function formatDate(ts) {
//   if (!ts) return "-";
//   if (ts.toDate) return ts.toDate().toLocaleDateString();
//   return new Date(ts).toLocaleDateString();
// }


import React, { useEffect, useState } from "react";
import { auth, db } from "./Firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Snackbar, Alert } from "@mui/material";
import "./App.css";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // 🔔 Alert
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");

  // ===================== AUTH GUARD =====================
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const email = localStorage.getItem("username");
      const empId = localStorage.getItem("empId");

      // ❌ NOT LOGGED IN
      if (!user || !email || !empId) {
        setAlertMsg("Login required to access Profile");
        setAlertOpen(true);
        setCheckingAuth(false);

        setTimeout(() => {
          navigate("/ULogin", { replace: true });
        }, 1500);

        return;
      }

      // ✅ LOGGED IN
      await fetchEmployee(email);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  // ===================== FETCH EMPLOYEE =====================
  const fetchEmployee = async (email) => {
    try {
      const q = query(
        collection(db, "employees"),
        where("email", "==", email)
      );

      const snap = await getDocs(q);

      if (snap.empty) {
        setAlertMsg("Employee record not found");
        setAlertOpen(true);
        return;
      }

      const empSnap = snap.docs[0];
      const empData = empSnap.data();

      setProfile({ id: empSnap.id, ...empData });
      loadTasks(empData.empId);
    } catch (err) {
      console.error(err);
    }
  };

  // ===================== LOAD TASKS =====================
  const loadTasks = (empId) => {
    setLoadingTasks(true);

    const q = query(
      collection(db, "tasks"),
      where("empId", "==", empId)
    );

    return onSnapshot(q, (snapshot) => {
      setTasks(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
      setLoadingTasks(false);
    });
  };

  // ===================== PHOTO UPLOAD =====================
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;

    if (file.size > 1.5 * 1024 * 1024) {
      setAlertMsg("Image must be smaller than 1.5 MB");
      setAlertOpen(true);
      return;
    }

    try {
      setUploading(true);
      const reader = new FileReader();

      reader.onload = async () => {
        await updateDoc(doc(db, "employees", profile.id), {
          photo: reader.result,
        });
        setProfile((p) => ({ ...p, photo: reader.result }));
        setAlertMsg("Profile photo updated");
        setAlertOpen(true);
      };

      reader.readAsDataURL(file);
    } catch {
      setAlertMsg("Upload failed");
      setAlertOpen(true);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // ===================== BLOCK UI =====================
  if (checkingAuth) {
    return <div className="loading">Checking authentication...</div>;
  }

  if (!profile) {
    return <div className="loading">Redirecting...</div>;
  }

  return (
    <>
      <div className="profile-container">
        <div className="max-container">

          {/* 🔙 BACK BUTTON */}
          <button className="back-btn" onClick={() => navigate("/")}>
            ← Back to Home
          </button>

          {/* ================= PROFILE ================= */}
          <div className="card">
            <div className="profile-header">
              <div className="profile-left">
                <img
                  src={
                    profile.photo ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="Profile"
                  className="profile-photo"
                />

                <label htmlFor="photoUpload" className="upload-btn">
                  {uploading ? "Uploading..." : "Upload Photo"}
                </label>

                <input
                  id="photoUpload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  hidden
                />

                <p className="profile-role">Employee Profile</p>
              </div>

              <div className="profile-details">
                <h3>Profile Information</h3>

                <div className="details-grid">
                  <Info label="Employee ID" value={profile.empId} />
                  <Info label="Email" value={profile.email} />
                  <Info label="Phone" value={profile.phone} />
                  <Info label="Date of Joining" value={profile.doj} />
                  <Info label="Date of Birth" value={profile.dob} />
                  <Info label="Title" value={profile.title} />
                </div>
              </div>
            </div>
          </div>

          {/* ================= TASKS ================= */}
          <div className="card">
            <h3>Assigned Tasks</h3>

            <table className="table">
              <thead>
                <tr>
                  <th>Due Date</th>
                  <th>Assignee</th>
                  <th>Note</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Created Date</th>
                  <th>Created By</th>
                </tr>
              </thead>

              <tbody>
                {loadingTasks ? (
                  <tr><td colSpan="7">Loading...</td></tr>
                ) : tasks.length === 0 ? (
                  <tr><td colSpan="7">No Tasks Found</td></tr>
                ) : (
                  tasks.map((t) => (
                    <tr key={t.id}>
                      <td>{formatDate(t.dueDate)}</td>
                      <td>{t.assignee}</td>
                      <td>{t.note}</td>
                      <td>{t.status}</td>
                      <td>{t.priority}</td>
                      <td>{formatDate(t.createdDate)}</td>
                      <td>{t.createdBy}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* ================= ALERT ================= */}
      <Snackbar
        open={alertOpen}
        autoHideDuration={2500}
        onClose={() => setAlertOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="error" variant="filled">
          {alertMsg}
        </Alert>
      </Snackbar>
    </>
  );
}

// ================= HELPERS =================
function Info({ label, value }) {
  return (
    <div className="details-box">
      <p className="details-label">{label}</p>
      <p className="details-value">{value || "-"}</p>
    </div>
  );
}

function formatDate(ts) {
  if (!ts) return "-";
  if (ts.toDate) return ts.toDate().toLocaleDateString();
  return new Date(ts).toLocaleDateString();
}
