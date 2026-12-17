import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import { ToastContainer } from "react-toastify";

import App from "./app/App";

const queryClient = new QueryClient();

const appRoot = document.getElementById("app-root");
if (appRoot) {
    const root = ReactDOM.createRoot(appRoot);
    root.render(
        <React.StrictMode>
            <QueryClientProvider client={queryClient}>
                <App />
            </QueryClientProvider>
            <ToastContainer />
        </React.StrictMode>,
    );
} else {
    throw new Error("Failed to find the app root element.");
}
