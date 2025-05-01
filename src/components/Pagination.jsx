import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Pagination = ({
  currentPage,
  totalPage,
  itemsPerPageOptions = [10, 15, 20],
  onPageChange,
  onItemsPerPageChange,
}) => {
  const [pageInput, setPageInput] = useState(currentPage);
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[0]);

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
      setPageInput(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPage) {
      onPageChange(currentPage + 1);
      setPageInput(currentPage + 1);
    }
  };

  const handleItemsPerPageChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setItemsPerPage(value);
    onItemsPerPageChange(value);
  };

  const handlePageClick = (pageNumber) => {
    onPageChange(pageNumber);
    setPageInput(pageNumber);
  };

  return (
    <div className="flex items-center justify-center bg-white p-2 gap-1 rounded-lg shadow-md mt-6 w-[500px] h-[50px]">
      {/* Previous Button */}
      <button
        className="bg-white text-[#ff6584] border border-[#ff6584] cursor-pointer font-light w-[100px] h-[30px] flex items-center justify-center rounded-lg hover:bg-[#ff6584] hover:text-white "
        onClick={handlePrevClick}
        disabled={currentPage === 1}
      >
        {/* <IoIosArrowBack size={16} /> */}
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex space-x-6 mx-4">
        {/* {[1, 2, "...", 9, 10].map((page, index) => (
          <button
            key={index}
            className={`w-[30px] h-[30px] flex items-center justify-center rounded-lg text-sm font-medium ${
              page === 1 ? "bg-white text-[#ff6584]" : "bg-[#ff6584] text-white"
            } hover:bg-red-700 hover:text-white`}
          >
            {page}
          </button>
        ))} */}
        {Array.from({ length: totalPage }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              className={`w-[30px] h-[30px] flex items-center justify-center rounded-lg text-sm font-medium 
                ${
                  page === currentPage
                    ? "bg-white text-[#ff6584]"
                    : "bg-[#ff6584] text-white"
                } hover:bg-[#ff6584] hover:text-white`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          )
        )}
      </div>
      {/* Next Button */}
      <button
        className="bg-white text-[#ff6584] border border-[#ff6584] cursor-pointer font-light w-[100px] h-[30px] flex items-center justify-center rounded-lg hover:bg-[#ff6584] hover:text-white "
        onClick={handleNextClick}
        disabled={currentPage === totalPage}
      >
        {/* <IoIosArrowForward size={16} /> */}
        Next
      </button>
    </div>
  );
};

export default Pagination;
