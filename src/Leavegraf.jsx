import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, onSnapshot } from "firebase/firestore";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export default function LeaveGraph() {
  const [leaveData, setLeaveData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [yearlyData, setYearlyData] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLeaveData(data);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (leaveData.length > 0) {
      calculateMonthlyData(leaveData);
      calculateYearlyData(leaveData);
    }
  }, [leaveData]);

  // 📌 MONTHLY LEAVE COUNT
  const calculateMonthlyData = (data) => {
    const months = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    const monthlyCount = {};

    data.forEach((item) => {
      const date = new Date(item.fromDate);
      const month = months[date.getMonth()];

      monthlyCount[month] = (monthlyCount[month] || 0) + 1;
    });

    const formatted = months.map((m) => ({
      month: m,
      leaves: monthlyCount[m] || 0,
    }));

    setMonthlyData(formatted);
  };

  // 📌 YEARLY LEAVE COUNT
  const calculateYearlyData = (data) => {
    const yearlyCount = {};

    data.forEach((item) => {
      const year = new Date(item.fromDate).getFullYear();
      yearlyCount[year] = (yearlyCount[year] || 0) + 1;
    });

    const formatted = Object.keys(yearlyCount).map((year) => ({
      year,
      leaves: yearlyCount[year],
    }));

    setYearlyData(formatted);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Monthly Leave Count</h2>
      <BarChart width={800} height={300} data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="leaves" fill="#8884d8" />
      </BarChart>

      <h2 style={{ marginTop: "40px" }}>Yearly Leave Count</h2>
      <BarChart width={800} height={300} data={yearlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="leaves" fill="#82ca9d" />
      </BarChart>
    </div>
  );
}
