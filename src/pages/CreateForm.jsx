import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const CreateForm = () => {
  const [formName, setFormName] = useState("");
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  console.log(inputTag);

  const updateFormData = async (updatedData) => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";
    try {
      setLoading(true);
      await axios.post(
        `https://dev-api.zunoy.com/api/v1/zf/project/322/form/create`,
        updatedData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Form has been Created!");
    } catch (err) {
      console.error("Error updating data:", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    const updatedTags = tags.filter((tag) => tag.trim() !== "");
    const updatedData = {
      name: formName,
      tags: updatedTags,
      alert: true,
      project: 322,
      alertInfo: {
        bulkAlert: true,
        email: false,
        members: [],
        notification: true,
      },
    };

    updateFormData(updatedData);
    navigate("/");
  };

  const handleCancel = () => {
    setFormName("");
    setTags([]);
    setInputTag("");
  };

  const handleFormNameChange = (e) => {
    setFormName(e.target.value);
  };

  const handleAddTag = (e) => {
    if (e.key === "Enter" && inputTag.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(inputTag.trim())) {
        setTags([...tags, inputTag.trim()]);
        setInputTag("");
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="mx-auto max-w-7xl p-6">
      <button
        className="hover:underline hover:cursor-pointer mr-4"
        onClick={() => window.history.back()}
      >
        &larr; Back
      </button>
      <p className="text-2xl font-bold py-5">Create a new Form</p>
      <div className="w-full flex flex-col justify-center">
        <div className="bg-white w-full rounded-lg border border-gray-300 p-6">
          {/* FORM NAME */}
          <section className="border-b border-gray-300 pb-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Form Name
            </h2>
            <div className="lg:flex justify-between ">
              <p className=" text-gray-600 mb-3 w-full lg:w-1/2">
                Name your form for easy identification. Choose a name that
                reflects its purpose.
              </p>
              <div className="flex items-center w-full justify-end group">
                <div className="relative w-full lg:w-[80%]">
                  <input
                    type="text"
                    value={formName}
                    onChange={handleFormNameChange}
                    maxLength={64}
                    placeholder="Enter form name"
                    className="border border-gray-300 text-sm rounded-md w-full lg:w-[100%] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 relative"
                  />
                </div>
                <span className="text-gray-500 ml-2 text-sm">
                  {formName.length}/64
                </span>
              </div>
            </div>
          </section>

          {/* CUSTOM TAGS */}
          <section className="border-b border-gray-300 pb-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Custom Tags
            </h2>
            <div className="lg:flex justify-between">
              <p className="text-gray-600 mb-3">
                Tags help categorize and identify forms for easier organization.
              </p>

              <div
                className={`flex items-center gap-3 w-full lg:w-[57%] border border-gray-300 px-2 py-3 rounded-md focus-within:ring-1 focus-within:ring-blue-500 relative focus-within:border-blue-500 justify-between ${
                  tags.length === 3 ? "bg-gray-50 cursor-not-allowed" : ""
                }`}
              >
                <div className="flex w-full flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <p
                      key={index}
                      className="flex items-center border border-[#0a66c2] rounded-full px-3 py-1 text-sm text-[#0a66c2]"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-2 cursor-pointer border rounded-full  text-xs px-1 text-white bg-[#0a66c2]"
                      >
                        ✕
                      </button>
                    </p>
                  ))}
                  <input
                    type="text"
                    placeholder="Enter your tag and Enter"
                    value={inputTag}
                    onChange={(e) => setInputTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    disabled={tags.length === 3}
                    maxLength={16}
                    className={`rounded-md px-3  w-full py-1 text-sm focus:outline-0 ${
                      tags.length === 3 ? "bg-gray-50 cursor-not-allowed" : ""
                    }`}
                  />
                </div>
                <span className="text-gray-500 text-sm">
                  {inputTag.length}/16
                </span>
              </div>
            </div>
          </section>

          {/* ALERTS */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Alerts</h2>
            <div className="lg:flex justify-between ">
              <p className="text-gray-600 mb-3">
                Enable alerts to receive notifications for new form submissions.
              </p>

              <div className="flex items-center w-[59%]  justify-between rounded-lg">
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    Turn On / Off the Alerts
                  </p>
                  <div className="flex items-center mt-2">
                    <label className="ml-4 border px-3 py-1 rounded-md border-gray-300 text-gray-600 text-sm lg:flex hidden items-center">
                      <input
                        type="checkbox"
                        className="mr-2 cursor-pointer"
                        defaultChecked={false}
                      />
                      In Application Notification
                    </label>
                    <label className="ml-4 hidden  border px-3 py-1 rounded-md border-gray-300 text-gray-600 text-sm lg:flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2 cursor-pointer"
                        defaultChecked={false}
                      />
                      Email
                    </label>
                  </div>
                  <div className="text-sm text-gray-500 py-4 lg:block hidden">
                    Notify all teammates by default / turn off to select
                    specific members.
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="hidden lg:block w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="sticky bottom-5 mt-5 py-4 border rounded-md border-gray-300 text-end z-10 bg-white/90">
          <button
            className="hover:bg-gray-100 text-black px-3 py-1 rounded-md cursor-pointer mr-4"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button
            className="bg-[#0a66c2] hover:bg-blue-900 text-white font-bold px-3 py-1 rounded-md cursor-pointer mr-4"
            onClick={handleSave}
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateForm;
