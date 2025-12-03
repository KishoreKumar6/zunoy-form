import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Copy,
  EllipsisVertical,
  BookOpenText,
  CirclePause,
  Trash,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const Submission = () => {
  const [activeTab, setActiveTab] = useState("Inbox");
  const [searchTerm, setSearchTerm] = useState("");
  const [lists, setLists] = useState([]);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [activeActionId, setActiveActionId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchList = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form/submissions?page=1&size=10&id=${id}&searchKey=&category=inbox&filter=0&timezone=Asia/Kolkata`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setLists(res.data?.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchList();
  }, []);

  const handleAction = (id) => {
    setActiveActionId((prevId) => (prevId === id ? null : id));
  };

  const filteredList = lists.filter((item) => {
    const message = item?.data?.message?.toLowerCase() || "";

    const search = searchTerm.toLowerCase();

    return message.includes(search);
  });

  // const filter1 = lists.filter((item) =>
  //   item.data.message.toLowerCase().includes(searchTerm.toLocaleLowerCase())
  // );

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

  return (
    <div>
      <div className="border relative py-2 border-gray-200 rounded-md">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-4">
          {["Inbox", "Spam"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative cursor-pointer px-5 py-2 text-sm font-medium transition-colors duration-200 ease-in-out ${
                activeTab === tab
                  ? "text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{tab}</span>
                {tab === "Inbox" && (
                  <span className=" text-white bg-green-500 px-4 rounded-xl py-1">
                    {lists.length}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="sm:flex space-y-3 lg:space-y-0 gap-4 items-center mb-4 px-6">
          <input
            type="text"
            placeholder="Search by message or email"
            className="border border-gray-300 rounded-lg px-4 py-2 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select className="border text-center font-bold cursor-pointer bg-[#0a66c2] text-white border-gray-300 rounded-lg px-4 sm:w-fit w-full py-3">
            <option>Options</option>
            <option>Submission Only</option>
            <option>No Submission yet</option>
          </select>
          <select className="border cursor-pointer border-[#0a66c2] rounded-lg px-4 py-3 sm:w-fit w-full text-[#0a66c2]">
            <option>All Time</option>
          </select>
        </div>

        {/* Table */}
        {filteredList.length > 0 ? (
          <div className="bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse cursor-pointer">
              <thead className="bg-gray-100 text-gray-700 cursor-pointer">
                <tr className="cursor-pointer">
                  <th className="py-3 px-4 text-sm">ID</th>
                  <th className="py-3 px-4 text-sm">Message</th>
                  <th className="py-3 px-4 text-sm">ProjectId</th>
                  <th className="py-3 px-4 text-sm">Submitted At</th>
                  <th className="py-3 px-4 text-sm">Submitted By</th>
                  <th className="py-3 px-4 text-sm">Submitted At</th>
                  <th className="py-3 px-4 text-sm">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.map((item, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-200 hover:bg-gray-50 transition-all text-gray-700"
                    onClick={() => navigate(`/submission/view/${item.id}`)}
                  >
                    <td className="py-6 px-4 text-sm">{item?.data?.formId}</td>
                    {/* <td className="py-3 px-4 text-sm truncate max-w-40">
                      {item?.data?.message}
                    </td> */}
                    <td
                      className="py-5 px-4 text-sm max-w-40 line-clamp-1 overflow-hidden text-ellipsis"
                      style={{ scrollbarWidth: "none" }}
                    >
                      {item?.data?.message}
                    </td>

                    <td className="py-3 text-sm px-4 w-40">
                      {item?.data?.projectId}
                    </td>
                    <td className="py-3 px-4 text-sm capitalize">
                      <span className=" py-1 ">
                        {item?.data?.submittedAt || "N/A"}
                      </span>
                    </td>

                    <td className="py-3 px-4 max-w-40 ">
                      <pre className="text-sm text-gray-700 truncate">
                        {JSON.stringify(item?.data?.submittedBy, null)}
                      </pre>
                    </td>

                    <td className="py-3 px-4 shrink-0 min-w-40 max-w-50">
                      <p className="text-sm">
                        {" "}
                        {new Date(item.data.submittedAt).toLocaleString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "numeric",
                          }
                        )}
                      </p>

                      <p className="text-xs">
                        {getHoursAgo(item.data.submittedAt)}
                      </p>
                    </td>

                    <td className="py-3 px-4 ">
                      <div className="hover:bg-gray-300 w-fit py-1 cursor-pointer mx-auto rounded-full px-1">
                        <EllipsisVertical
                          size={18}
                          className="text-gray-500 cursor-pointer"
                          onClick={() => handleAction(item?.data?.formId)}
                        />
                      </div>
                      {activeActionId === item?.data?.formId && (
                        <div className="absolute z-50 right-2 mt-1 border text-left px-2 py-2 rounded bg-white border-gray-200 w-40">
                          <div
                            className="hover:bg-gray-100 flex gap-2 items-center py-1 px-1 cursor-pointer"
                            onClick={() =>
                              navigate(`/view/${item?.data?.formId}`)
                            }
                          >
                            <BookOpenText size={18} /> View
                          </div>
                          <div className="hover:bg-gray-100 py-1 flex gap-2 items-center  px-1 cursor-pointer mt-2">
                            <CirclePause size={18} /> Spam
                          </div>

                          <div className="hover:bg-gray-100 mt-2 flex gap-2 items-center py-1 px-1 cursor-pointer">
                            <Trash size={18} /> Delete
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination Info */}
            <div className="flex justify-end gap-3 items-center p-4 text-sm text-gray-500 border-t border-gray-300">
              <span>Rows per page: 10</span>
              <span>
                1 - {filteredList.length} of {filteredList.length}
              </span>
              <div>
                <ChevronLeft size={18} />
              </div>
              <div>
                <ChevronRight size={18} />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col text-center items-center py-10 justify-center">
            <img
              src="https://dev-formapi.zunoy.com/images/no-data.svg"
              className="w-52 mb-4"
              alt="No Data"
            />
            <p className="text-gray-500">No {activeTab} Forms Found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Submission;
