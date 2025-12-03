import React from "react";
import { MoveRight } from "lucide-react";

const Sheild = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 border rounded-md  border-gray-300">
      <div className="py-5">
        <div className="flex gap-3">
          <span>
            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="text-[#ffd700]" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M6 20q-.425 0-.712-.288T5 19t.288-.712T6 18h12q.425 0 .713.288T19 19t-.288.713T18 20zm.7-3.5q-.725 0-1.287-.475t-.688-1.2l-1-6.35q-.05 0-.112.013T3.5 8.5q-.625 0-1.062-.437T2 7t.438-1.062T3.5 5.5t1.063.438T5 7q0 .175-.038.325t-.087.275L8 9l3.125-4.275q-.275-.2-.45-.525t-.175-.7q0-.625.438-1.063T12 2t1.063.438T13.5 3.5q0 .375-.175.7t-.45.525L16 9l3.125-1.4q-.05-.125-.088-.275T19 7q0-.625.438-1.063T20.5 5.5t1.063.438T22 7t-.437 1.063T20.5 8.5q-.05 0-.112-.012t-.113-.013l-1 6.35q-.125.725-.687 1.2T17.3 16.5z"></path></svg>
          </span>
          <span className="text-[#0a66c2] font-semibold">Premium Feature</span>
        </div>

        <div className="lg:flex">
          {/* left */}
          <div className="lg:w-1/2 w-full">
            <h1 className=" text-4xl font-semibold mt-5">
              Shield Feature Unavailable{" "}
            </h1>
            <p className="max-w-3xl font-semibold mx-auto text-gray-500 text-md mt-4">
              Shield includes two types of spam protection: automated rules and
              manual configurations.
            </p>
            <p className="mt-3 font-semibold text-gray-500">
              Upgrade Now Upgrade now to unlock advanced Shield settings and
              additional protection features.
            </p>
            <div className="mt-5 md:flex gap-5">
              <a
                href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4"
                className="border flex justify-center cursor-pointer w-full rounded-md px-3 py-2 mb-3 lg:mb-0 bg-[#0a66c2] text-white font-bold hover:bg-blue-900"
              >
                <button className="cursor-pointer">Upgrade Now</button>
              </a>
              <a
                href="https://zunoy.com/formAPI/pricing"
                className="flex gap-5 justify-center w-full cursor-pointer rounded-md px-3  py-2 hover:bg-blue-100 text-[#0a66c2] font-bold"
              >
                <button className="flex gap-4 items-center cursor-pointer">
                  Learn More <MoveRight />
                </button>
              </a>
            </div>
            <p className="mt-3 text-gray-500">
              If you're part of a Shared workspace, please contact your
              workspace admin to manage upgrade options.
            </p>
          </div>

          {/* {right} */}
          <div className="lg:w-1/2 w-full mx-auto">
            <img
              src="https://dev-formapi.zunoy.com/images/sheild.png"
              className="mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sheild;
