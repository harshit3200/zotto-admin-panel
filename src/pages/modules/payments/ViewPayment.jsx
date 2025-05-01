import { useParams } from "react-router-dom";
import Navigator from "../../../components/Navigator";
import PagePath from "../../../components/PagePath";
import Table from "../../../components/Table";
import usePayments from "../../../hooks/payments/usePayments";
import { useEffect } from "react";

const ViewPayment = () => {

  const {fetchPaymentDetails, paymentDetails} = usePayments();
  const { id } = useParams();
  
  useEffect(() => {
    if(id)
    fetchPaymentDetails(id);
  },[id]);
  console.log(id,paymentDetails);

  const productColumns = [
    "SR.No",
    "Product Name",
    "Customer Name",
    "Total Amount",
  ]

  const productRows = paymentDetails?.paymentHistory?.map((payments,index) => ({
    id: index +1,
    name: payments.productName,
    customer: payments.customerName,
    amount: payments.totalAmount
  }))
  
  
  
  /* [
    { id: "1", name: "Product A", customer: "John Doe", amount: "$100" },
    { id: "2", name: "Product B", customer: "Jane Smith", amount: "$150" },
    { id: "3", name: "Product C", customer: "Alice Johnson", amount: "$200" },
  ] */

  
  return (
    <div className="">
    <PagePath text="View Payment" path="/payments" />
    <div className="p-4 grid gap-6 sm:p-6 space-y-6 bg-[#FFFFFF] mt-4">
      
      {/* <Navigator to="/payments" title="View Payment" /> */}

      {/* Delivery Info */}
      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-y-3 gap-x-6">
        <span className="font-medium text-xl font-poppins text-[#262626]">
          Delivery Boy Name:
        </span>
        <span className="font-normal text-xl font-poppins text-[#262626]">
          {paymentDetails?.deliveryBoy?.fullName}
        </span>

        <span className="font-medium text-xl font-poppins text-[#262626]">
          Date:
        </span>
        <span className="font-normal text-xl font-poppins text-[#262626]">
          {paymentDetails?.deliveryBoy?.Date}
        </span>
      </div>

      {/* Payment History */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-medium text-[#262626] font-poppins">
            Payment History (Cash):
          </h2>
        </div>

        <div className="max-h-[600px] overflow-auto">
          <Table
            columns={productColumns}
            rows={productRows}
            tableClass="text-start w-full overflow-x-auto"
            headerRowClass="bg-[#EEEEEE] text-[#262626] border-b border-[#EEEEEE]"
            thClass="py-3 px-6"
            thTypoClass="text-base text-start"
            rowClass="text-sm border-b border-[#EEEEEE]"
            renderRow={(row, i) => (
              <>
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{row.name}</td>
                <td className="px-4 py-2">{row.customer}</td>
                <td className="px-4 py-2">{row.amount}</td>
              </>
            )}
          />
        </div>
        {/* Status and Grand Total Section */}
        <div className="w-full flex flex-col md:flex-row gap-6 justify-between mt-6 sm:mt-11">
          <div className="h-auto md:h-[103px] w-full md:w-[310px] flex flex-col gap-2">
            <h1 className="text-lg sm:text-xl font-medium font-poppins text-[#262626]">
              Status
            </h1>
            <p className="h-[65px] flex items-center px-4 border border-[#BABABA] text-base font-normal font-poppins text-[#262626] rounded">
              Not Given By Delivery Boy Yet
            </p>
          </div>

          <div className="h-auto md:h-[103px] w-full md:w-[310px] flex flex-col gap-2">
            <h1 className="text-lg sm:text-xl font-medium font-poppins text-[#262626]">
              Grand Total
            </h1>
            <p className="h-[65px] flex items-center px-4 border border-[#BABABA] text-base font-normal font-poppins text-[#262626] rounded">
             {paymentDetails?.grandTotal}
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ViewPayment;
