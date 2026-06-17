import React from "react";
import BookingForm from "./BookingForm";

function BookingPage({ availableTimes, dispatch, submitForm }) {
    return (
        <main className="booking-page">
            <section className="container booking-layout" aria-labelledby="booking-title">
                <div className="booking-info">
                    <p className="eyebrow">Reservations</p>
                    <h1 id="booking-title">Book a Table</h1>
                    <p>
                        Complete the form to reserve your table at Little Lemon. Please
                        choose a valid date, time and number of guests.
                    </p>

                    <ul className="booking-benefits">
                        <li>Real-time available times</li>
                        <li>Client-side form validation</li>
                        <li>Clear confirmation after booking</li>
                    </ul>
                </div>

                <BookingForm
                    availableTimes={availableTimes}
                    dispatch={dispatch}
                    submitForm={submitForm}
                />
            </section>
        </main>
    );
}

export default BookingPage;