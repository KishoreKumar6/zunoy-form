import React, { useEffect, useState } from "react";
import {
  Wrench,
  RefreshCcwDot,
  AlarmClock,
  CircleCheck,
  CirclePause,
  FileChartColumn,
  CirclePlay,
} from "lucide-react";
import axios from "axios";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useParams } from "react-router-dom";
import Submission from "./Submission";
import Submitted from "./Submitted";
import Notify from "./Notify";
import SettingsPage from "./SettingsPage";
import Sheild from "./Sheild";
import CriticalSettings from "./CriticalSettings";


function FormOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("OverView");
  const [activeTab1, setActiveTab1] = useState("HTML");
  const { id } = useParams();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingStatus, setPendingStatus] = useState(null);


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

        setData(res.data || []);
      } catch (err) {
        console.error("Error fetching form data:", err);
        setError(err.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="text-gray-500">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-600">
        <p>Error: {error}</p>
      </div>
    );
  }

  const handleActive = async (currentStatus) => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";

    try {
      const newStatus = !currentStatus;

      const response = await axios.get(
        `https://dev-api.zunoy.com/api/v1/zf/project/322/form/update/active?toggle=${newStatus}&id=${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data) {
        setData((prev) => ({ ...prev, active: newStatus }));
      }
    } catch (err) {
      console.error("Error updating active status:", err);
    }
  };

  const { name, active, key, submissionCount } = data;
  console.log(active);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <button
        className="hover:underline hover:cursor-pointer mr-4"
        onClick={() => window.history.back()}
      >
        &larr; Back
      </button>

      <div className="flex justify-between">
        <div className="flex items-center mb-3 md:mb-6">
          <h1 className="text-3xl font-semibold">{name || "Untitled Form"}</h1>
          {active ? (
            <span className="ml-4 flex gap-2 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-2xl">
              <CircleCheck size={16} className="translate-y-0.5" />
              Active
            </span>
          ) : (
            <span className="ml-4 px-3  flex gap-2 py-1 bg-red-200 text-red-600 text-sm rounded-2xl">
              <CirclePlay size={16} className="translate-y-0.5" />
              Inactive
            </span>
          )}
        </div>

        <div onClick={() => {
          setPendingStatus(!active);
          setShowConfirmModal(true);
        }}
          className="lg:mt-2">
          {" "}
          {active ? (
            <span className="ml-4 flex gap-2 px-2 py-1 cursor-pointer border hover:bg-green-50 border-green-700 text-green-800 text-sm rounded-md">
              <CirclePause size={16} className="translate-y-0.5" />
              Active
            </span>
          ) : (
            <span className="ml-4 px-2 py-1 flex gap-2 border cursor-pointer hover:bg-red-50 border-red-600 text-red-600 text-sm rounded-lg">
              <CirclePlay size={16} className="translate-y-0.5" />
              Inactive
            </span>
          )}
        </div>

        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-30 flex items-center  justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
              <h2 className="text-lg font-semibold mb-4">Confirmation</h2>
              <p className="mb-2 font-bold text-gray-600">
                Would you like to {pendingStatus ? "activate" : "deactivate"} this form?
              </p>
              <p className="mb-6">{name}</p>
              <div className="flex justify-end gap-4">
                <button
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 cursor-pointer"
                  onClick={() => setShowConfirmModal(false)}
                >
                  Cancel
                </button>
                <button
                  className={`px-4 py-2 rounded-lg ${pendingStatus ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer" : "bg-red-600 hover:bg-red-700 font-semibold text-white cursor-pointer"
                    }`}
                  onClick={() => {
                    handleActive(active);
                    setShowConfirmModal(false);
                  }}
                >
                  {pendingStatus ? "Activate" : "Deactivate"}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Tabs */}
      <div
        className="overflow-x-auto relative py-2 border-gray-200 rounded-md"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex border-b border-gray-200 mb-4">
          {[
            "OverView",
            "Submission",
            "Notify",
            "Settings",
            "Shield",
            "Critical Settings",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative cursor-pointer shrink-0 px-5 py-2 text-sm font-medium transition-colors duration-200 ease-in-out ${activeTab === tab
                ? "text-blue-600 after:absolute after:bottom-0 hover:cursor-pointer after:left-0 after:h-[2px] after:w-full after:bg-blue-600"
                : "text-gray-500 hover:text-gray-700 hover:cursor-pointer"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* OverView Tab Content */}
      {activeTab === "OverView" &&
        (submissionCount === 0 ? (
          <div>
            <div className="lg:flex">
              {/* Left section */}
              <div className="bg-white p-6 rounded-l-md border lg:w-[55%] border-gray-200">
                <div className="flex bg-yellow-200 rounded-2xl w-fit px-2 py-1 items-center mb-4">
                  <span className="text-sm font-medium text-yellow-600 mr-2">
                    ⏳
                  </span>
                  <h2 className="text-sm font-semibold text-yellow-700">
                    Awaiting First Submission
                  </h2>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Submit Your First Form
                </h3>
                <p className="text-gray-600 mb-4">
                  Streamline submissions, manage data easily, and stay ahead
                  with powerful tools designed to simplify form handling and
                  management.
                </p>
                <div className="mb-4">
                  <input
                    type="text"
                    readOnly
                    className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded border border-gray-300"
                    value={key || ""}
                    disabled
                  />
                </div>
                <div className="text-sm text-gray-700 flex gap-3 bg-green-50 px-3 py-4 rounded">
                  <img
                    src="https://dev-formapi.zunoy.com/images/iconly-glass-tick.svg"
                    className="w-5"
                  />
                  Once your form receives its Submission, submission list will
                  be activated.
                </div>
              </div>

              {/* Right section */}
              <div className="bg-white px-7 py-6 lg:w-[45%] mt-5 lg:mt-0 border-t border-r border-b rounded-r-md border-gray-200">
                <h2 className="text-2xl font-semibold mb-4">
                  Integration Guide
                </h2>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="text-blue-500 bg-blue-200 rounded-md px-2 py-2 mr-3 text-xl">
                      <Wrench size={19} />
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        Create a Form, to start your submission
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Call this endpoint after successful executions.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="text-red-500 bg-red-200 rounded-md px-2 py-2 mr-3 text-xl">
                      <RefreshCcwDot size={19} />
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        Trigger manually or via Automation tools
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Works with Postman, Zapier, CI/CD pipelines, etc.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="text-green-500 bg-green-200 rounded-md px-2 py-2 mr-3 text-xl">
                      <AlarmClock size={19} />
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        Submissions will be visible after the First submit
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Until then, this check remains inactive.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="text-blue-500 bg-blue-100 rounded-md px-2 py-2 mr-3 text-xl">
                      <FileChartColumn size={19} />
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        View Dashboards, Logs, Alerts
                      </h4>
                      <p className="text-gray-600 text-sm">
                        After activation, access detailed FormAPI dashboards.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* {code examples} */}
            <div className="bg-white mt-10 rounded-l-md border w-full border-gray-200">
              <h1 className="text-xl font-bold px-6 py-6 border-b border-gray-200">
                Code Examples
              </h1>
              {/* Tabs 2 */}
              <div
                className="borde relative overflow-x-auto py-2 px-5 border-gray-200 rounded-md"
                style={{ scrollbarWidth: "none" }}
              >
                <div className="flex border-b border-gray-200 mb-4">
                  {[
                    "HTML",
                    "AJAX",
                    "React",
                    "WordPress",
                    "Webflow",
                    "Next.js",
                    "Angular",
                    "Vue.js",
                    "PHP",
                  ].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab1(tab)}
                      className={`relative cursor-pointer px-5 py-2 text-sm font-medium transition-colors duration-200 ease-in-out ${activeTab1 === tab
                        ? "text-blue-600 after:absolute after:bottom-0 hover:cursor-pointer after:left-0 after:h-[2px] after:w-full after:bg-blue-600"
                        : "text-gray-500 hover:text-gray-700 hover:cursor-pointer"
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>{" "}
              {activeTab1 === "HTML" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "HTML" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="html"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`<!-- modify this form HTML and place wherever you want your form -->
<form action="https://dev-api.zunoy.com/subx%E2%7Cqb" method="POST">
  <label>
    Your email:
    <input type="email" name="email" />
  </label>
  <br>
  <label>
    Your message:
    <textarea name="message"></textarea>
  </label>
  <br>
  <button type="submit">Send</button>
</form>`}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "AJAX" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "AJAX" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="javascript"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`// modify this form HTML and place wherever you want your form
const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(form);
  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: { 'Accept': 'application/json' }
  })
  .then(response => response.json())
  .then(data => console.log(data));
});`}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "React" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "React" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="HTML"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`import React, { useState } from 'react';

  const ContactForm = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      // send data to API
    };

    return (
      <form onSubmit={handleSubmit}>
        <label>
          Your email:
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </label>
        <label>
          Your message:
          <textarea 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
          />
        </label>
        <button type="submit">Send</button>
      </form>
    );
  };
  export default ContactForm;
  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "WordPress" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "WordPress" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="javascript"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`  <!-- Place this shortcode in a page or post -->
  [contact-form-7 id="123" title="Contact form"]

  <!-- Or use a custom form -->
  <form action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
    <input type="hidden" name="action" value="custom_form_submit">
    <label>
      Your email:
      <input type="email" name="email" />
    </label>
    <label>
      Your message:
      <textarea name="message"></textarea>
    </label>
    <button type="submit">Send</button>
  </form>
  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "Webflow" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "Webflow" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="javascript"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`   <!-- Modify this form HTML and place it in Webflow -->
  <form action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
    <label>
      Your email:
      <input type="email" name="email" />
    </label>
    <label>
      Your message:
      <textarea name="message"></textarea>
    </label>
    <button type="submit">Send</button>
  </form>

  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "Next.js" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "Next.js" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="text"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {` 
  import { useState } from "react";

  const ContactForm = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      const response = await fetch(https://dev-api.zunoy.com/sub/xEA7iCQb, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });
      const data = await response.json();
      console.log(data);
    };

    return (
      <form onSubmit={handleSubmit} action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
        <label>
          Your email:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Your message:
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <button type="submit">Send</button>
      </form>
    );
  };

  export default ContactForm;

  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "Angular" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "Angular" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="javascript"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`  
  <form (ngSubmit)="onSubmit()" #contactForm="ngForm" action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
    <label>
      Your Email:
      <input type="email" [(ngModel)]="email" name="email" required />
    </label>
    <label>
      Your Message:
      <textarea [(ngModel)]="message" name="message" required></textarea>
    </label>
    <button type="submit">Send</button>
  </form>
  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "Vue.js" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "Vue.js" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="javascript"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`  
  <template>
    <form @submit.prevent="submitForm" :action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
      <label>Your Email:
        <input v-model="email" type="email" required />
      </label>
      <label>Your Message:
        <textarea v-model="message" required></textarea>
      </label>
      <button type="submit">Send</button>
    </form>
  </template>

  <script>
  export default {
    data() {
      return {
        email: '',
        message: '',
        formData: { key: https://dev-api.zunoy.com/sub/xEA7iCQb }, // Example default value
      };
    },
    methods: {
      submitForm() {
        fetch(this.formData?.key, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, message: this.message }),
        }).then(response => response.json())
          .then(data => console.log(data));
      }
    }
  };
  </script>

  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
              {activeTab1 === "PHP" && (
                <div className=" rounded-md overflow-auto">
                  <pre className="bg-white px-4 rounded-md text-sm text-gray-800 whitespace-pre-wrap">
                    {activeTab1 === "PHP" && (
                      <div className="bg-gray-50 rounded-md overflow-auto">
                        <SyntaxHighlighter
                          language="text"
                          style={oneDark}
                          customStyle={{
                            padding: "1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            backgroundColor: "#1e1e1e",
                          }}
                        >
                          {`  
  <form action=https://dev-api.zunoy.com/sub/xEA7iCQb method="POST">
    <label>
      Your email:
      <input type="email" name="email" />
    </label>
    <label>
      Your message:
      <textarea name="message"></textarea>
    </label>
    <button type="submit">Send</button>
  </form>

  `}
                        </SyntaxHighlighter>
                      </div>
                    )}
                  </pre>
                </div>
              )}
            </div>

            {/* {Creator info} */}

            <div className="bg-white mt-10 rounded-l-md border w-full border-gray-200">
              <h1 className="text-xl font-bold px-6 py-6 border-b border-gray-200">
                Creator Info
              </h1>
              <div className="px-4 py-4 flex gap-5 border-b border-gray-200">
                <div>
                  <img
                    src={data?.admin.profilePic}
                    className="w-15 rounded-full"
                  />
                </div>
                <div className="mt-2 font-semibold">
                  <div className="flex gap-2">
                    <div>{data.admin.firstName}</div>
                    <div>{data.admin.lastName}</div>
                  </div>
                  <div>{data.admin.email}</div>
                </div>
              </div>
              <div className="px-6 text-sm py-4">
                <p>CreatedAt</p>
                <p>
                  {new Date(data.createdAt).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="">
            <Submitted />
          </div>
        ))}

      {activeTab === "Submission" && (
        <div>
          <Submission />
        </div>
      )}

      {activeTab === "Notify" && (
        <div>
          <Notify />
        </div>
      )}

      {activeTab === "Settings" && (
        <div>
          <SettingsPage data={data} setData={setData} />
        </div>
      )}

      {activeTab === "Shield" && (
        <div>
          <Sheild />
        </div>
      )}

      {activeTab === "Critical Settings" && (
        <div>
          <CriticalSettings />
        </div>
      )}
    </div>
  );
}

export default FormOverview;
