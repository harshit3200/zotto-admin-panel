import React ,{ useState } from 'react'
import LeftArrow from "../../../assets/LeftArrow.svg";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { Link } from 'react-router-dom';




const AssignProductToBranch = () => {
  //branch
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState('Select ');
  const branch = ['branch1 ', 'branch2', 'branch3', 'branch4'];

  //wing
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('Select');
  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

//branch
  const handleSelectBrand = (brand) => {
    setSelectedBranch(brand);
    setIsBranchOpen(false);
  };

//wing
const handleSelectSize = (size) => {
  setSelectedSize(size);
  setIsSizeOpen(false);
};

  return (
    <div>
        <div className="heading flex gap-4 items-center bg-white py-4 px-4">
          <Link to='/products'>
            <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
          </Link>
          
          <h1 className="text-3xl my-4 font-[500]">Assign Product To Branch</h1>          
        </div>

        {/* heading */}
        <div className="heading flex gap-4 items-center bg-white py-4 px-4 ">
            <h1 className="text-3xl my-4 font-[500]">Available Product Quantity: 
            <span className="text-[#FF6584] ml-2">9064</span></h1>
        </div>

        {/* first row */}
        <div className='lg:flex md:flex lg:flex-row md:flex-row gap-4 px-2'>
            <div className='w-full'>
                <h2 className="font-medium text-lg capitalize">Select Branch</h2>
                <div className="border w-full rounded-md border-zinc-200 bg-white">
                  <button
                    onClick={() => setIsBranchOpen(!isBranchOpen)}
                    className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                  >
                    {selectedBranch}
                    <span className="text-lg">{isBranchOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
                  </button>

                  {isBranchOpen && (
                    <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                      {branch.map((branch) => (
                        <p
                          key={branch}
                          className="hover:text-blue-600 cursor-pointer"
                          onClick={() => handleSelectBrand(branch)}
                        >
                          {branch}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
            </div>
            <div className='w-full'>
              <h2 className="font-medium text-lg capitalize">Already Available</h2>
              <input
                type="text"
                id="Price"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                placeholder="100"
                // value={Products[currentIndex].Price}
                // onChange={(e) => handleChange("Price", e.target.value)}
              />
            </div>
            <div className='w-full'>
              <h2 className="font-medium text-lg capitalize">Quantity to Add</h2>
              <input
                type="text"
                id="Price"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                placeholder="1500"
                // value={Products[currentIndex].Price}
                // onChange={(e) => handleChange("Price", e.target.value)}
              />
            </div> 
        </div>

        {/* second row */}
        <div className='lg:flex md:flex lg:flex-row md:flex-row gap-4 px-2'>
            <div className='w-full'>
            <h2 className="font-medium text-lg capitalize">Select Branch</h2>
              <div className="border w-full rounded-md border-zinc-200 bg-white">
                <button
                  onClick={() => setIsSizeOpen(!isSizeOpen)}
                  className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                >
                  {selectedSize}
                  <span className="text-lg">{isSizeOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
                </button>

                {isSizeOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                    {sizes.map((size) => (
                      <p
                        key={size}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleSelectSize(size)}
                      >
                        {size}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className='w-full'>
              <h2 className="font-medium text-lg capitalize">Already Available</h2>
              <input
                type="text"
                id="Price"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                placeholder="0"
                // value={Products[currentIndex].Price}
                // onChange={(e) => handleChange("Price", e.target.value)}
              />
            </div>
            <div className='w-full'>
              <h2 className="font-medium text-lg capitalize">Quantity</h2>
              <input
                type="text"
                id="Price"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                placeholder="Enter Quantity"
                // value={Products[currentIndex].Price}
                // onChange={(e) => handleChange("Price", e.target.value)}
              />
            </div> 
        </div>

        <p className="text-[#FF6584] font-medium text-sm">+Add More</p>

        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center w-full mx-2">
          <button
            className="bg-[#FF6584] text-[#ffffff] px-14 py-y rounded-md font-[500] text-lg"
            // onClick={handleSubmit}
          >
            Assign
          </button>
        </div>
    </div>
  )
}

export default AssignProductToBranch;