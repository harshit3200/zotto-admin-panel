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
import Payments from "../pages/modules/payments/Payments.jsx";
import ViewDelInfo from "../pages/modules/DeliveryBoy/ViewDelInfo.jsx";
import ForgetPassword from "../pages/auth/ForgetPassword.jsx";
import OtpVerification from "../pages/auth/OtpVerification.jsx";
import ResetPassword from "../pages/auth/ResetPassword.jsx";
import Dashboard from "../pages/modules/dashboard/Dashboard.jsx";

// product imports
import ProductList from "../pages/modules/product/ProductList.jsx";
import AddProduct from "../pages/modules/product/AddProduct.jsx";
import ViewProductDetails from "../pages/modules/product/ViewProductDetails.jsx";
import EditProductDetails from "../pages/modules/product/EditProductDetails.jsx";
import AssignProductToBranch from "../pages/modules/product/AssignProductToBranch.jsx";

// order imports
import Order from "../pages/modules/order/Order.jsx";
import ViewOrderDetails from "../pages/modules/order/ViewOrderDetails.jsx";

// banner import
import Banner from "../pages/modules/banner/Banner.jsx";
import AddBanner from "../pages/modules/banner/AddBannerList.jsx";
import EditBannerList from "../pages/modules/banner/EditBannerList.jsx";

// send notification import
import SendNotification from "../pages/modules/notification/SendNotification.jsx";

