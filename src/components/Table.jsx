import { Typography } from "@material-tailwind/react";

const Table = ({
  columns,

  rows,
  renderRow,
  tableClass = "",
  headerRowClass = "",
  thClass = "",
  thTypoClass = "",
  rowClass = ""
}) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full min-w-max table-auto ${tableClass}`}>
        <thead>
          <tr className={`${headerRowClass}`}>
            {columns?.map((col, i) => (
              <th key={i} className={`${thClass}`}>
                <Typography
                  className={`${thTypoClass} font-poppins font-medium`}
                >
                  {col}
                </Typography>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length == 0 ? "No Data Found" : 
          rows?.map((row, i) => (
            <tr key={i} className={`${rowClass} font-normal odd:bg-[#FFFAFB]`}>
              {renderRow(row, i)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
