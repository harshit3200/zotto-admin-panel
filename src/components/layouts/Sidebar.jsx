import { MdKeyboardBackspace } from "react-icons/md";
import { IoPeopleOutline } from "react-icons/io5";
import { MdOutlineDashboard } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { FiShoppingBag } from "react-icons/fi";
import { GiScooter } from "react-icons/gi";
import { MdOutlineWarehouse } from "react-icons/md";
import { IoIosCard, IoIosNotificationsOutline } from "react-icons/io";
import { RiGalleryLine } from "react-icons/ri";
import { FaRegComment } from "react-icons/fa6";
import { IoSettingsOutline, IoLogOut } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";
import useLogin from "../../hooks/auth/useLogin";
import logo from "../../assets/logo.png";
import { useEffect, useState } from "react";
import { adminAuthState } from "../../state/authenticatedState/authenticatedState";
import { useSetRecoilState } from "recoil";
const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useLogin();
  // const setAdminInfo = useSetRecoilState(adminAuthState);
  // const {resetAdmin} = useLogin()
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);
  const setUserInfo = useSetRecoilState(adminAuthState);
  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsCollapsed(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };
  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    setUserInfo({ isAuthenticated: false });
    navigate("/");
  };
  //   const handleLogout = () => {
  //     setAdminInfo({ isAuthenticated: false }); // Update state first
  //     sessionStorage.clear(); // Clear session storage
  //     // resetAdmin()
  //     navigate("/"); // Navigate afterward
  // };

  return (
    <aside
      className={`h-full transition-all duration-300 shadow-xl bg-[#ffffff] ${
        isCollapsed ? "w-18" : "w-[250px]"
      } text-white flex flex-col`}
    >
      {/* Sidebar Header */}
      <div className="shadow-sm flex bg-white items-center justify-between h-14 border-b-2 px-2 relative ">
        {!isCollapsed && (
          <img
            src={logo}
            className="m-2 flex justify-center items-center p-2 h-[62px]"
          />
        )}
        <div
          className={`absolute transition-transform duration-300  ${
            isCollapsed ? "left-1/2 -translate-x-1/2" : "right-3"
          }`}
        >
          <MdKeyboardBackspace
            className={`text-[#C02727] cursor-pointer transform transition-transform duration-300  ${
              isCollapsed ? "rotate-180" : "rotate-0"
            }`}
            size={24}
            onClick={toggleSidebar}
          />
        </div>
      </div>

      {/* Sidebar Menu */}
      <section className="shadow-md space-y-1 bg-[#FFFFFF]  px-3.5 pt-3 text-[16px] flex-grow ">
        {[
          {
            icon: <MdOutlineDashboard size={20}  />,
            label: "Dashboard",
            path: "/dashboard",
          },
          {
            icon: <IoPeopleOutline size={20} />,
            label: "Customers",
            path: "/customers",
          },
          {
            icon: <MdOutlineWarehouse size={20} />,
            label: "Branch",
            path: "/branch",
          },
          {
            icon: <GiScooter size={20} />,
            label: "Delivery Boy",
            path: "/deliveryboy",
          },
          {
            icon: <BsBoxSeam size={25} />,
            label: "Products",
            path: "/products",
          },
          {
            icon: <FiShoppingBag size={20} />,
            label: "Order",
            path: "/order",
          },
          {
            icon: <IoIosNotificationsOutline size={25} />,
            label: "Send Notification",
            path: "/sendNotification",
          },
          {
            icon: <RiGalleryLine size={20} />,
            label: "Banner",
            path: "/banner",
          },
          {
            icon: <FaRegComment size={20} />,
            label: "Customer Testimonial",
            path: "/customer-testimonial",
          },
          {
            icon: <IoIosCard size={20} />,
            label: "Payments",
            path: "/payments",
          },
          {
            icon: <IoSettingsOutline size={20} />,
            label: "Setting",
            path: "/app-setting",
          },
        ].map((item, index) => {
          const isActive = location.pathname.startsWith(item.path);
          
          return (
            <div
              key={index}
              onClick={() => item.path && handleNavigation(item.path)}
              className={`flex  items-center gap-3 text-sm rounded-lg px-2 p-1.5 cursor-pointer transition-all duration-300 ${
                isActive
                  ? "text-white bg-[#FF6584] shadow-md"
                  : "text-[#FF6584] "
              } ${isCollapsed ? "justify-center px-0" : "justify-start "}`}
            >
              <div className="w-6 h-6 flex   justify-center items-center ">
                {item.icon}
              </div>
              {!isCollapsed && (
                <h1 className="font-medium text-[14px] tracking-normal">
                  {item.label}
                </h1>
              )}
            </div>
          );
        })}
      </section>
      {/* Logout Button (Moved Up) */}
      <div
        onClick={() => handleLogout()}
        className={`flex items-center gap-3 bg-[#ffffff] shadow-right-sm  text-sm rounded-lg px-2 mx-3  p-1.5 mb-2  cursor-pointer transition-all duration-300 mt-auto ${
          isCollapsed ? "justify-center px-0" : "justify-start"
        } hover:text-white hover:bg-[#ff6584] text-[#FF6584] px-3 `}
      >
        <div className="w-6 h-6 flex justify-center items-center">
          <IoLogOut size={20} />
        </div>
        {!isCollapsed && <h1>Logout</h1>}
      </div>
    </aside>
  );
};

export default Sidebar;
