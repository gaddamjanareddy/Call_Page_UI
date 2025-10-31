import React from "react";
import { IoCall } from "react-icons/io5";

const CallWidgetButton = ({ showPopup, onClick }) => {
  return (
    <div className="fixed bottom-7 right-35 z-40">
      <div
        className="relative flex items-center justify-center cursor-pointer"
        onClick={onClick}
      >
        {!showPopup && (
          <span className="absolute inline-flex h-16 w-16 animate-ping rounded-full bg-indigo-500 opacity-75"></span>
        )}
        <div className="relative flex items-center justify-center bg-indigo-600 text-white rounded-full w-16 h-16 shadow-lg">
          <span className="text-2xl text-white">
            <IoCall />
          </span> 
        </div>
      </div>
    </div>
  );
};

export default CallWidgetButton;
