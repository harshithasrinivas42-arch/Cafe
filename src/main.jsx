
 // Import StrictMode from React to identify potential problems
import { StrictMode } from "react";

// Import createRoot to render React application
import { createRoot } from "react-dom/client";

// Import CSS file for global styling
import "./index.css";

// Import main App component
import App from "./App.jsx";

// Import Provider to connect Redux store with React application
import { Provider } from "react-redux";

// Import Redux store
import store from "./store.js";

// Find root element in index.html and render React application
createRoot(document.getElementById("root")).render(

  // StrictMode helps identify potential problems in the application
  <StrictMode>

    {/* Provider makes Redux store available to all components */}
    <Provider store={store}>

      {/* Display the main App component */}
      <App />

    </Provider>

  </StrictMode>,
);
