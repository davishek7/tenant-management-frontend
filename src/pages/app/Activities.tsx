import type { Activity } from "../../types/activityTypes";
import { useLoaderData, useSearchParams } from "react-router-dom";
import { formatDate } from "../../lib/formatter";
import { ACTIVITY_ENTITY_OPTIONS } from "../../types/activityEnums";


function getEntityIcon(entity: string) {
    switch (entity) {
        case "PAYMENT":
            return "fa-solid fa-money-bill-wave text-success";
        case "UTILITY":
            return "fa-solid fa-bolt text-primary";
        case "ADJUSTMENT":
            return "fa-solid fa-screwdriver-wrench text-warning";
        case "TENANT":
            return "fa-solid fa-user text-info";
        case "UNIT":
            return "fa-solid fa-house text-secondary";
        default:
            return "fa-solid fa-file-lines text-muted";
    }
}

export default function Activities() {
    const { activities, entity } = useLoaderData() as {
        activities: Activity[],
        entity: string
    }

    const [searchParams, setSearchParams] = useSearchParams()

    const handleFilterChange = (value: string) => {
        setSearchParams({ entity: value })
    }

    return (
        <>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">Activities</h2>
                <div className="d-flex gap-2">
                    {/* Activity filter */}
                    <select
                        className="form-select form-select-sm"
                        style={{ width: "160px" }}
                        value={entity}
                        onChange={(e) => handleFilterChange(e.target.value)}
                    >
                        {ACTIVITY_ENTITY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Activity List */}
            <div className="card shadow-sm">
                <div className="list-group list-group-flush">

                    {activities.length === 0 && (
                        <div className="p-4 text-center text-muted">
                            No activities yet
                        </div>
                    )}

                    {activities.map((activity) => (
                        <div
                            key={activity.id}
                            className="list-group-item d-flex align-items-start gap-3"
                        >
                            {/* Icon */}
                            <div className="fs-5 mt-1">
                                <i
                                    className={getEntityIcon(
                                        activity.entity_type
                                    )}
                                ></i>
                            </div>

                            {/* Content */}
                            <div className="flex-grow-1">

                                <div className="fw-semibold">
                                    {activity.action}
                                </div>

                                <div className="text-muted small mb-1">
                                    {activity.description}
                                </div>

                                <div className="small text-secondary">
                                    {activity.entity_type} •{" "}
                                    {activity.entity_id}
                                </div>

                                <div className="small text-muted mt-1">
                                    {formatDate(activity.created_at)}
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </>
    );
}
