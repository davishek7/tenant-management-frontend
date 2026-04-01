import DataTable from "../../components/ui/DataTable";
import type { Tenant } from "../../types/unitTypes";
import { useLoaderData, useLocation, useSearchParams } from "react-router-dom";
import { getTenantColumns } from "../../config/tables/tenantsColumns";

export default function Tenants() {
  const location = useLocation()

  type LoaderData = {
    tenants: Tenant[]
    status: string;
  };
  
  const { tenants, status } = useLoaderData() as LoaderData

  const [searchParams, setSearchParams] = useSearchParams();

  const handleFilterChange = (value: string) => {
    setSearchParams({ status: value });
  };

  const columns = getTenantColumns(location.pathname);

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Tenants</h2>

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
        </div>
      </div>

      <DataTable
        columns={columns}
        data={tenants}
        emptyText="No tenants found"
      />
    </>
  );
}
