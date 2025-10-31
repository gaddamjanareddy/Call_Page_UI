import React from "react";

const ScheduleMeetingTab = () => {
    return(
        <form className="space-y-4 w-full flex flex-col items-center">
    <h1 className="text-5xl font-bold mb-4">TITLE</h1>
    <h2 className="text-2xl font-semibold mb-4 text-center">Schedule demo with our team</h2>
    <p className="text-center text-sm text-gray-300 mb-4 w-[90%]">
      A member of our sales team will guide you through the platform and answer all your questions.
    </p>

    <div className="flex gap-2 w-[80%]">
      <input type="text" placeholder="First Name *" className="flex-1 p-2 rounded-md text-gray-700 bg-white border border-gray-300" />
      <input type="text" placeholder="Last Name *" className="flex-1 p-2 rounded-md text-gray-700 bg-white border border-gray-300" />
    </div>

    

    <div className="flex gap-2 w-[80%]">
      <input type="email" placeholder="Company Email *" className="flex-1 p-2 rounded-md text-gray-700 bg-white border border-gray-300" />
      <input type="tel" placeholder="+1 234 567 890" className="flex-1 p-2 rounded-md text-gray-700 bg-white border border-gray-300" />
    </div>

    
<div className="flex gap-2 w-[80%]">
  <input type="text" placeholder="Your website *" className="w-[80%] p-2 rounded-md text-gray-700 bg-white border border-gray-300" />
    <select className="w-[80%] p-2 rounded-md text-gray-700 bg-white border border-gray-300">
      <option value="">Choose your company size</option>
      <option value="1-10">1-10</option>
      <option value="11-50">11-50</option>
      <option value="51-200">51-200</option>
      <option value="200+">200+</option>
    </select>
    </div>

    <p className="text-gray-300 text-xs text-center w-[80%]">
      You will be able to select date and time in the next step.
    </p>

    <button type="submit" className="w-[80%] bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-semibold">
      Schedule your demo
    </button>

    
  </form>
    )
}

export default ScheduleMeetingTab;