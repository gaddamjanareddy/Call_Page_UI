import React from "react";

const CallLaterTab = () => {
    return(
        <>
  <div className="flex flex-col items-center text-center leading-tight space-y-0.5 mb-10">
  <h1 className="text-5xl font-bold mb-4">TITLE</h1>
  <p className="text-3xl font-semibold">Choose the best time for the</p>
  <p className="text-3xl font-semibold">callback:</p>
  </div>
  <form className="space-y-3 w-full flex flex-col justify-center items-center">
    <input
      type="email"
      placeholder="Email"
      className="w-md p-2 rounded-md text-gray-600 bg-white border-gray-400"
    />
    <input
      type="text"
      placeholder="Your Name"
      className="w-md p-2 rounded-md text-gray-600 bg-white"
    />
    <div className="flex gap-2">
  <input
    type="date"
    className="w-60 p-2 rounded-md text-gray-600 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
  <input
    type="time"
    className="w-50 p-2 rounded-md text-gray-600 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
</div>

    <div className="flex gap-2">
      <input
        type="tel"
        placeholder="+1 415 969 7977"
        className="w-2xs p-2 rounded-md text-gray-600 bg-white"
      />
      <button
        type="button"
        className="w-37.5 bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md font-semibold"
      >
        Call me Later
      </button>
    </div>
  </form>
   <div className="flex justify-center mt-4">
  <div className="flex items-center justify-between w-64 border border-gray-300 rounded-md bg-white px-3 py-2 shadow-sm">
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        className="w-5 h-15 accent-blue-600 border border-gray-400 rounded-sm"
      />
      <span className="text-sm text-gray-700">I'm not a robot</span>
    </div>
    <img
      src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
      alt="reCAPTCHA"
      className="w-8 h-8"
    />
  </div>
</div>
  
  </>
    )
}

export default CallLaterTab;