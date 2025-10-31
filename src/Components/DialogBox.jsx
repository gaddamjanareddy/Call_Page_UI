import React, { useState } from "react";
import { IoCallOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { CiVideoOn } from "react-icons/ci";
import { MdOutlineMessage } from "react-icons/md";
import CallNowTab from "./Tabs/CallNowTab";
import CallLaterTab from "./Tabs/CallLaterTab";
import ScheduleMeetingTab from "./Tabs/ScheduleMeetingTab";
import LeaveMessageTab from "./Tabs/LeaveMessageTab";

const DialogBox = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState("now");

  return (
    <div className="fixed inset-0 flex justify-center items-start overflow-y-auto bg-white bg-opacity-50 z-50 py-10">
      <div className="bg-[#1a1f3c] text-white p-8 rounded-2xl shadow-2xl w-[750px] min-h-[600px] relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-300 hover:text-white text-xl"
        >
          ✕
        </button>

        <div className="flex justify-center gap-20 text-sm mb-6 border-b border-gray-600 pb-2">
          {[
            { id: "now", icon: <IoCallOutline />, label: "Call me now" },
            { id: "later", icon: <SlCalender />, label: "Call me later" },
            { id: "meeting", icon: <CiVideoOn />, label: "Schedule a meeting" },
            { id: "message", icon: <MdOutlineMessage />, label: "Leave a message" },
          ].map((tab) => (
            <div
              key={tab.id}
              className="flex flex-col justify-center items-center cursor-pointer"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span
                className={`${
                  activeTab === tab.id
                    ? "text-indigo-400 border-b-2 border-indigo-400 pb-1"
                    : "hover:text-indigo-300"
                }`}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>

        {activeTab === "now" && <CallNowTab />}
        {activeTab === "later" && <CallLaterTab />}
        {activeTab === "meeting" && <ScheduleMeetingTab />}
        {activeTab === "message" && <LeaveMessageTab />}

        <p className="text-center text-xs text-gray-300 mt-3">
          You are already the 4th person who has booked a meeting.
        </p>

        <footer className="mt-4 flex justify-center">
          <p className="text-xs text-gray-400 text-center w-[90%]">
            The administrator of data you enter here will be us, that is: CallPage Sp. z o.o.. 
            Data will be processed for direct marketing purposes of our products and services. 
            Legal basis for data processing is a legitimate interest of Administrator.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DialogBox;
