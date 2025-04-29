import React, { useEffect, useState } from "react";
import close from "../../../assets/close.svg";
import dropDown from "../../../assets/dropDown.svg";
import UseNotification from "../../../hooks/notification/useNotification";

const NotificationPopUp = ({ Notifications }) => {
  const [Active, setActive] = useState(false); // To toggle between "Unread" and "Read" tabs
  const [openIndex, setOpenIndex] = useState(null); // To toggle detailed views of notifications
  const {fetchReadNotification , readNotification , fetchUnReadNotification , unReadNotification , markNotification } = UseNotification()

  // Sample notifications for demonstration
  const sampleNotifications = [
    { id: 1, title: "Order Received", details: "Someone commented on your post.", read: false },
    { id: 2, title: "Update available!", details: "Please update your app to the latest version.", read: true },
    { id: 3, title: "Order Received", details: "Someone commented on your post.", read: false },
    { id: 4, title: "Order Received", details: "Someone commented on your post.", read: false },
    { id: 5, title: "Order Received", details: "Someone commented on your post.", read: false },
    { id: 6, title: "Order Received", details: "Someone commented on your post.", read: false },
    { id: 7, title: "Order Received", details: "Someone commented on your post.", read: false },
  ];

  // Filter notifications based on `Active` state
  const filteredNotifications = sampleNotifications.filter(
    (notification) => notification.read === Active
  );

  useEffect(()=>{
    fetchReadNotification()
    fetchUnReadNotification()
  }, [Active ])

  return (
    <div className="flex justify-center items-center w-full h-full relative z-40 top-56 right-10 bg-opacity-50">
      <div className="flex flex-col gap-4 bg-white min-w-[25vw] sm:min-w-[21vw] min-h-[50vh] absolute rounded-lg shadow-md">
        <div className="">
          <h1 className="font-bold text-2xl mt-3 ml-3">Notifications</h1>
           <img
          onClick={() => Notifications.sethandleNotification(false)}
          src={close}
          alt="Close"
          className="size-7 cursor-pointer absolute right-4 top-4"
        />
        </div>
       
        <div className="flex items-center justify-center p-4 ">
          <h1
            onClick={() => setActive(false)}
            className={`w-[50%] text-center mx-3 cursor-pointer  text-lg ${
              Active
                ? "" 
                : "text-[#ff6584] border-b-2 border-[#ff6584] font-[500] text-lg"
            }`}
          >
            Unread
          </h1>
          <h1
            onClick={() => setActive(true)}
            className={`w-[50%] text-center mx-3 cursor-pointer text-lg ${
              Active
                ? "text-[#ff6584] border-b-2 border-[#ff6584] font-[500] "
                : ""
            }`}
          >
            Read
          </h1>
        </div>
        <div className="Notifications mx-4 flex flex-col gap-4 pb-5 overflow-y-scroll h-[30vh] scrollbar-hide">
          {Active ?  readNotification?.map((notification, index) => (
            <div
              key={notification.id}
              className="flex flex-col gap-2 cursor-pointer border border-[#ff6584] p-4 rounded-lg"
            >
              <div
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex justify-between gap-4"
              >
                <h1 className="text-sm font-[500]">{notification.title}</h1>
                <img src={dropDown} alt="Dropdown" className="" />
              </div>
              {openIndex === index && (
                <div className="flex flex-col text-[#D9D9D9] gap-2 mt-2">
                  <h1 className="text-sm font-[500]">{notification.message}</h1>
                </div>
              )}
            </div>
          )) :  unReadNotification?.map((notification, index) => (
            <div
              key={notification.id}
              className="flex flex-col gap-2 cursor-pointer border border-[#ff6584] p-4 rounded-lg"
            >
              <div
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                  
                }
                className="flex justify-between gap-4"
              >
                <h1  className="text-sm font-[500]">{notification.title}</h1>
                <img 
                onClick={()=>markNotification(notification._id)} 
                // onClick={() => {
                //   setTimeout(() => {
                //     markNotification(notification._id);
                //   }, 5000); // 5000ms = 5 seconds
                // }}
                src={dropDown} alt="Dropdown" className="" />
              </div>
              {openIndex === index && (
                <div className="flex flex-col text-[#D9D9D9] gap-2 mt-2">
                  <h1 className="text-sm font-[500]">{notification.message}</h1>
                </div>
              )}
            </div>
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default NotificationPopUp;