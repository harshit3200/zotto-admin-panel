import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../components/Table";
import { Eye, Edit, Trash2 } from "lucide-react";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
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
  const [sortOrder] = useState("asc");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const [isDialogOpen, setDialogOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  const {
    branches,
    deleteBranch,
    fetchBranches,
    resetBranch
  } = useAllBranch();

  useEffect(() => {
    fetchBranches(limit,page);
  },[]);
console.log(branches);


  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearchTerm(newSearch);
    fetchBranches(limit, page, newSearch, sortOrder);
  };

  const rows = branches?.branches?.map((branch,index) => ({
    id : branch.id,
    branchName : branch.branchName,
    branchManagerName :  branch.branchManagerName,
    servicePinCode : branch.servicePinCode
  }));

  const onPageChange = (data) => {
    setPage(data);
    fetchBranches(limit, data, searchTerm);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchCustomers(data, page);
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

      <div className=" overflow-auto border border-[#262626]">
        {branches?.branches?.length > 0 ? (
          <Table
            columns={branchColumns}
            rows={rows}
            tableClass="text-center"
            headerRowClass="bg-[#FF6584] text-[#FFFFFF]"
            thClass="p-4"
            thTypoClass="text-xl font-medium text-center"
            rowClass="text-base font-normal"
            renderRow={(row,index) => {
              return (
                <>
                  <td className="p-4 text-[#262626] text-base">{(page- 1)* 10 + index + 1}</td>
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
                         {
                           navigate(`/branch/viewbranchinfo/${row?.id}`);
                          resetBranch();
                         }
                        }
                        className="w-5 h-5 cursor-pointer"
                      />
                      <Edit
                        onClick={() =>
                         {
                           navigate(`/branch/editbranchinfo/${row?.id}`) ;
                           resetBranch();
                         }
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
      
       <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {branches?.currentPage && branches?.totalBranches ? (
              <>
                Showing {(branches?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  branches?.currentPage * limit,
                  branches?.totalBranches
                )}{" "}
                of {branches?.totalBranches} Entries
              </>
            ) : (
              "N/A"
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={branches?.currentPage}
              totalPage={branches?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
    </div>
  );
};

export default BranchList;
