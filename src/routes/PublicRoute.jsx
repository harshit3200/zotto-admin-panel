/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
// import Login from "../pages/auth/Login.jsx";


import AppSetting from "../pages/modules/setting/AppSetting.jsx";
import Pravicy_policy from "../pages/modules/setting/Privacy_policy.jsx";
import Terms_condition from "../pages/modules/setting/Terms_condition.jsx";
import AboutUs from "../pages/modules/setting/AboutUs.jsx";
import ReferAndEarnEdit from "../pages/modules/setting/ReferAndEarnEdit.jsx";
const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      {/* <Route element={<ProtectedRoute />}> */}

        {/* User Management  */}
  
        <Route path="/" element={<Layout><AppSetting /></Layout>} />
        <Route path="/app-setting" element={<Layout><AppSetting /></Layout>} />
        <Route path="/app-setting/editTerm" element={<Layout><Terms_condition /></Layout>} />
        <Route path="/app-setting/ReferAndEarn" element={<Layout><ReferAndEarnEdit /></Layout>} />
        <Route path="/app-setting/AboutUs" element={<Layout><AboutUs /></Layout>} />
        <Route path="/app-setting/editPrivacy" element={<Layout><Pravicy_policy /></Layout>} />

      {/* </Route> */}
    </Routes>
  )
};

export default PublicRoute;
