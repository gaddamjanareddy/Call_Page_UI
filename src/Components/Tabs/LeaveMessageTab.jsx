import React from "react";

const LeaveMessageTab = () => {
    return(
        <div className="flex flex-col items-center gap-3">
    <textarea
      placeholder="Leave your message..."
      className="w-md p-2 rounded-md text-gray-600 bg-white h-24"
    />
    <button className="bg-indigo-600 hover:bg-indigo-700 py-2 px-4 rounded-md font-semibold">
      Send Message
    </button>
  </div>
    )
}

export default LeaveMessageTab;