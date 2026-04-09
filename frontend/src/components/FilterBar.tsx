import React from "react";
import { FilterType } from "../types/task";

interface Props {
  current: FilterType;
  onChange: (f: FilterType) => void;
  counts: { all: number; pending: number; completed: number };
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
];

const FilterBar: React.FC<Props> = ({ current, onChange, counts }) => (
  <div className="filter-bar">
    {FILTERS.map(({ label, value }) => (
      <button
        key={value}
        className={`filter-btn ${current === value ? "active" : ""}`}
        onClick={() => onChange(value)}
      >
        {label}
        <span className="filter-count">{counts[value]}</span>
      </button>
    ))}
  </div>
);

export default FilterBar;