import BranchList from "../pages/modules/branch/BranchList.jsx";
import EditBranchInfo from "../pages/modules/branch/EditBranchInfo.jsx";
import ViewBranchInfo from "../pages/modules/branch/ViewBranchInfo.jsx";
import AvailableProductDetails from "../pages/modules/branch/AvailableProductDetails.jsx";
import AvailableDeliveryBoy from "../pages/modules/branch/AvailableDeliveryBoy.jsx";
import AddBranch from "../pages/modules/branch/AddBranch.jsx";
import ViewPayment from "../pages/modules/payments/ViewPayment.jsx";
import AdminProfile from "../pages/modules/adminprofile/AdminProfile.jsx";
// setting
import AppSetting from "../pages/modules/setting/AppSetting.jsx";
import Pravicy_policy from "../pages/modules/setting/Privacy_policy.jsx";
import Terms_condition from "../pages/modules/setting/Terms_condition.jsx";
import AboutUs from "../pages/modules/setting/AboutUs.jsx";
// CustomerTestimonial
import CustomerTestimonial from "../pages/modules/customertestimonial/CustomerTestimonial.jsx";
import AddCustomerTestimonial from "../pages/modules/customertestimonial/AddCustomerTestimonial.jsx";
import EditCustomerTestimonial from "../pages/modules/customertestimonial/EditCustomerTestimonial.jsx";

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/forgetpassword" element={<ForgetPassword />} />
      <Route path="/otpverification" element={<OtpVerification />} />
      <Route path="/resetpassword" element={<ResetPassword />} />
      {/* <Route element={<ProtectedRoute />} /> */}

      <Route element={<ProtectedRoute />}>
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
          path="/customers/editCustomerInfo/:id"
          element={
            <Layout>
              <EditCustomerInfo />
            </Layout>
          }
        />

        <Route
          path="/customers/viewInfo/:id"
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
              <BranchList />
            </Layout>
          }
        />

        {/* order routes*/}
        <Route
          path="/order"
          element={
            <Layout>
              <Order />
            </Layout>
          }
        />
        <Route
          path="/order/viewOrder/:id"
          element={
            <Layout>
              <ViewOrderDetails />
            </Layout>
          }
        />
        {/* order routes*/}
        <Route
          path="/order"
          element={
            <Layout>
              <Order />
            </Layout>
          }
        />
        <Route
          path="/order/viewOrder/:orderId"
          element={
            <Layout>
              <ViewOrderDetails />
            </Layout>
          }
        />
        <Route
          path="/branch/addbranch"
          element={
            <Layout>
              <AddBranch />
            </Layout>
          }
        />

        <Route
          path="/branch/viewbranchinfo"
          element={
            <Layout>
              <ViewBranchInfo />
            </Layout>
          }
        />

        <Route
          path="/branch/viewbranchinfo/avaiableproductdetails"
          element={
            <Layout>
              <AvailableProductDetails />
            </Layout>
          }
        />

        <Route
          path="/branch/viewbranchinfo/avaiabledeliverydetails"
          element={
            <Layout>
              <AvailableDeliveryBoy />
            </Layout>
          }
        />

        <Route
          path="/branch/editbranchinfo"
          element={
            <Layout>
              <EditBranchInfo />
            </Layout>
          }
        />

        <Route
          path="/deliveryboy"
          element={
            <Layout>
              <DeliveryBoy />
            </Layout>
          }
        />
        <Route
          path="/deliveryboy/addDelBoy"
          element={
            <Layout>
              <AddDelBoy />
            </Layout>
          }
        />
        <Route
          path="/deliveryboy/editDelBoy/:id"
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
          path="/deliveryboy/viewDelInfo/:id"
          element={
            <Layout>
              <ViewDelInfo />
            </Layout>
          }
        />

        {/* product routes */}
        <Route
          path="/products"
          element={
            <Layout>
              <ProductList />
            </Layout>
          }
        />
        <Route
          path="/products/addProduct"
          element={
            <Layout>
              <AddProduct />
            </Layout>
          }
        />
        <Route
          path="/products/viewProduct/:id"
          element={
            <Layout>
              <ViewProductDetails />
            </Layout>
          }
        />
        <Route
          path="/products/editProduct/:id"
          element={
            <Layout>
              <EditProductDetails />
            </Layout>
          }
        />
        <Route
          path="/products/assignBranch/:id"
          element={
            <Layout>
              <AssignProductToBranch />
            </Layout>
          }
        />

        <Route
          path="/customer-testimonial"
          element={
            <Layout>
              <CustomerTestimonial />
            </Layout>
          }
        />
        {/* <Route path="/add-customer-testimonial" element={<Layout><AddCustomerTestimonial /></Layout>} /> */}
        <Route
          path="/customer-testimonial/add"
          element={
            <Layout>
              <AddCustomerTestimonial />
            </Layout>
          }
        />
        {/* <Route path="/edit-customer-testimonial" element={<Layout><EditCustomerTestimonial /></Layout>} /> */}
        <Route
          path="/customer-testimonial/edit/:id"
          element={
            <Layout>
              <EditCustomerTestimonial />
            </Layout>
          }
        />
        {/* order routes*/}
        <Route
          path="/order"
          element={
            <Layout>
              <Order />
            </Layout>
          }
        />
        <Route
          path="/order/viewOrder"
          element={
            <Layout>
              <ViewOrderDetails />
            </Layout>
          }
        />

        {/* Banner routes */}
        <Route
          path="/banner"
          element={
            <Layout>
              <Banner />
            </Layout>
          }
        />
        <Route
          path="/banner/aadbannerlist"
          element={
            <Layout>
              <AddBanner />
            </Layout>
          }
        />
        <Route
          path="/banner/editbannerlist/:id"
          element={
            <Layout>
              <EditBannerList />
            </Layout>
          }
        />

        {/* send notification route */}
        <Route
          path="/sendNotification"
          element={
            <Layout>
              <SendNotification />
            </Layout>
          }
        />
        {/* setting routes */}
        <Route
          path="/app-setting"
          element={
            <Layout>
              <AppSetting />
            </Layout>
          }
        />
        <Route
          path="/app-setting/editTerm"
          element={
            <Layout>
              <Terms_condition />
            </Layout>
          }
        />
        <Route
          path="/app-setting/editPrivacy"
          element={
            <Layout>
              <Pravicy_policy />
            </Layout>
          }
        />
        <Route
          path="/app-setting/AboutUs"
          element={
            <Layout>
              <AboutUs />
            </Layout>
          }
        />

        {/* send notification route */}
        <Route
          path="/sendNotification"
          element={
            <Layout>
              <SendNotification />
            </Layout>
          }
        />

        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        {/* Settings  */}
        <Route
          path="/payments/viewpayments/:id"
          element={
            <Layout>
              <ViewPayment />
            </Layout>
          }
        />

        {/* Admin Profile  */}
        <Route
          path="/adminprofile"
          element={
            <Layout>
              <AdminProfile />
            </Layout>
          }
        />

        <Route
          path="/customer-testimonial"
          element={
            <Layout>
              <CustomerTestimonial />
            </Layout>
          }
        />
        {/* <Route path="/add-customer-testimonial" element={<Layout><AddCustomerTestimonial /></Layout>} /> */}
        <Route
          path="/customer-testimonial/add"
          element={
            <Layout>
              <AddCustomerTestimonial />
            </Layout>
          }
        />
        {/* <Route path="/edit-customer-testimonial" element={<Layout><EditCustomerTestimonial /></Layout>} /> */}
        <Route
          path="/customer-testimonial/edit"
          element={
            <Layout>
              <EditCustomerTestimonial />
            </Layout>
          }
        />
      </Route>
