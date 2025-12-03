import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Chart from "react-apexcharts";
import { toast } from "react-toastify";
import {
  Copy,
  ChartColumnIncreasing,
  CalendarDays,
  Funnel,
  Calendar,
} from "lucide-react";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [chart, setChart] = useState(null);
  const [chart2, setChart2] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All Time");
  const [selectedFilter2, setSelectedFilter2] = useState("All Time");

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

  console.log(selectedFilter);
  const filterState =
    selectedFilter === "All Time"
      ? "0"
      : selectedFilter === "Past 1 hour"
      ? "1"
      : selectedFilter === "Past 24 hours"
      ? "2"
      : selectedFilter === "Today"
      ? "3"
      : selectedFilter === "Yesterday"
      ? "4"
      : selectedFilter === "Last 7 days"
      ? "5"
      : selectedFilter === "Last 30 days"
      ? "6"
      : selectedFilter === "Last 90 days"
      ? "7"
      : selectedFilter === "Month to date"
      ? "8"
      : console.log(filterState, "filstate");

  const filterState1 =
    selectedFilter2 === "All Time"
      ? "0"
      : selectedFilter2 === "Past 1 hour"
      ? "1"
      : selectedFilter2 === "Past 24 hours"
      ? "2"
      : selectedFilter2 === "Today"
      ? "3"
      : selectedFilter2 === "Yesterday"
      ? "4"
      : selectedFilter2 === "Last 7 days"
      ? "5"
      : selectedFilter2 === "Last 30 days"
      ? "6"
      : selectedFilter2 === "Last 90 days"
      ? "7"
      : selectedFilter2 === "Month to date"
      ? "8"
      : console.log(filterState1, "filstate");

  useEffect(() => {
    const fetchFormData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";

      try {
        const response = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form/analytics/statsFilter?id=${id}&filter=${filterState}&timezone=Asia/Kolkata`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setChart(res.data);

        const resp = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form/analytics/status?id=${id}&filter=${filterState1}&timezone=Asia/Kolkata`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setChart2(resp.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFormData();
  }, [filterState, filterState1]);

  const getHoursAgo = (timestamp) => {
    const created = new Date(timestamp);
    const now = new Date();
    const diffMs = now - created;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return "Just now";
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  const form = data;
  const submissions = form.submissionCount;

  console.log(chart.inbox, "inbox");
  console.log(
    chart2?.success?.map((item) => item.category),
    "success"
  );

  const chartData = chart2?.success?.map((item) => item.total);
  const chartDataString = chartData?.join(",");

  const chartFailure = chart2?.failure?.map((item) => item.total);
  const chartFailureString = chartFailure?.join(",");

  console.log(chartFailureString, "fail");

  const handleFilterSelect = (item) => {
    setSelectedFilter(item);
    setIsOpen(false);
  };

  const handleFilterSelect2 = (item) => {
    setSelectedFilter2(item);
    setIsOpen2(false);
  };

  const successItems = chart2?.success?.filter(
    (item) => item.category === "success"
  );
  console.log(successItems, "success");

  console.log(selectedFilter2, "setselect2");
  console.log(chart2.success, "chart2");

  return (
    <div className="lg:flex">
      <div className="lg:p-6 lg:w-2/3 flex flex-col gap-6 w-full">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          {/* Total Submissions */}
          <div className="bg-white rounded-xl border border-gray-300 flex flex-col justify-center">
            <h2 className="text-gray-700 font-semibold mt-5 text-md text-center">
              Total Submission
            </h2>
            <p className="text-4xl font-bold text-[#0a66c2]  text-center">
              {submissions}
            </p>
            <div className="mt-4 text-center space-x-5 py-4 border-gray-300 border-t flex justify-around">
              <span className="font-medium flex items-center justify-center gap-2">
                <p className="w-3 h-3 bg-[#34D399]"></p>
                {form.submissionCount} Inbox
              </span>

              <span className=" font-medium flex items-center gap-2">
                <p className="w-3 h-3 bg-red-500"></p>
                {chart.spam} Spam
              </span>
            </div>
          </div>

          {/* Last Submitted */}
          <div className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col items-center justify-center">
            <h2 className="text-gray-700 font-semibold text-md">
              Last Submitted on
            </h2>
            <p className="text-2xl font-bold text-[#0a66c2] mt-2">
              {getHoursAgo(form.createdAt)}
            </p>

            <p className=" mt-1 text-sm">
              {new Date(form.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Submissions Chart 1*/}
        <div className="bg-white rounded-xl border border-gray-300">
          <div className="sm:flex justify-between items-center mb-4 border-b py-4 border-gray-300 px-6">
            <h2 className="text-gray-700 font-semibold text-lg">Submissions</h2>
            <div className="flex gap-3 relative">
              <button
                className="px-4 flex border border-[#0a66c2] rounded-lg text-sm gap-2 items-center cursor-pointer text-[#0a66c2] hover:bg-blue-50 relative font-semibold"
                onClick={() => setIsOpen(!isOpen)}
              >
                {selectedFilter} <Funnel size={16} />
              </button>

              {/* Dropdown */}
              {isOpen && (
                <div className="absolute right-0 top-9 mt-2 sm:w-[450px] bg-white border border-gray-200 rounded-lg z-50">
                  <div className="border-b border-gray-300 py-4 px-4 font-semibold text-xl">
                    Filter Options
                  </div>
                  <div className="flex">
                    {/* Left Side */}
                    <div className="w-2/4 border-r border-gray-200 py-3">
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

                    {/* Right Side */}
                    <div className="w-full flex flex-col justify-between">
                      <div>
                        <p className="text-sm px-5 py-2 mt-3 font-medium mb-2 text-gray-700">
                          Custom Date Range
                        </p>
                        <div className="space-y-2 px-4">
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

                      <div className="mt-4 px-3 pb-3">
                        <div className="bg-[#f9fafb] border border-gray-300 rounded-md p-3 flex items-start gap-2">
                          <span className="text-yellow-500 text-lg">👑</span>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              Explore beyond 30 days
                            </p>
                            <p className="text-xs text-gray-500 mb-2">
                              Upgrade your plan for full date access and
                              insights.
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
                </div>
              )}

              <div className=" border flex border-gray-300 rounded-lg text-sm">
                <div className="text-[#0a66c2] bg-blue-100 px-3 py-2 cursor-pointer hover:bg-blue-200">
                  {" "}
                  <ChartColumnIncreasing />
                </div>
                <div className=" px-3 py-2 cursor-pointer text-gray-700 hover:bg-gray-100">
                  {" "}
                  <CalendarDays />
                </div>
              </div>
            </div>
          </div>

          {chart.inbox > 0 ? (
            <Chart
              type="bar"
              height={250}
              series={[
                {
                  name: "Inbox",
                  data: [chart.inbox],
                },
              ]}
              options={{
                chart: {
                  type: "bar",
                  toolbar: { show: false },
                },
                plotOptions: {
                  bar: {
                    horizontal: false,
                    columnWidth: "70%",
                    endingShape: "rounded",
                    borderRadius: 10,
                    borderRadiusApplication: "end",
                  },
                },
                dataLabels: { enabled: false },
                xaxis: {
                  categories: ["13/10"],
                },
                colors: ["#34D399", "#EF4444"],
                legend: {
                  position: "top",
                },
              }}
            />
          ) : (
            <div className="p-6 sm:p-0">
              <div className="bg-red-50 max-w-lg mx-auto rounded-lg p-8 mb-5">
                <div className="flex gap-10">
                  <div>
                    <img
                      src="https://dev-formapi.zunoy.com/images/Form.svg"
                      className="w-12"
                    />
                  </div>
                  <div>
                    <p className="text-gray-700">
                      Data is unavailable for the chosen time frame.
                    </p>
                    <p className="font-semibold text-2xl">No records found!</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submissions Chart 2*/}
        <div className="bg-white rounded-xl border border-gray-300 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gray-700 font-semibold text-lg">
              Submission Status
            </h2>
            <div className="relative">
              <button
                className="px-4 py-2 flex border border-[#0a66c2] rounded-lg text-sm gap-2 items-center cursor-pointer text-[#0a66c2] hover:bg-blue-50 font-semibold"
                onClick={() => setIsOpen2(!isOpen2)}
              >
                {selectedFilter2} <Funnel size={20} />
              </button>

              {/* Dropdown */}
              {isOpen2 && (
                <div className="absolute bottom-13 right-0 mt-2 sm:w-[450px] w-[350px] bg-white border border-gray-200 rounded-lg z-50">
                  <div className="border-b border-gray-300 py-4 px-4 font-semibold text-xl">
                    Filter Options
                  </div>
                  <div className="flex">
                    {/* Left Side */}
                    <div className="w-2/4 border-r border-gray-200 py-3">
                      <ul className="flex flex-col">
                        {filters.map((item) => (
                          <li
                            key={item}
                            onClick={() => handleFilterSelect2(item)}
                            className={`px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${
                              item === selectedFilter2
                                ? "bg-blue-50 font-medium text-[#0a66c2]"
                                : "text-gray-700"
                            }`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right Side */}
                    <div className="w-full flex flex-col justify-between">
                      <div>
                        <p className="text-sm px-5 py-2 mt-3 font-medium mb-2 text-gray-700">
                          Custom Date Range
                        </p>
                        <div className="space-y-2 px-4">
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

                      <div className="mt-4 px-3 pb-3">
                        <div className="bg-[#f9fafb] border border-gray-300 rounded-md p-3 flex items-start gap-2">
                          <span className="text-yellow-500 text-lg">👑</span>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              Explore beyond 30 days
                            </p>
                            <p className="text-xs text-gray-500 mb-2">
                              Upgrade your plan for full date access and
                              insights.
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
                </div>
              )}
            </div>
          </div>
          {successItems?.length > 0 ? (
            successItems.map((item, index) => (
              <Chart
                key={index}
                type="bar"
                height={300}
                options={{
                  chart: { type: "bar", toolbar: { show: false } },
                  plotOptions: {
                    bar: {
                      horizontal: false,
                      columnWidth: "70%",
                      endingShape: "rounded",
                      borderRadius: 10,
                      borderRadiusApplication: "end",
                    },
                  },
                  dataLabels: { enabled: false },
                  xaxis: { categories: ["13/10"] },
                  colors: ["#1D4ED8", "#9CA3AF"],
                  legend: { position: "top" },
                }}
                series={[
                  { name: "Success", data: [chartDataString] },
                  { name: "Failure", data: [chartFailureString] },
                ]}
              />
            ))
          ) : (
            <div>
              <div className="bg-red-50 max-w-lg mx-auto rounded-lg p-8 mb-5">
                <div className="flex gap-10">
                  <div>
                    <img
                      src="https://dev-formapi.zunoy.com/images/Form.svg"
                      className="w-12"
                    />
                  </div>
                  <div>
                    <p className="text-gray-700">
                      Data is unavailable for the chosen time frame.
                    </p>
                    <p className="font-semibold text-2xl">No records found!</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Form Info */}
      <div className="lg:w-1/3 w-full">
        <div className="bg-white rounded-xl border border-gray-300 mt-6 h-[100]">
          <h2 className="text-gray-700 py-5 border-b px-4 border-gray-300 font-extrabold text-lg mb-3">
            Form Info
          </h2>
          <div className="text-gray-600 space-y-2">
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold text-sm">Form ID </span>
              <div className="text-sm">{form.id}</div>
            </p>
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold text-sm">Name </span>
              <div className="text-sm">{form.name}</div>
            </p>
            <p className="flex flex-col py-3 px-4 border-gray-300 border-b">
              <span className="font-semibold text-sm ">URL</span>
              <div className="flex justify-between">
                <a
                  href={form.key}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline break-all text-sm"
                >
                  {form.key}
                </a>
                <Copy
                  size={16}
                  className="cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={() => {
                    navigator.clipboard.writeText(form.key);
                    toast.success("Copied successful!");
                  }}
                />
              </div>
            </p>
            <p className="py-3 px-4 border-gray-300 ">
              <span className="font-bold text-sm">Tags </span>
              <div className="text-sm ">
                {form.tags && form.tags.length > 0 ? (
                  <div className="flex gap-2 ">
                    <div className="text-blue-600 border rounded-full px-3 py-1 text-sm">
                      {form.tags[0]}
                    </div>
                    <div className="group">
                      {form.tags.length > 1 && (
                        <div className="text-blue-600 border rounded-full px-3 py-1 group text-sm">
                          +{form.tags.length - 1}
                        </div>
                      )}
                      {form.tags.length > 1 && (
                        <div className="absolute  text-white mt-1 hidden group-hover:block bg-gray-800 shadow-md rounded-md p-2 z-10">
                          {form.tags.slice(1).map((item, index) => (
                            <div key={index} className="text-sm text-white">
                              {item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="border rounded-full px-3 py-1 text-sm text-gray-500">
                    None
                  </div>
                )}
              </div>
            </p>
          </div>
        </div>
        {/* Creator Info */}
        <div className="bg-white rounded-xl border border-gray-300 h-63 mt-5">
          <h2 className="text-gray-700 font-extrabold text-lg mb-3 border-b px-6 py-5 border-gray-300">
            Creator Info
          </h2>
          <div className="flex items-center gap-3 px-6">
            <img
              src={form.admin.profilePic}
              alt="profile"
              className="w-15 h-15 rounded-full"
            />
            <div>
              <p className="font-semibold text-sm text-gray-700">
                {form.admin.firstName}
              </p>
              <p className="text-sm text-gray-500">{form.admin.email} </p>
              <span className="inline-block mt-1 text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
                Owner
              </span>
            </div>
          </div>
          <div className="border-t mt-5 py-3 border-gray-300 px-6">
            <div className="text-sm">Created At</div>
            <p className="text-gray-500 mt-1 text-sm">
              {new Date(form.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              })}
            </p>{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
