import React from "react";

const PopupWidget = ({ onClose, onConfirm }) => {
  return (
    <div className="fixed bottom-28 right-25 bg-[#353535] text-white p-4 rounded-lg w-40 shadow-lg z-50">
      <button
        onClick={onClose}
        className="absolute top-2 right-3 text-gray-300 hover:text-white"
      >
        ✕
      </button>
      <h3 className="text-lg font-semibold">This is Title.</h3>
      <p className="text-sm mt-1 mb-4">Check how it works!</p>
      <p className="text-sm mb-4">
        Request a free callback from our AI Voice Agent!
      </p>
      <button
        onClick={onConfirm}
        className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-md font-semibold w-full"
      >
        YES
      </button>
      <div className="absolute bottom-[-2px] right-17 w-5 h-3 bg-[#353535] rotate-45 shadow-lg"></div>
    </div>
  );
};

export default PopupWidget;
