import React, { useEffect, useState } from "react";
import { occasions, getTodayDate, validateBooking } from "../utils/bookingUtils";

const initialFormData = {
    date: getTodayDate(),
    time: "",
    guests: "2",
    occasion: "Casual",
    name: "",
    email: "",
    phone: "",
    requests: "",
};

function BookingForm({ availableTimes, dispatch, submitForm }) {
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    useEffect(() => {
        if (formData.date) {
            dispatch({ type: "dateChanged", date: formData.date });
        }
    }, [formData.date, dispatch]);

    useEffect(() => {
        if (availableTimes.length > 0 && !availableTimes.includes(formData.time)) {
            setFormData((previousData) => ({
                ...previousData,
                time: availableTimes[0],
            }));
        }
    }, [availableTimes, formData.time]);

    const validateCurrentForm = (updatedData = formData) => {
        const validationErrors = validateBooking(updatedData, availableTimes);
        setErrors(validationErrors);
        return validationErrors;
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        const updatedData = {
            ...formData,
            [name]: value,
        };

        setFormData(updatedData);

        if (touched[name]) {
            validateCurrentForm(updatedData);
        }
    };

    const handleBlur = (event) => {
        const { name } = event.target;

        setTouched((previousTouched) => ({
            ...previousTouched,
            [name]: true,
        }));

        validateCurrentForm();
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validateCurrentForm();

        if (Object.keys(validationErrors).length === 0) {
            submitForm(formData);
        }
    };

    return (
        <form
            className="booking-form"
            onSubmit={handleSubmit}
            aria-label="Table booking form"
            noValidate
        >
            <fieldset>
                <legend>Reservation details</legend>

                <div className="form-group">
                    <label htmlFor="res-date">Choose date</label>
                    <input
                        type="date"
                        id="res-date"
                        name="date"
                        min={getTodayDate()}
                        value={formData.date}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.date ? "true" : "false"}
                        aria-describedby={errors.date ? "date-error" : undefined}
                        required
                    />
                    {errors.date && (
                        <p className="error-message" id="date-error" role="alert">
                            {errors.date}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="res-time">Choose time</label>
                    <select
                        id="res-time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.time ? "true" : "false"}
                        aria-describedby={errors.time ? "time-error" : undefined}
                        required
                    >
                        <option value="">Select a time</option>
                        {availableTimes.map((time) => (
                            <option key={time} value={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                    {errors.time && (
                        <p className="error-message" id="time-error" role="alert">
                            {errors.time}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="guests">Number of guests</label>
                    <input
                        type="number"
                        id="guests"
                        name="guests"
                        min="1"
                        max="10"
                        value={formData.guests}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.guests ? "true" : "false"}
                        aria-describedby={errors.guests ? "guests-error" : "guests-help"}
                        required
                    />
                    <small id="guests-help">You can book for 1 to 10 guests.</small>
                    {errors.guests && (
                        <p className="error-message" id="guests-error" role="alert">
                            {errors.guests}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="occasion">Occasion</label>
                    <select
                        id="occasion"
                        name="occasion"
                        value={formData.occasion}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                    >
                        {occasions.map((occasion) => (
                            <option key={occasion} value={occasion}>
                                {occasion}
                            </option>
                        ))}
                    </select>
                </div>
            </fieldset>

            <fieldset>
                <legend>Customer information</legend>

                <div className="form-group">
                    <label htmlFor="name">Full name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Example: Dixon Bustos"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        required
                    />
                    {errors.name && (
                        <p className="error-message" id="name-error" role="alert">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        required
                    />
                    {errors.email && (
                        <p className="error-message" id="email-error" role="alert">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="8888-8888"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        required
                    />
                    {errors.phone && (
                        <p className="error-message" id="phone-error" role="alert">
                            {errors.phone}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="requests">Special requests</label>
                    <textarea
                        id="requests"
                        name="requests"
                        rows="3"
                        placeholder="Optional"
                        value={formData.requests}
                        onChange={handleChange}
                    />
                </div>
            </fieldset>

            <button className="primary-button full-width" type="submit">
                Make Your Reservation
            </button>
        </form>
    );
}

export default BookingForm;