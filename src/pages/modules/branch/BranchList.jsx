import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../components/Table";
import { Eye, Edit, Trash2 } from "lucide-react";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { useRecoilState } from "recoil";
import { branchByIdAtom } from "../../../state/branches/branchesState";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import PagePath2 from "../../../components/PagePath2";
import Pagination from "../../../components/Pagination";

const branchColumns = [
  "Sr.No",
  "Branch Name",
  "Branch Manager Name",
  "Service Pincode",
  "Action"
];

const BranchList = () => {
  const navigate = useNavigate();

  const [sortOrder, setSortOrder] = useState("asc");
  const [limit, setLimit] = useState(15);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const [isDialogOpen, setDialogOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  const {
    allBranches,
    getBranchById,
    deleteBranch,
    fetchBranches,
    loading,
    error
  } = useAllBranch();

  const rowsPerPage = 8;

  // Search filter
  const filteredRows = allBranches.filter((row) =>
    row.branchName?.toLowerCase().includes(searchTerm.toLowerCase())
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

  const onPageChange = (data) => {
    setPage(data);
    fetchBranches(limit, data, searchTerm, sortOrder);
  };

  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearchTerm(newSearch);
    fetchBranches(limit, page, newSearch, sortOrder);
  };

  const handleDelete = async () => {
    if (selectedBranchId) {
      await deleteBranch(selectedBranchId);
      setDialogOpen(false);
      setSelectedBranchId(null);
    }
  };

  return (
    <div className=" grid gap-6 rounded-md shadow-2xl">
      <PagePath2
        title="Branch List"
        showSearch={true}
        searchTerm={searchTerm}
        addButtonText="Add"
        showAddButton={true}
        handleSearchTerm={handleSearch}
        addButtonLink="/branch/addbranch"
        placeholder="Search by branch name"
      />

      {/* Table */}

      <div className="lg:h-[680px] overflow-auto border border-[#262626]">
        {filteredRows?.length > 0 ? (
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
                allBranches.findIndex((branch) => branch.id === row.id) + 1;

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
                    <div className="flex justify-center items-center gap-3 text-[#FF6584]">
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
                        onClick={() => {
                          setSelectedBranchId(row.id);
                          setDialogOpen(true);
                        }}
                        className="w-5 h-5 cursor-pointer"
                      />
                      <ConfirmationDialog
                        isOpen={isDialogOpen}
                        onClose={() => {
                          setDialogOpen(false);
                          setSelectedBranchId(null);
                        }}
                        onConfirm={handleDelete}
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
        ) : (
          <div className="flex justify-center items-center h-[100px]">
            <h1 className="text-xl font-medium font-poppins">
              No Results Found
            </h1>
          </div>
        )}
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
