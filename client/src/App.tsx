import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Index from "./pages/Index";
import PeriodTracker from "./pages/PeriodTracker";
import MentalHealth from "./pages/MentalHealth";
import Nutrition from "./pages/Nutrition";
import Exercise from "./pages/Exercise";
import SOSPage from "./pages/SOSPage";
import PCOSChecker from "./pages/PCOSChecker";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          <Route
            path="/period"
            element={<PeriodTracker />}
          />

          <Route
            path="/mental-health"
            element={<MentalHealth />}
          />

           <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/exercise" element={<Exercise />} />
          <Route path="/sos" element={<SOSPage />} />
          <Route path="/pcos" element={<PCOSChecker />} />

        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;