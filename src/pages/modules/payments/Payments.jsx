import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { VscEye } from "react-icons/vsc";
import { Link } from "react-router-dom";
import PagePath from "../../../components/PagePath";
import usePayments from "../../../hooks/payments/usePayments";
import Pagination from "../../../components/Pagination";


const Payments = () => {
  const navigate=useNavigate()
  const [rows, setRows] = useState([
    {
      id: '01',
      date: "12/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "John Doe",
      status: "Paid",
      paymentMode: "UPI", 
    },
    {
      id: '02',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Suraj Kumar",
      status: "Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '03',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Rahul Sharma",
      status: "Not Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '04',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Aditya Singh",
      status: "Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '05',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Jane Smith",
      status: "Not Paid",
      paymentMode: "Cash on Delivery", 
    },
  ]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedBranch, setSelectedBranch] = useState("Select");
  const [isOpen, setIsOpen] = useState(false);
const {fetchPaymentList, loading, paymentList, fetchPaymentStatus, paymentStatus,resetViewPayment} = usePayments();
const [limit, setLimit] = useState("10");
const [paymentMethod, setPaymentMethod] = useState("");
const [date, setDate] = useState("");

useEffect(() => {
  fetchPaymentList(limit,paymentMethod,date);
  fetchPaymentStatus();
},[]);

console.log(paymentList,paymentStatus);

const onItemsPerPageChange = (data) => {
  setLimit(data);
  fetchPaymentList(data, page, search);
};

  const handleSelect = (status) => {
    setPaymentMethod(status);
    const formattedDate = date
      ? new Date(date).toLocaleDateString("en-GB")
      : "";
    fetchPaymentList(limit,status,formattedDate);
    setSelectedBranch(status);
    setIsOpen(false);
  };

  const handleDate = (date) => {
    console.log(date);
    const formattedDate = date
      ? new Date(date).toLocaleDateString("en-GB")
      : "";
   setDate(date);
   fetchPaymentList(limit,paymentMethod,formattedDate);
  }



  return (
    <div className="w-full">
       <PagePath text="Payment" />
      <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5">
        {/* <h1 className="text-2xl font-semibold">Payments</h1> */}
        <div className="mx-auto mt-3 bg-white">
          <div className="flex lg:flex-row flex-col justify-between px-4 py-2 bg-white shadow-xs rounded-sm items-center">
            <div className="relative w-[48%]">
              <h2 className="text-lg font-semibold my-2">Select Payment Mode</h2>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-4 text-left font-semibold border rounded-md border-zinc-200 text-gray-800 flex justify-between items-center relative"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>

                {isOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2 absolute bg-white rounded-md z-10 w-44 top-14 right-0">
                    {paymentStatus?.map((Status) => (
                      <p
                        key={Status}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleSelect(Status)}
                      >
                        {Status}
                      </p>
                    ))}
                  </div>
                )}
              </button>
            </div>

            <div className="relative w-[48%]">
              <h2 className="text-lg font-semibold my-2">
                Select Date to View Payments List
              </h2>
              <input
                type="date"
                value={date}
                onChange={(e) => handleDate(e.target.value)}
                className="w-full px-4 py-4 border rounded-md border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#FF6584]"
              />
            </div>
          </div>
        </div>

        <div className="my-6">
          <h3 className="text-lg font-semibold mb-2">Payment List</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg border">
              <thead className="text-lg">
                <tr className="bg-[#FF6584] text-white">
                  <th className="py-3 px-4 text-center">SR.No</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Product Name</th>
                  <th className="py-3 px-4 text-center">Delivery Boy Name</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {paymentList?.paymentHistory.length == 0 ? "No Data Found" :
                 paymentList?.paymentHistory?.map((payment,index) => (
                  <tr
                    key={payment.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-md"
                  >
                    <td className="py-3 px-4 text-center font-[500]">{index+1}</td>
                    <td className="py-3 px-4 text-center font-[500]">{payment?.date}</td>
                    <td className="py-3 px-4 text-center font-[500]">{payment?.productName}</td>
                    <td className="py-3 px-4 text-center font-[500]">{payment?.deliveryBoyName}</td>
                    <td className="py-3 px-4 text-center font-[500]">{payment?.status}</td>
                    <td className="py-3 px-4 text-center font-[500] flex items-center justify-center"> 
                      <button
                      className=""
                      onClick={() => {
                        navigate(`/payments/viewpayments/${payment.deliveryBoyId}`)
                        resetViewPayment()
                        }}>
                        <VscEye className="text-xl  text-[#FF6584] cursor-pointer" />
                      </button>
                       
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination controls */}
        <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {paymentList?.currentPage && paymentList?.totalRecords ? (
              <>
                Showing {(paymentList?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  paymentList?.currentPage * limit,
                  paymentList?.totalRecords
                )}{" "}
                of {paymentList?.totalRecords} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          {/* <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
          <Pagination
                currentPage={paymentList?.currentPage}
                totalPage={paymentList?.totalRecords}
                onPageChange={onPageChange}
                onItemsPerPageChange={onItemsPerPageChange}
              />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Payments;
