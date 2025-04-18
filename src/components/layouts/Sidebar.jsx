import { useState, useEffect } from "react";
import { BsBoxSeam } from "react-icons/bs";
import { GrHomeRounded } from "react-icons/gr";
import { BsShop } from "react-icons/bs";
import { PiMapPinAreaFill } from "react-icons/pi";
import { HiOutlineBell } from "react-icons/hi2";
import { TbNotes } from "react-icons/tb";
import { FaRegImage } from "react-icons/fa6";
import { FaShareSquare } from "react-icons/fa";
import { PiShoppingCartFill } from "react-icons/pi";
import { IoSettingsOutline, IoAlertCircle, IoLogOut } from "react-icons/io5";
import { MdKeyboardBackspace, MdOutlinePrivacyTip } from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";
import { LuShoppingBag } from "react-icons/lu";
import more from "../../assets/MORE.png";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);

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
    setAdminInfo({ isAuthenticated: false });
    sessionStorage.clear();
    resetAdmin();
    navigate("/");
  };

  return (
    <aside
      className={`bg-white h-full transition-all duration-300 shadow-xl ${
        isCollapsed ? "w-16" : "w-[280px]"
      } flex flex-col pb-4`}
    >
      <div className="bg-[#F3F0CF] flex items-center justify-between h-14 border-b-2 px-2 relative">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <img src={more} className="h-[35px] md:h-[55px]" />
            <h1 className="text-xl font-bold text-[#2A8B55]">Admin Panel</h1>
          </div>
        )}
        <div
          className={`absolute transition-transform duration-300 ${
            isCollapsed ? "left-1/2 -translate-x-1/2" : "right-3"
          }`}
        >
          <MdKeyboardBackspace
            className={`text-[#C02727] cursor-pointer transform transition-transform duration-300 ${
              isCollapsed ? "rotate-180" : "rotate-0"
            }`}
            size={24}
            onClick={() => setIsCollapsed(!isCollapsed)}
          />
        </div>
      </div>

      <section className="mt-5 space-y-4 px-4 text-[16px] flex-grow">
        {[ 
          { icon: <GrHomeRounded size={20} />, label: "Customer", path: "/customer" },
          { icon: <BsBoxSeam size={20} />, label: "Products", path: "/product" },
          { icon: <LuShoppingBag size={25} />, label: "Order Receive", path: "/order-receive" },
          { icon: <TbNotes  size={20} />, label: "Order Summary", path: "/order-summary" },
          { icon: <HiOutlineBell size={20} />, label: "Send Notification", path: "/send-notification" },
          { icon: <FaRegImage  size={20} />, label: "Banner", path: "/banner" },
          { icon: <PiShoppingCartFill  size={20} />, label: "Supplier", path: "/supplier" },
          { icon: <FaShareSquare  size={20} />, label: "Refer & Earn", path: "/refer-earn" },
          { icon: <IoSettingsOutline  size={20} />, label: "Setting", path: "/app-setting" },
        ].map((item, index) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <div
              key={index}
              onClick={() => handleNavigation(item.path)}
              className={`flex items-center gap-3 text-sm rounded-lg p-2 cursor-pointer transition-all duration-300 ${
                isActive ? "bg-[#C02727] text-white shadow-md" : "bg-white text-[#C02727] hover:bg-[#C02727] hover:text-white hover:shadow-md"
              } ${isCollapsed ? "justify-center" : "justify-start px-4"}`}
            >
              <div className="w-6 h-6 flex justify-center items-center">
                {item.icon}
              </div>
              {!isCollapsed && <h1 className="text-[18px] font-medium">{item.label}</h1>}
            </div>
          );
        })}

        <div
          onClick={handleLogout}
          className={`flex items-center gap-3 text-[18px] rounded-lg p-2 cursor-pointer transition-all duration-300 mt-auto ${
            isCollapsed ? "justify-center" : "justify-start px-4"
          } bg-white text-[#C02727] hover:bg-[#C02727] hover:text-white`}
        >
          <div className="w-6 h-6 flex justify-center items-center">
            <IoLogOut size={20} />
          </div>
          {!isCollapsed && <h1 className="font-medium">Logout</h1>}
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;
