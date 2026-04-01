import type { RentLedgerDetails } from "../../types/ledgerTypes";
import { formatDate, formatMoney } from "../../lib/formatter";

export const getLedgerDetailsColumns = (
  setSelectedEntry: (entry: RentLedgerDetails) => void
) => {
  const cols = [
    {
      header: "Period",
      accessor: (l: RentLedgerDetails) => formatDate(l.period),
    },
    {
      header: "Entry Type",
      accessor: (l: RentLedgerDetails) => l.entry_type,
    },
    {
      header: "Amount",
      accessor: (l: RentLedgerDetails) => l.amount,
    },
    {
      header: "Balance",
      accessor: (l: RentLedgerDetails) => (
        <strong
          className={Number(l.balance) > 0 ? "text-danger" : "text-success"}
        >
          ₹{formatMoney(l.balance)}
        </strong>
      ),
      className: "text-center",
    },
    {
      header: "Description",
      accessor: (l: RentLedgerDetails) => l.description,
    },
    {
      header: "Action",
      accessor: (l: RentLedgerDetails) =>
        l.entry_type !== "RENT" ? (
          <button
            className="btn btn-sm btn-outline-info"
            onClick={() => setSelectedEntry(l)}
          >
            View Details
          </button>
        ) : null,
      className: "text-end",
    },
  ];

  return cols;
};
