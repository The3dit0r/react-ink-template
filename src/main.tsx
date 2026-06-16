import React from "react";
import { render } from "ink";

import { AppProvider } from "./app/context.js";
import App from "./app/index.js";

render(
  <AppProvider>
    <App />
  </AppProvider>,
);
