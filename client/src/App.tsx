import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Index from "./pages/Index";
import PeriodTracker from "./pages/PeriodTracker";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={<Index />}
          />
          <Route path="/period" element={<PeriodTracker />} />

        </Routes>

      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;