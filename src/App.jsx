
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./Home";
// import URegister from "./URegister";
// import ULogin from "./ULogin";
// import Profile from "./Profile"
// import Admin from "./Admin"
// import AdminDashboard from "./Admindashboard";
// import Adeshboard from "./Adeshbord"
// import Adepartment from "./Adepartment";
// import Aemployee from "./Aemployee"
// import Aleaves from "./Aleaves";
// import Asalary from "./Asalary"
// import Asetting from "./Asetting"
// import AdAll from "./AdAll"
// import All from "./All"
// import Employeeleavstatus from "./Employeeleavstatus"
// import LeaveApply from "./LeaveApply";
// import AdminLeaveRequests from "./AdminLeaveRequests";

// import "./App.css";

// function App() {
  
//   return (
//      <div>
      

//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/URegister" element={<URegister />} />
//         <Route path="/ULogin" element={<ULogin />} />
//         <Route path="/LeaveApply" element={<LeaveApply />} />
//          <Route path="/Employeeleavstatus" element={<Employeeleavstatus />} />
//         <Route path="Profile" element={<Profile/>}></Route>
//         <Route path="/Admin" element={<Admin/>}></Route>
//         <Route path="/Admin/Admindashboard" element={<AdminDashboard />} />
//        <Route path="/admin/admindashboard/adeshboard" element={<Adeshboard />} />
//           <Route path="admin/admindashboard/Aemployee" element={<Aemployee />} />
//           <Route path="admin/admindashboard/Adepartment" element={<Adepartment />} />
//           <Route path="admin/admindashboard/Aleaves" element={<Aleaves />} />
//           <Route path="admin/admindashboard/Asalary" element={<Asalary />} />
//           <Route path="admin/admindashboard/Asetting" element={<Asetting />} />
//           <Route path="/admin/Admindashboard/Aemployee/AdAll" element={<AdAll />} />
//           <Route path="/admin/Admindashboard/Aemployee/All" element={<All />} />


//       </Routes>
//     </Router>
    
//     </div>
//   );
// }

// export default App;



import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import URegister from "./URegister";
import ULogin from "./ULogin";
import Profile from "./Profile"
import Admin from "./Admin"
import AdminDashboard from "./Admindashboard";
import Adeshboard from "./Adeshbord"
import Adepartment from "./Adepartment";
import Aemployee from "./Aemployee"
import Aleaves from "./Aleaves";
import Asalary from "./Asalary"
import Asetting from "./Asetting"
import AdAll from "./AdAll"
import All from "./All"
import Task from "./task"
import Employeeleavstatus from "./Employeeleavstatus"
import LeaveApply from "./LeaveApply";
import AdminLeaveRequests from "./AdminLeaveRequests";
import Personal from "./Personal"
import Education from "./Education"
import Leav from "./Leav"
import Salary from "./Salary"
import Holiday from "./Holiday"
import Bank from "./Bank"
import Leavegraf from "./Leavegraf"
import PrivateRoute from "./PrivateRoute";
// import Nav from "./nav"
// import Graf from "./graf";
// import Tasktbl from "./Tasktbl"
function App() {
  return (
    <div>
      
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/URegister" element={<URegister />} />
        <Route path="/ULogin" element={<ULogin />} />
        <Route path="/Leav/LeaveApply" element={<LeaveApply />} />
        <Route path="/leav/Employeeleavstatus" element={<Employeeleavstatus />} />
         <Route path="/Personal" element={<Personal/>}/>
          <Route path="/Education" element={<Education />}/>
            <Route path="/Leav" element={<Leav/>}/>
            <Route path="/Leav/Leavegraf" element={<Leavegraf/>}/>
            
          <Route path="/Salary" element={<Salary/>}/>
            <Route path="/Holiday" element={<Holiday/>}/>
          <Route path="/Bank" element={<Bank />}/>
          {/* <Nav/> */}
         <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

      
        <Route path="/Admin" element={<Admin/>} />
        <Route path="/Admin/Admindashboard" element={<AdminDashboard />} />
        <Route path="/admin/admindashboard/adeshboard" element={<Adeshboard />} />
        <Route path="admin/admindashboard/Aemployee" element={<Aemployee />} />
        <Route path="admin/admindashboard/Adepartment" element={<Adepartment />} />
        <Route path="admin/admindashboard/Aleaves" element={<Aleaves />} />
        <Route path="admin/admindashboard/Asalary" element={<Asalary />} />
        <Route path="admin/admindashboard/Asetting" element={<Asetting />} />
        <Route path="/admin/Admindashboard/Aemployee/AdAll" element={<AdAll />} />
        <Route path="/admin/Admindashboard/Aemployee/All" element={<All />} />
        <Route path="/admin/Admindashboard/Aemployee/:id" element={<Task />} />
        {/* <Route path="/admin/Admindashboard/Aemployee/Task/Tasktbl" element={<Tasktbl />} /> */}
        
          
      </Routes>

    </div>
  );
}

export default App;