=======
      {/* <Route element={<ProtectedRoute />}> */}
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
        path="/customers/editCustomerInfo/:id"
        element={
          <Layout>
            <EditCustomerInfo />
          </Layout>
        }
      />
      <Route
        path="/customers/viewInfo/:id"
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
            <BranchList />
          </Layout>
        }
      />
      {/* order routes*/}
      <Route
        path="/order"
        element={
          <Layout>
            <Order />
          </Layout>
        }
      />
      <Route
        path="/order/viewOrder/:orderId"
        element={
          <Layout>
            <ViewOrderDetails />
          </Layout>
        }
      />
      <Route
        path="/branch/addbranch"
        element={
          <Layout>
            <AddBranch />
          </Layout>
        }
      />
      <Route
        path="/branch/viewbranchinfo/:id"
        element={
          <Layout>
            <ViewBranchInfo />
          </Layout>
        }
      />
      <Route
        path="/branch/viewbranchinfo/:id/avaiableproductdetails"
        element={
          <Layout>
            <AvailableProductDetails />
          </Layout>
        }
      />
      <Route
        path="/branch/viewbranchinfo/:id/avaiabledeliverydetails"
        element={
          <Layout>
            <AvailableDeliveryBoy />
          </Layout>
        }
      />
      <Route
        path="/branch/editbranchinfo/:id"
        element={
          <Layout>
            <EditBranchInfo />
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
      {/* product routes */}
      <Route
        path="/products"
        element={
          <Layout>
            <ProductList />
          </Layout>
        }
      />
      <Route
        path="/products/addProduct"
        element={
          <Layout>
            <AddProduct />
          </Layout>
        }
      />
      <Route
        path="/products/viewProduct/:id"
        element={
          <Layout>
            <ViewProductDetails />
          </Layout>
        }
      />
      <Route
        path="/products/editProduct"
        element={
          <Layout>
            <EditProductDetails />
          </Layout>
        }
      />
      <Route
        path="/products/assignBranch"
        element={
          <Layout>
            <AssignProductToBranch />
          </Layout>
        }
      />
      <Route
        path="/customer-testimonial"
        element={
          <Layout>
            <CustomerTestimonial />
          </Layout>
        }
      />
      {/* <Route path="/add-customer-testimonial" element={<Layout><AddCustomerTestimonial /></Layout>} /> */}
      <Route
        path="/customer-testimonial/add"
        element={
          <Layout>
            <AddCustomerTestimonial />
          </Layout>
        }
      />
      {/* <Route path="/edit-customer-testimonial" element={<Layout><EditCustomerTestimonial /></Layout>} /> */}
      <Route
        path="/customer-testimonial/edit/:id"
        element={
          <Layout>
            <EditCustomerTestimonial />
          </Layout>
        }
      />
      {/* order routes*/}
      <Route
        path="/order"
        element={
          <Layout>
            <Order />
          </Layout>
        }
      />
      <Route
        path="/order/viewOrder"
        element={
          <Layout>
            <ViewOrderDetails />
          </Layout>
        }
      />
      {/* Banner routes */}
      <Route
        path="/banner"
        element={
          <Layout>
            <Banner />
          </Layout>
        }
      />
      <Route
        path="/banner/aadbannerlist"
        element={
          <Layout>
            <AddBanner />
          </Layout>
        }
      />
      <Route
        path="/banner/editbannerlist"
        element={
          <Layout>
            <EditBannerList />
          </Layout>
        }
      />
      {/* Banner routes */}
      <Route
        path="/banner"
        element={
          <Layout>
            <Banner />
          </Layout>
        }
      />
      <Route
        path="/banner/aadbannerlist"
        element={
          <Layout>
            <AddBanner />
          </Layout>
        }
      />
      <Route
        path="/banner/editbannerlist/:id"
        element={
          <Layout>
            <EditBannerList />
          </Layout>
        }
      />
      {/* send notification route */}
      <Route
        path="/sendNotification"
        element={
          <Layout>
            <SendNotification />
          </Layout>
        }
      />
      {/* setting routes */}
      <Route
        path="/app-setting"
        element={
          <Layout>
            <AppSetting />
          </Layout>
        }
      />
      <Route
        path="/app-setting/editTerm"
        element={
          <Layout>
            <Terms_condition />
          </Layout>
        }
      />
      <Route
        path="/app-setting/editPrivacy"
        element={
          <Layout>
            <Pravicy_policy />
          </Layout>
        }
      />
      <Route
        path="/app-setting/AboutUs"
        element={
          <Layout>
            <AboutUs />
          </Layout>
        }
      />
      {/* send notification route */}
      <Route
        path="/sendNotification"
        element={
          <Layout>
            <SendNotification />
          </Layout>
        }
      />
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />
      {/* Settings  */}
      <Route
        path="/payments/viewpayments"
        element={
          <Layout>
            <ViewPayment />
          </Layout>
        }
      />
      {/* Admin Profile  */}
      <Route
        path="/adminprofile"
        element={
          <Layout>
            <AdminProfile />
          </Layout>
        }
      />
      <Route
        path="/customer-testimonial"
        element={
          <Layout>
            <CustomerTestimonial />
          </Layout>
        }
      />
      {/* <Route path="/add-customer-testimonial" element={<Layout><AddCustomerTestimonial /></Layout>} /> */}
      <Route
        path="/customer-testimonial/add"
        element={
          <Layout>
            <AddCustomerTestimonial />
          </Layout>
        }
      />
      {/* <Route path="/edit-customer-testimonial" element={<Layout><EditCustomerTestimonial /></Layout>} /> */}
      <Route
        path="/customer-testimonial/edit"
        element={
          <Layout>
            <EditCustomerTestimonial />
          </Layout>
        }
      />
      {/* </Route> */}
      //{" "}

    </Routes>
  );
};

export default PublicRoute;
