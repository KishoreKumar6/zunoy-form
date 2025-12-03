import React from "react";

const Notify = () => {
  return (
    <div className="mx-auto max-w-7xl border rounded-md  border-gray-300">
      <div className="py-5">
        <h1 className="text-center text-xl font-semibold mt-5">
          Connect Integrations
        </h1>
        <p className="text-center max-w-3xl font-semibold mx-auto text-gray-500 text-sm mt-4">
          Integrations allow you to seamlessly connect with popular applications
          like Discord, Telegram, Slack, and Teams. Get instant notifications
          for every new activity or update, ensuring you stay informed and
          responsive across your preferred communication channels.
        </p>
        <div className="text-center mt-5">
          <button className="border rounded-md px-4 py-2 bg-[#0a66c2] hover:bg-blue-900 cursor-pointer text-white font-bold">
            Add Integration
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notify;
