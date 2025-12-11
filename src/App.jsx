import React from "react";
import { Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import LostFound from "./pages/LostFound";
import Community from "./pages/Community";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import SearchItems from "./pages/SearchItems";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        {/* Lost & Found Section */}
        <Route
          path="/lost-found"
          element={
            <ProtectedRoute>
              <LostFound />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report-lost"
          element={
            <ProtectedRoute>
              <ReportLost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report-found"
          element={
            <ProtectedRoute>
              <ReportFound />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search-items"
          element={
            <ProtectedRoute>
              <SearchItems />
            </ProtectedRoute>
          }
        />

        {/* Community Help Section */}
        <Route
          path="/community"
          element={
            <ProtectedRoute>
              <Community />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
