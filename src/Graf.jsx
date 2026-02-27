// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot } from "firebase/firestore";

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   Legend,
// } from "recharts";

// export default function LeaveGraph() {
//   const [monthlyData, setMonthlyData] = useState([]);
//   const [yearlyData, setYearlyData] = useState([]);

//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
//       const months = Array(12).fill(0); // Jan-Dec count
//       const years = {};

//       snapshot.docs.forEach((doc) => {
//         const d = doc.data().createdAt?.toDate?.() || new Date();

//         const month = d.getMonth();   // 0–11
//         const year = d.getFullYear();

//         months[month] += 1;

//         if (!years[year]) {
//           years[year] = 0;
//         }
//         years[year] += 1;
//       });

//       // Convert months to chart format
//       const monthNames = [
//         "Jan","Feb","Mar","Apr","May","Jun",
//         "Jul","Aug","Sep","Oct","Nov","Dec"
//       ];

//       const mData = monthNames.map((m, i) => ({
//         month: m,
//         leaves: months[i],
//       }));

//       setMonthlyData(mData);

//       // Convert years to chart format
//       const yData = Object.keys(years).map((y) => ({
//         year: y,
//         leaves: years[y],
//       }));

//       setYearlyData(yData);
//     });

//     return () => unsub();
//   }, []);

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>📊 Monthly Leave Report</h2>
// <BarChart width={700} height={400} data={monthlyData || []}>
//   <CartesianGrid strokeDasharray="3 3" />
//   <XAxis dataKey="month" />
//   <YAxis allowDecimals={false} />  {/* prevent fractional leaves */}
//   <Tooltip />
//   <Legend />
//   <Bar dataKey="leaves" fill="#8884d8" />
// </BarChart>


//       <h2 style={{ marginTop: "50px" }}>📈 Yearly Leave Report</h2>

//      <BarChart width={700} height={400} data={monthlyData || []}>
//   <CartesianGrid strokeDasharray="3 3" />
//   <XAxis dataKey="month" />
//   <YAxis allowDecimals={false} />
//   <Tooltip formatter={(value) => [value, "Leaves"]} />
//   <Legend />
//   <Bar dataKey="leaves" fill="#8884d8" />
// </BarChart>
//     </div>
//   );
// }
