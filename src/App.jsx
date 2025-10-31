import React, { useState } from "react";
import PopupWidget from "./Components/PopupWidget";
import CallWidgetButton from "./Components/CallWidgetButton";
import DialogBox from "./Components/DialogBox";

const App = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [showDialog, setShowDialog] = useState(false);

  return (
    <>
      {showPopup && (
        <PopupWidget
          onClose={() => setShowPopup(false)}
          onConfirm={() => {
            setShowDialog(true);
            setShowPopup(false);
          }}
        />
      )}

      <CallWidgetButton
        showPopup={showPopup}
        onClick={() => setShowDialog(true)}
      />

      {showDialog && <DialogBox onClose={() => setShowDialog(false)} />}
    </>
  );
};

export default App;

