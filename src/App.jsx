import { useState } from "react";
import "./App.css";

function App() {
  let [pstatus, setPstatus] = useState(false);

  return (
    <div className="container">
      <div className="passwordBox">
        <input
          type={pstatus ? "text" : "password"}
          placeholder="Enter password"
        />
        <button onClick={() => setPstatus(!pstatus)}>
          {pstatus ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default App;