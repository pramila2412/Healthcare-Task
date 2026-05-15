import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { routes } from "./routes";
import { EmptyState } from "./components/ui/EmptyState";
import { SearchX } from "lucide-react";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          {routes.map((route) =>
            route.index ? (
              <Route key="index" index element={route.element} />
            ) : (
              <Route key={route.path} path={route.path} element={route.element} />
            )
          )}
          <Route
            path="*"
            element={
              <EmptyState
                icon={SearchX}
                title="Page Not Found"
                description="The page you're looking for doesn't exist or has been moved."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
