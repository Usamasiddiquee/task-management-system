import { TASK_PRIORITY, TASK_STATUS } from "../../config/constants";

// Bootstrap 5.3 "subtle" badge colours
const statusClasses = {
  todo: "bg-secondary-subtle text-secondary-emphasis",
  "in-progress": "bg-info-subtle text-info-emphasis",
  done: "bg-success-subtle text-success-emphasis",
};

const priorityClasses = {
  low: "bg-success-subtle text-success-emphasis",
  medium: "bg-warning-subtle text-warning-emphasis",
  high: "bg-danger-subtle text-danger-emphasis",
};

const roleClasses = {
  admin: "bg-primary-subtle text-primary-emphasis",
  user: "bg-secondary-subtle text-secondary-emphasis",
};

const getLabel = (list, value) => {
  const found = list.find((item) => item.value === value);
  return found ? found.label : value;
};

function StatusBadge({ status }) {
  return (
    <span className={`badge rounded-pill ${statusClasses[status]}`}>
      {getLabel(TASK_STATUS, status)}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge rounded-pill ${priorityClasses[priority]}`}>
      {getLabel(TASK_PRIORITY, priority)}
    </span>
  );
}

export function RoleBadge({ role }) {
  return <span className={`badge rounded-pill text-capitalize ${roleClasses[role]}`}>{role}</span>;
}

export default StatusBadge;
