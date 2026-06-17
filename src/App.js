import React, { useReducer } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Specials from "./components/Specials";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";

import {
  initializeTimes,
  updateTimes,
  submitAPI,
} from "./utils/bookingUtils";

function HomePage() {
  return (
      <main>
        <Hero />
        <Specials />
      </main>
  );
}

function AppRoutes() {
  const [availableTimes, dispatch] = useReducer(
      updateTimes,
      [],
      initializeTimes
  );

  const navigate = useNavigate();

  const submitForm = (formData) => {
    const success = submitAPI(formData);

    if (success) {
      sessionStorage.setItem("latestBooking", JSON.stringify(formData));
      navigate("/confirmed");
    }
  };

  return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
            path="/booking"
            element={
              <BookingPage
                  availableTimes={availableTimes}
                  dispatch={dispatch}
                  submitForm={submitForm}
              />
            }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
  );
}

function App() {
  return (
      <BrowserRouter>
        <Header />
        <AppRoutes />
        <Footer />
      </BrowserRouter>
  );
}

export default App;