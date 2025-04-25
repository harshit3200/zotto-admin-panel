import React, { useState , useEffect  } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import banneroner from "../../../assets/banner-img-one.png";
import BanneronerTwo from "../../../assets/banner-img-two.png";
import banneronerThree from "../../../assets/banner-img-three.png";
import banneronerFour from "../../../assets/banner-img-four.png";
import useBanner from "../../../hooks/banner/useBanner";
import Pagination from "../../../components/Pagination";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";


const customersData = [
  {
    id: 1,
    name: "Banner No.1",

    image: banneroner,
  },
  { 
    id: 2,
    name: "Banner No.2",

    image: BanneronerTwo,
  },
  {
    id: 3,
    name: "Banner No.3",
    image: banneronerThree,
  },
  {
    id: 4,
    name: "Banner No.4",
    image: banneronerFour,
  },
];

const Banner = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [addCustomer, setAddCustomer] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { fetchbanners, banner, fetchBannerDelete } = useBanner();
  const [selectBanner, setSelectBanner] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchbanners(limit, page);
  }, [limit, page]);

  const onPageChange = (data) => {
    setPage(data);
    fetchbanners(limit, data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchbanners(data, page);
  };

  const handleDeleteOrder = (order) => {
    setSelectBanner(order);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (selectBanner) {
      console.log("selectBanner", selectBanner);
      try {
        await fetchBannerDelete(selectBanner._id);
        fetchbanners(limit, page);
      } catch (error) {
        console.error("Error deleting order:", error);
      }
      setShowDeleteDialog(false);
    }
  };


  return (
    <>
      <div className="flex justify-between p-6 bg-white shadow-xs rounded-sm text-center items-center">
        <h2 className="text-xl font-semibold">Banner List</h2>
        <Link to="/banner/aadbannerlist">
          <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600">
            <FaPlus /> Add New Banner
          </button>
        </Link>
      </div>

      <div className="bg-white p-6 min-h-auto rounded-lg shadow-md mt-2">
        {/* Header section */}
        <div className="w-full max-h-[500px] overflow-y-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SL. No.</th>
                <th className="p-4">Banner No.</th>
                <th className="p-4">Banner Image</th>

                {/* <th className="p-4">Status</th> */}
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
            {banner?.banners?.map((banner, index) => (
                <tr
                  key={banner._id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] items-center"
                >
                  <td className="p-4 text-center">
                    {(page - 1) * limit + index + 1}
                  </td>
                  <td className="p-4 text-center">{banner.bannerNo}</td>
                  <td className="p-4 text-center">

                    <img
                      src={banner.images[0]}
                      alt={banner.name}
                      className="h-16 w-auto mx-auto"
                    />
                  </td>
                 

                  <td className="p-4 flex gap-3 justify-center items-center">
                    <Link to={`/banner/edit-banner-list/${banner._id}`}>
                      <button className="text-red-500 hover:text-red-700 cursor-pointer">
                        <FiEdit size={20} />
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDeleteOrder(banner)}
                      className="text-red-500 hover:text-red-700 cursor-pointer "
                    > 
                      <FiTrash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-4 flex items-center justify-between  ">
          <div className="text-sm text-gray-600">
            Showing 1 to 4 of 4 Entries
          </div>
          <div className="flex gap-2">
            <button className="px-6 py-2 border rounded hover:bg-gray-50 text-[#FF6584]">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#FF6584] text-white rounded ">
              1
            </button>
            <button className="px-6 py-2 border rounded text-[#FF6584] hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
