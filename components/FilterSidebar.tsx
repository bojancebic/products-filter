"use client";

import React from "react";
import { FilterGroup, GroupCategory, Labels } from "../types/Product";

interface Props {
  filters: Record<string, string>;
  updateFilter: (key: string, value: string) => void;
  filterGroups: FilterGroup[];
  labels?: Labels;
  isOpen?: boolean; // drawer open for mobile
  onClose?: () => void;
}

export const FilterSidebar: React.FC<Props> = ({
  filters,
  updateFilter,
  filterGroups,
  labels,
  isOpen = false,
  onClose,
}) => {
  return (
    <>
      <div
        className={`sm:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        onClick={onClose}
      ></div>
      <nav
        className={`bg-white overflow-y-auto transition-transform duration-300
          ${isOpen ? "translate-x-0 fixed top-0 left-0 z-50 h-full w-64 shadow-lg" : "sm:static sm:translate-x-0 sm:w-64"}
          ${!isOpen ? "-translate-x-full sm:translate-x-0" : ""}`}
      >
        <div className="p-4">
          {onClose && (
            <button
              className="sm:hidden mb-4 text-gray-500 hover:text-gray-800"
              onClick={onClose}
            >
              Close
            </button>
          )}
          <h2 className="text-lg font-semibold mb-4">{"Filters"}</h2>
          {filterGroups.map((group) => {
            const title = labels?.groupCategoryTitles[group.groupCategory] || group.groupCategory;
            return (
              <div key={group.groupCategory} className="mb-4">
                <label htmlFor={"filter-" + group.groupCategory} className="block mb-2 font-medium">{title}</label>
                <select
                  id={"filter-" + group.groupCategory}
                  className="w-full border rounded p-2"
                  value={filters[group.groupCategory] || "all"}
                  onChange={(e) => updateFilter(group.groupCategory, e.target.value)}
                >
                  <option value="all">All</option>
                  {group.filters.map((f) => {
                    const category = group.groupCategory as GroupCategory;
                    const optionLabel = labels?.[category]?.[f] || f;
                    return (
                      <option key={f} value={f}>
                        {optionLabel}
                      </option>
                    );
                  })}
                </select>
              </div>
            );
          })}
          <div className="mb-4">
            <label htmlFor="keyword-search" className="block mb-2 font-medium">{labels?.searchByKeyword}</label>
            <input
              id="keyword-search"
              type="text"
              value={filters.keyword || ""}
              onChange={(e) => updateFilter("keyword", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>
        </div>
      </nav>
    </>
  );
};
