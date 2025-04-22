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
import BranchList from "../pages/modules/branch/BranchList.jsx";
import EditBranchInfo from "../pages/modules/branch/EditBranchInfo.jsx";
import ViewBranchInfo from "../pages/modules/branch/ViewBranchInfo.jsx";
import AvailableProductDetails from "../pages/modules/branch/AvailableProductDetails.jsx";
import AvailableDeliveryBoy from "../pages/modules/branch/AvailableDeliveryBoy.jsx";
import AddBranch from "../pages/modules/branch/AddBranch.jsx";
import ViewPayment from "../pages/modules/payments/ViewPayment.jsx";
import AdminProfile from "../pages/modules/adminprofile/AdminProfile.jsx";
import EditAboutUs from "../pages/settings/EditAboutUs.jsx";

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


        {/* Branch  */}
    <Route
      path="/branch"
      element={
        <Layout>
            <BranchList/>
        </Layout>
      }
    />

<Route
      path="/branch/addbranch"
      element={
        <Layout>
            <AddBranch/>
        </Layout>
      }
    />

    <Route
      path="/branch/viewbranchinfo"
      element={
        <Layout>
          <ViewBranchInfo/>
        </Layout>
      }
    />

    <Route
      path="/branch/viewbranchinfo/avaiableproductdetails"
      element={
        <Layout>
          <AvailableProductDetails/>
        </Layout>
      }
    />

    <Route
      path="/branch/viewbranchinfo/avaiabledeliverydetails"
      element={
        <Layout>
          <AvailableDeliveryBoy/>
        </Layout>
      }
    />

    <Route
      path="/branch/editbranchinfo"
      element={
        <Layout>
          <EditBranchInfo/>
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

        {/* Settings  */}
          <Route 
          path="/payment/viewpayments"
          element={
            <Layout>
                <ViewPayment/>
            </Layout>
          }
          />

        <Route 
          path="/settings/editaboutus"
          element={
            <Layout>
                <EditAboutUs/>
            </Layout>
          }
          />

          {/* Admin Profile  */}
          <Route
            path="/adminprofile"
            element={
              <Layout>
                <AdminProfile/>
              </Layout>
            }
          />


      </Route>
    </Routes>
  )
};

export default PublicRoute;
