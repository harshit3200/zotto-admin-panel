// components/PageHeader.jsx
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";


const PagePath2 = ({ title, searchTerm, handleSearchTerm, showSearch , showAddButton = true, addButtonLink , addButtonText, inputType = "text",placeholder = "" }) => {

  return (
    <div className={`flex lg:flex
     ${showAddButton ? "justify-between" : "gap-32"}
     p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 `}>
      <h2 className="text-xl font-semibold ">{title}</h2>

      {showSearch ? (
        <div className="flex justify-between items-center ">
          <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type={inputType}
              placeholder={placeholder}
              className="border p-2 px-4 rounded-lg"
              value={searchTerm}
              onChange={handleSearchTerm}
            />
          </div>
        </div>
      ) : null}

      {showAddButton && (
        <Link to={addButtonLink}>
          <button className="bg-[#FF6584] text-white px-15 py-1.5 rounded-lg flex justify-center  items-center gap-2 cursor-pointer my-4 lg:my-0">
            <FaPlus /> {addButtonText}
          </button>
        </Link>
      )}
    </div>
  );
};

export default PagePath2;
