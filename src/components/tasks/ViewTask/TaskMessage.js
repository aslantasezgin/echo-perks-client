import React from "react";

const TaskMessage = () => {
  return (
    <>
      <div className="text-message">
        <div className="text-message-icon">BA</div>
        <div className="text-message-description">
          <h2>Beyza Arıbaş</h2>
          Activity sayfasının ui/ux çalışması bitti. Kodlamasına geçelim.
        </div>
        <div className="text-message-date">22.10.2024</div>
      </div>

      <div className="text-message right">
        <div className="text-message-icon">SA</div>
        <div className="text-message-description">
          <h2>Sezgin Aslantaş</h2>
          Activity sayfasının ui/ux çalışması bitti. Kodlamasına geçelim.
        </div>
        <div className="text-message-date">22.10.2024</div>
      </div>
    </>
  );
};

export default TaskMessage;
