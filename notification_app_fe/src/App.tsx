import { useEffect } from "react";
import { Log } from "../../logging_middleware/logger";

function App() {
  useEffect(() => {
    Log(
      "frontend",
      "info",
      "component",
      "Frontend application started"
    );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notification App</h1>

      <button
        onClick={() =>
          Log(
            "frontend",
            "info",
            "component",
            "Button clicked successfully"
          )
        }
      >
        Test Logger
      </button>
    </div>
  );
}

export default App;