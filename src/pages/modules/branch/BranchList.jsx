import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../components/Table";
import { Eye, Edit, Trash2 } from "lucide-react";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { useRecoilState } from "recoil";
import { branchByIdAtom } from "../../../state/branches/branchesState";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";

const branchColumns = [
  "Sr.No",
  "Branch Name",
  "Branch Manager Name",
  "Service Pincode",
  "Action"
];

// const brancheRows = [
//   {
//     id: "01",
//     name: "Supply Wing",
//     manager: "Wade Warren",
//     pincode: "39495, 21548"
//   },
//   {
//     id: "02",
//     name: "Supply Wing",
//     manager: "Wade Warren",
//     pincode: "39495, 21548"
//   },
//   { id: "03", name: "Supply Wing", manager: "Wade Warren", pincode: "39495" },
//   {
//     id: "04",
//     name: "Supply Wing",
//     manager: "Wade Warren",
//     pincode: "39495, 21548"
//   },
//   { id: "05", name: "Supply Wing", manager: "Wade Warren", pincode: "39495" }
// ];

const BranchList = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const { branches, SearchByBranch, deleteBranch, loading, error } =
    useAllBranch();
  const [branchById, setBrancheId] = useRecoilState(branchByIdAtom);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const rowsPerPage = 8;

  // Search filter
  const filteredRows = branches.filter((row) =>
    row.branchName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="p-6 grid gap-6 bg-[#FFFFFF]">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between bg-white rounded-lg items-start md:items-center p-4 md:p-6 gap-4">
        {/* Title */}
        <h1 className="text-xl md:text-2xl font-medium font-poppins">
          Branch List
        </h1>

        {/* Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <label className="text-base text-[#262626] font-normal font-poppins">
            Search:
          </label>
          <input
            id="search"
            type="text"
            placeholder="Search by branch name"
            className="border border-[#262626] rounded-lg h-10 w-full sm:w-60 placeholder:text-center placeholder:text-[#9A9A9A]"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Add Branch Button */}
        <button
          onClick={() => navigate("/branch/addbranch")}
          className="bg-[#FF6584] w-full sm:w-[200px] p-2 rounded-lg text-white text-base font-medium font-poppins"
        >
          + Add
        </button>
      </div>

      {/* Table */}
      <div className="lg:h-[680px] overflow-auto border border-[#262626]">
        <Table
          columns={branchColumns}
          rows={paginatedRows}
          tableClass="text-center"
          headerRowClass="bg-[#FF6584] text-[#FFFFFF]"
          thClass="p-4"
          thTypoClass="text-xl font-medium text-center"
          rowClass="text-base font-normal"
          renderRow={(row) => {
            const index =
              branches.findIndex((branch) => branch.id === row.id) + 1;
            const handleDelete = () => {
              // Perform delete action here
              deleteBranch(row.id);
              setDialogOpen(false); // Close the dialog after confirming
            };

            return (
              <>
                <td className="p-4 text-[#262626] text-base">{index}</td>
                <td className="p-4 text-[#262626] text-base">
                  {row.branchName}
                </td>
                <td className="p-4 text-[#262626] text-base">
                  {row.branchManagerName}
                </td>
                <td className="p-4 text-[#262626] text-base">
                  {row.servicePinCode}
                </td>
                <td className="bg-blue-gray-50/50">
                  <div className="flex justify-center items-center gap-3 text-pink-500">
                    <Eye
                      onClick={() =>
                        navigate(`/branch/viewbranchinfo/${row.id}`)
                      }
                      className="w-5 h-5 cursor-pointer"
                    />
                    <Edit
                      onClick={() =>
                        navigate(`/branch/editbranchinfo/${row.id}`)
                      }
                      className="w-5 h-5 cursor-pointer"
                    />
                    <Trash2
                      onClick={() => setDialogOpen(true)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    <ConfirmationDialog
                      isOpen={isDialogOpen}
                      onClose={() => setDialogOpen(false)} // Close dialog when clicking cancel or backdrop
                      onConfirm={handleDelete} // Handle confirmation (delete action)
                      title="Are you sure you want to delete this branch?"
                      confirmText="Delete"
                      cancelText="Cancel"
                    />
                  </div>
                </td>
              </>
            );
          }}
        />

        {/* <Table
          columns={branchColumns}
          rows={paginatedRows}
          tableClass="text-center"
          headerRowClass="bg-[#FF6584] text-[#FFFFFF]"
          thClass="p-4"
          thTypoClass="text-xl font-medium text-center"
          rowClass="text-base font-normal"
          renderRow={(row) => (
            <>
              <td className="p-4 text-[#262626] text-base">{row.id}</td>
              <td className="p-4 text-[#262626] text-base">{row.branchName}</td>
              <td className="p-4 text-[#262626] text-base">
                {row.branchManagerName}
              </td>
              <td className="p-4 text-[#262626] text-base">
                {row.servicePinCode}
              </td>
              <td className="bg-blue-gray-50/50">
                <div className="flex justify-center items-center gap-3 text-pink-500">
                  <Eye
                    onClick={() => navigate("/branch/viewbranchinfo")}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <Edit
                    onClick={() => navigate("/branch/editbranchinfo")}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <Trash2 className="w-5 h-5 cursor-pointer" />
                </div>
              </td>
            </>
          )}
        /> */}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-xl text-gray-700">
        <span>
          Showing {Math.min((page - 1) * rowsPerPage + 1, filteredRows.length)}{" "}
          to {Math.min(page * rowsPerPage, filteredRows.length)} of{" "}
          {filteredRows.length} entries
        </span>

        <div className="flex items-center gap-2 text-[#FF6584] text-lg">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 border border-[#FF6584] rounded-lg disabled:opacity-50"
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => handlePageChange(idx + 1)}
              className={`p-2 border rounded-lg w-[40px] ${
                page === idx + 1 ? "bg-[#FF6584] text-white" : ""
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="px-4 py-2 border border-[#FF6584] rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchList;
