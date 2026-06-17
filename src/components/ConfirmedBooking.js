import React from "react";
import { Link } from "react-router-dom";

function ConfirmedBooking() {
    const savedBooking = sessionStorage.getItem("latestBooking");
    const booking = savedBooking ? JSON.parse(savedBooking) : null;

    return (
        <main className="confirmation-page">
            <section className="container confirmation-card" aria-labelledby="confirmation-title">
                <div className="success-icon" aria-hidden="true">
                    ✓
                </div>

                <h1 id="confirmation-title">Booking Confirmed</h1>

                <p>
                    Thank you for choosing Little Lemon. Your table reservation has been
                    received successfully.
                </p>

                {booking && (
                    <article className="booking-summary" aria-label="Booking summary">
                        <h2>Reservation summary</h2>
                        <p>
                            <strong>Name:</strong> {booking.name}
                        </p>
                        <p>
                            <strong>Date:</strong> {booking.date}
                        </p>
                        <p>
                            <strong>Time:</strong> {booking.time}
                        </p>
                        <p>
                            <strong>Guests:</strong> {booking.guests}
                        </p>
                        <p>
                            <strong>Occasion:</strong> {booking.occasion}
                        </p>
                    </article>
                )}

                <Link className="primary-button" to="/">
                    Back to Home
                </Link>
            </section>
        </main>
    );
}

export default ConfirmedBooking;