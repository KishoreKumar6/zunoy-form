import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


const CriticalSettings = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  console.log(input);

  const fetchData = async () => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";

    try {
      const res = await axios.delete(
        `	https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Deleted successful!");
      navigate("/");
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 border rounded-md  border-gray-300">
      <div className="py-5">
        <p className="text-xl font-bold">Delete Form</p>
        <p className="mt-2">
          Please delete this form only if necessary... To confirm, type{" "}
          <span className="text-red-600 font-bold">"DELETE"</span>
          <span className="text-sm">(case-sensitive)</span>
        </p>
        <input
          type="text"
          placeholder="Type DELETE to confirm"
          className="text-gray-700 border border-gray-300 md:w-100 w-full py-2 rounded-md mt-5 px-4"
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="">
          <button
            className={`text-white font-semibold px-3 py-1 mt-4 rounded-md ${input === "DELETE"
              ? "bg-red-500 cursor-pointer hover:bg-red-600"
              : "bg-red-200 cursor-not-allowed"
              }`}
            disabled={input !== "DELETE"}
            onClick={() => {
              setShowConfirmModal(true);
            }}          >
            Delete
          </button>
        </div>

        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-30 flex items-center  justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-xl w-full">
              <h2 className="text-xl font-bold mb-4 border-b py-3 px-6 border-gray-300">Confirm Deletion</h2>
              <p className="mb-2 px-6">This action cannot be undone. Once deleted, the item will be permanently removed from your account. Are you sure you want to proceed?
              </p>
              <div className="flex justify-end gap-4 px-6 py-3">
                <button
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 cursor-pointer"
                  onClick={() => setShowConfirmModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-red-600 text-white px-3 rounded-lg font-semibold cursor-pointer hover:bg-red-700"
                  onClick={() => {
                    fetchData()
                    setShowConfirmModal(false);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CriticalSettings;
