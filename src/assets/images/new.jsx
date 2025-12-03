import React, { useState, useRef, useEffect } from "react";
import { Funnel, Calendar } from "lucide-react";

const FilterDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All Time");
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filters = [
    "All Time",
    "Past 1 hour",
    "Past 24 hours",
    "Today",
    "Yesterday",
    "Last 7 days",
    "Last 30 days",
    "Last 90 days",
    "Month to date",
  ];

  const handleFilterSelect = (item) => {
    setSelectedFilter(item);
    setIsOpen(false); // close dropdown after selecting
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 flex border border-[#0a66c2] rounded-lg text-sm gap-2 items-center cursor-pointer text-[#0a66c2] hover:bg-blue-50"
      >
        {selectedFilter} <Funnel size={16} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-[420px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 flex">
          {/* Left Side Options */}
          <div className="w-1/2 border-r border-gray-200 py-3">
            <ul className="flex flex-col">
              {filters.map((item) => (
                <li
                  key={item}
                  onClick={() => handleFilterSelect(item)}
                  className={`px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${
                    item === selectedFilter
                      ? "bg-blue-50 font-medium text-[#0a66c2]"
                      : "text-gray-700"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side - Custom Range */}
          <div className="w-1/2 p-4 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium mb-2 text-gray-700">
                Custom Date Range
              </p>
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="mm / dd / yyyy"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                  <Calendar
                    size={16}
                    className="absolute right-3 top-2.5 text-gray-400"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="mm / dd / yyyy"
                    disabled
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-400 bg-gray-100 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 border-t pt-3">
              <div className="bg-[#f9fafb] rounded-md p-3 flex items-start gap-2">
                <span className="text-yellow-500 text-lg">👑</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Explore beyond 30 days
                  </p>
                  <p className="text-xs text-gray-500 mb-2">
                    Upgrade your plan for full date access and insights.
                  </p>
                  <a
                    href="#"
                    className="text-xs text-[#0a66c2] font-medium hover:underline"
                  >
                    Upgrade Now →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
