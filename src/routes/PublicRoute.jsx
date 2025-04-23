/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
import Customerlist from "../pages/modules/customer/CustomerList.jsx";
import EditCustomerInfo from "../pages/modules/customer/EditCustomerInfo.jsx";
import ViewInfo from "../pages/modules/customer/ViewInfo.jsx";
import DeliveryBoy from "../pages/modules/DeliveryBoy/DeliveryBoy.jsx";
import AddDelBoy from "../pages/modules/DeliveryBoy/AddDelBoy.jsx";
import EditDelBoy from "../pages/modules/DeliveryBoy/EditDelBoy.jsx";
import Payments from "../pages/modules/DeliveryBoy/Payments.jsx";
import ViewDelInfo from "../pages/modules/DeliveryBoy/ViewDelInfo.jsx";
import ForgetPassword from "../pages/auth/ForgetPassword.jsx";
import OtpVerification from "../pages/auth/OtpVerification.jsx";
import ResetPassword from "../pages/auth/ResetPassword.jsx";
import Dashboard from "../pages/modules/dashboard/Dashboard.jsx";


const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login />
        }
      />
      <Route
          path="/forgetpassword"
          element={
            
             <ForgetPassword />
           
          }
        />
        <Route
          path="/otpverification"
          element={
            
             <OtpVerification/>
           
          }
        />
         <Route
          path="/resetpassword"
          element={
            
             <ResetPassword/>
           
          }
        />
        
      <Route >

        {/* User Management  */}
   <Route
          path="/customers"
          element={
            <Layout>
             <Customerlist />
            </Layout>
          }
        />
   <Route
          path="/customers/editCustomerInfo"
          element={
            <Layout>
             <EditCustomerInfo />
            </Layout>
          }
        />
   <Route
          path="/customers/viewInfo"
          element={
            <Layout>
             <ViewInfo />
            </Layout>
          }
        />
   <Route
          path="/deliveryBoy"
          element={
            <Layout>
             <DeliveryBoy />
            </Layout>
          }
        />
   <Route
          path="/deliveryBoy/addDelBoy"
          element={
            <Layout>
             <AddDelBoy />
            </Layout>
          }
        />
   <Route
          path="/deliveryBoy/editDelBoy"
          element={
            <Layout>
             <EditDelBoy />
            </Layout>
          }
        />
   <Route
          path="/payments"
          element={
            <Layout>
             <Payments />
            </Layout>
          }
        />
   <Route
          path="/deliveryBoy/viewDelInfo"
          element={
            <Layout>
             <ViewDelInfo />
            </Layout>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Layout>
             <Dashboard/>
            </Layout>
          }
        />
         
      </Route>
    </Routes>
  )
};

export default PublicRoute;
