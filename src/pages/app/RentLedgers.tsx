import type { RentLedger } from "../../types/ledgerTypes";
import {
  useLoaderData,
  useLocation,
  useSearchParams,
  useRevalidator,
} from "react-router-dom";
import { formatDate, formatMoney } from "../../lib/formatter";
import DataTable from "../../components/ui/DataTable";
import { api } from "../../lib/axios";
import { toast } from "react-toastify";
import { getLedgersColumns } from "../../config/tables/ledgersColumns";


export default function RentLedgers() {
  const revalidator = useRevalidator();
  const location = useLocation()

  const { rentLedgers, status } = useLoaderData() as {
    rentLedgers: RentLedger[];
    status: string;
  };

  const [searchParams, setSearchParams] = useSearchParams();

  const handleFilterChange = (value: string) => {
    setSearchParams({ status: value });
  };

  const columns = getLedgersColumns(location.pathname)
  
  const handleGenerate = async () => {
    const { data } = await api.post("rent-ledger/generate");
    if (data.created === 0) {
      toast.info(`Ledger already up to date for ${formatDate(data.period)}`);
    } else {
      toast.success(
        `${data.created} ledger entries created for ${formatDate(data.period)}`,
      );
    }
    revalidator.revalidate();
  };

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Rent Ledgers</h2>

        <div className="d-flex gap-2">
          {/* Tenant filter */}
          <select
            className="form-select form-select-sm"
            style={{ width: "160px" }}
            value={status}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="ACTIVE">Active Tenants</option>
            <option value="VACATED">Vacated Tenants</option>
            <option value="ALL">All Tenants</option>
          </select>

          {/* Generate button */}
          <button onClick={handleGenerate} className="btn btn-success btn-sm">
            <i className="fa-solid fa-gear"></i> Generate Ledgers
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={rentLedgers}
        emptyText="No ledger records found"
      />
    </>
  );
}
