import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";


const FormSettings = ({ data, setData }) => {
  const [formName, setFormName] = useState("");
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (res.data) {
          setFormName(res.data.name || "");
          setTags(res.data.tags || []);
        }
      } catch (err) {
        console.error("Error fetching form data:", err);
      }
    };
    fetchData();
  }, []);

  // console.log("data11", data.name);
  // useEffect(() => {
  //   if (data) {
  //     setFormName(data.name || "");
  //     setInputTag(data.tags || []);
  //   }
  // }, [data]);

  const updateFormData = async (updatedData) => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";
    try {
      setLoading(true);
      await axios.put(
        `https://dev-api.zunoy.com/api/v1/zf/project/322/form/update/settings`,
        updatedData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Saved successfully!");
    } catch (err) {
      console.error("Error updating data:", err);
      toast.error("Something went wrong!");

    } finally {
      setLoading(false);
    }
  };

  // const handleFormNameChange = (e) => {
  //   const value = e.target.value;

  //   const updatedTags = [...tags, inputTag.trim()];
  //   setFormName(value);

  //   updateFormData({
  //     name: formName,
  //     tags: updatedTags,
  //     alert: true,
  //     alertInfo: {
  //       bulkAlert: true,
  //       email: false,
  //       members: [],
  //       notification: true,
  //     },
  //     id: Number(id),
  //     reCaptcha: false,
  //     reCaptchaSecret: "",
  //     redirectUrl: "",
  //   });
  // };

  // const handleAddTag = (e) => {
  //   if (e.key === "Enter" && inputTag.trim() !== "") {
  //     e.preventDefault();
  //     if (!tags.includes(inputTag.trim())) {
  //       const updatedTags = [...tags, inputTag.trim()];
  //       setTags(updatedTags);
  //       setInputTag("");
  //       updateFormData({
  //         name: formName,
  //         tags: updatedTags,
  //         alert: true,
  //         alertInfo: {
  //           bulkAlert: true,
  //           email: false,
  //           members: [],
  //           notification: true,
  //         },
  //         id: Number(id),
  //         reCaptcha: false,
  //         reCaptchaSecret: "",
  //         redirectUrl: "",
  //       });
  //       setData({ ...data, name: formName });
  //     }
  //   }
  // };

  // const handleRemoveTag = (tagToRemove) => {
  //   const updatedTags = tags.filter((tag) => tag !== tagToRemove);
  //   setTags(updatedTags);
  //   updateFormData({
  //     name: formName,
  //     tags: updatedTags,
  //     alert: true,
  //     alertInfo: {
  //       bulkAlert: true,
  //       email: false,
  //       members: [],
  //       notification: true,
  //     },
  //     id: Number(id),
  //     reCaptcha: false,
  //     reCaptchaSecret: "",
  //     redirectUrl: "",
  //   });
  // };

  // Save button handler
    const handleSave = () => {
    const updatedData1 = {
      ...data,
      name: formName,
    };

    console.log("upp", updatedData1)

    const updatedTags = tags.filter((tag) => tag.trim() !== "");
    const updatedData = {
      name: formName,
      tags: updatedTags,
      alert: true,
      alertInfo: {
        bulkAlert: true,
        email: false,
        members: [],
        notification: true,
      },
      id: Number(id),
      reCaptcha: false,
      reCaptchaSecret: "",
      redirectUrl: "",
    };

    updateFormData(updatedData);
    setData(updatedData1);
  };

  const handleCancel = () => {
    setFormName(data.name || "");
    setTags(data.tags || []);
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
                  className="border border-gray-300 rounded-md w-full lg:w-[100%] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 relative"
                />
                <p className="absolute left-4 text-xs top-0.5 text-gray-500 group-focus-within:text-blue-600">Form Name</p></div>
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

            <div className={`flex items-center gap-3 w-full lg:w-[57%] border border-gray-300 px-2 py-3 rounded-md focus-within:ring-1 focus-within:ring-blue-500 relative focus-within:border-blue-500 justify-between ${tags.length === 3 ? "bg-gray-50 cursor-not-allowed" : ""}`}>
              <div className="flex flex-wrap gap-2">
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
                  className={`rounded-md px-3 py-1 text-sm focus:outline-0 ${tags.length === 3 ? "bg-gray-50 text-gray-400 cursor-not-allowed" : ""}`}
                />

              </div>
              <span className="text-gray-500 text-sm">{inputTag.length}/16</span>
            </div>
          </div>
        </section>

        {/* REDIRECT */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <div className="lg:flex justify-between items-center">
            <div>
              <div className="flex gap-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Redirect
                </h2>
                <h2 className="font-semibold flex gap-3 bg-blue-100 w-fit px-3 py-1 rounded-2xl text-sm text-[#0a66c2]">
                  {" "}
                  <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="text-[#ffd700]" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M6 20q-.425 0-.712-.288T5 19t.288-.712T6 18h12q.425 0 .713.288T19 19t-.288.713T18 20zm.7-3.5q-.725 0-1.287-.475t-.688-1.2l-1-6.35q-.05 0-.112.013T3.5 8.5q-.625 0-1.062-.437T2 7t.438-1.062T3.5 5.5t1.063.438T5 7q0 .175-.038.325t-.087.275L8 9l3.125-4.275q-.275-.2-.45-.525t-.175-.7q0-.625.438-1.063T12 2t1.063.438T13.5 3.5q0 .375-.175.7t-.45.525L16 9l3.125-1.4q-.05-.125-.088-.275T19 7q0-.625.438-1.063T20.5 5.5t1.063.438T22 7t-.437 1.063T20.5 8.5q-.05 0-.112-.012t-.113-.013l-1 6.35q-.125.725-.687 1.2T17.3 16.5z"></path></svg>
                  Premium Feature
                </h2>
              </div>{" "}
              <p className="text-gray-600 mt-3 lg:mb-0 mb-5">
                Redirect users to this URL after form submission.
              </p>
            </div>
            <a
              href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4&source=https://dev-formapi.zunoy.com/forms/347?tab=settings"
              className="bg-[#0a66c2]  text-white rounded-md px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-900"
            >
              Upgrade
            </a>
          </div>
        </section>

        {/* CAPTCHA */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <div className="lg:flex justify-between items-center">
            <div>
              <div className="flex gap-4">
                <h2 className="text-lg font-semibold text-gray-900">CAPTCHA</h2>
                <h2 className="font-semibold flex gap-3 bg-blue-100 w-fit px-3 py-1 rounded-2xl text-sm text-[#0a66c2]">
                  {" "}
                  <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="text-[#ffd700]" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M6 20q-.425 0-.712-.288T5 19t.288-.712T6 18h12q.425 0 .713.288T19 19t-.288.713T18 20zm.7-3.5q-.725 0-1.287-.475t-.688-1.2l-1-6.35q-.05 0-.112.013T3.5 8.5q-.625 0-1.062-.437T2 7t.438-1.062T3.5 5.5t1.063.438T5 7q0 .175-.038.325t-.087.275L8 9l3.125-4.275q-.275-.2-.45-.525t-.175-.7q0-.625.438-1.063T12 2t1.063.438T13.5 3.5q0 .375-.175.7t-.45.525L16 9l3.125-1.4q-.05-.125-.088-.275T19 7q0-.625.438-1.063T20.5 5.5t1.063.438T22 7t-.437 1.063T20.5 8.5q-.05 0-.112-.012t-.113-.013l-1 6.35q-.125.725-.687 1.2T17.3 16.5z"></path></svg>                  Premium Feature
                </h2>
              </div>

              <p className="text-gray-600 mt-3 mb-5 lg:mb-0">
                CAPTCHA helps prevent spam by verifying human users.
              </p>
            </div>
            <a
              href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4&source=https://dev-formapi.zunoy.com/forms/347?tab=settings"
              className="bg-[#0a66c2] text-white rounded-md px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-900"
            >
              Upgrade
            </a>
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
                  Notify all teammates by default / turn off to select specific
                  members.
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

      </div >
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
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </div >
  );
};

export default FormSettings;


