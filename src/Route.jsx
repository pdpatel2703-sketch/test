import React from "react";
import ARegister from "./ARegister";
import ALogin from "./ALogin";
import Uregister from "./URegister";
import ULogin from "./ULogin";
import { BrowserRouter as Router, Routes, Route,Link, BrowserRouter } from 'react-router-dom';

function Router(){
  return(
    <div>
    <Router>
      <Routes>
        <Route path="/URegister" element={<Uregister/>}></Route>
        <Route path="/ULogin" element={<ULogin/>}></Route>
        <Route path="/ARegister" element={<ARegister/>}></Route>
        <Route path="ALogin" element={<ALogin/>}></Route>
      </Routes>
    </Router>
      
    </div>
  )
}
export default Router