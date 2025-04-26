import React, { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import productImg from "../../../assets/product.png";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import useProduct from "../../../hooks/product/useProduct";

const ProductList = () => {
  const [rows, setRows] = useState([
    {
      id: 1,
      productName: "Whisper Ultra Soft",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      id: 2,
      productName: "Whisper Ultra Soft",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 3,
      productName: "Whisper Ultra Soft",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 4,
      productName: "Whisper Ultra Soft",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      id: 5,
      productName: "Whisper Ultra Soft",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
  ]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { fetchAllProducts, allProducts } = useProduct();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  console.log("allProducts", allProducts);

  const filteredRows = rows.filter((row) =>
    row.productName.toLowerCase().includes(search.toLowerCase())
  );
  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-[100%]">
      <div className="flex lg:flex justify-between lg:flex-row flex-col p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Product List</h2>
        <div className="flex justify-between items-center my-4">
          <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder=""
              className="border p-2 rounded"
              // value={searchTerm}
              // onChange={handleSearchTerm}
            />
          </div>
        </div>
        <Link to="/products/addProduct">
          <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 hover:bg-red-600 my-4 lg:my-0">
            <FaPlus /> Add
          </button>
        </Link>
      </div>

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4">Image</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Available Product Quantity</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {allProducts.products.map((product, index) => (
                <tr className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                  <td className="p-4 text-center">0{index + 1}</td>
                  <td className="py-4">
                    <div className="flex justify-center items-center gap-4 ">
                      <img
                        src={product.image}
                        alt={product.productName}
                        className="w-16 h-16 rounded"
                      />
                    </div>
                  </td>

                  <td className="p-4 text-center">{product.productName}</td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-center">
                      {product.availableProductQuantity}
                      <p className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        +Add
                      </p>
                      <p className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        -remove
                      </p>
                    </div>
                  </td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <Link to="/products/assignBranch">
                      <p className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        Assign to Branch
                      </p>
                    </Link>
                    <Link to="/products/viewProduct">
                      <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        <VscEye />
                      </button>
                    </Link>
                    <Link to="/products/editProduct">
                      <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        <FaEdit />
                      </button>
                    </Link>
                    <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center text-xl text-gray-700 mt-10 ">
          <span>
            Showing{" "}
            {Math.min((page - 1) * rowsPerPage + 1, filteredRows.length)} to{" "}
            {Math.min(page * rowsPerPage, filteredRows.length)} of{" "}
            {filteredRows.length} entries
          </span>
          <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`p-2 border rounded-lg ${
                  page === idx + 1 ? "bg-[#FF6584] text-white" : ""
                } w-[40px]`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
