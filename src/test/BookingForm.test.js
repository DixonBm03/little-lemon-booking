import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "../components/BookingForm";

const availableTimes = ["17:00", "18:00", "19:00"];

function getTomorrowDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
}

describe("BookingForm", () => {
    test("renders the booking form fields", () => {
        render(
            <BookingForm
                availableTimes={availableTimes}
                dispatch={jest.fn()}
                submitForm={jest.fn()}
            />
        );

        expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    });

    test("shows validation messages when required fields are missing", () => {
        const submitForm = jest.fn();

        render(
            <BookingForm
                availableTimes={availableTimes}
                dispatch={jest.fn()}
                submitForm={submitForm}
            />
        );

        fireEvent.change(screen.getByLabelText(/full name/i), {
            target: { value: "" },
        });

        fireEvent.change(screen.getByLabelText(/email address/i), {
            target: { value: "wrong-email" },
        });

        fireEvent.change(screen.getByLabelText(/phone number/i), {
            target: { value: "" },
        });

        fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

        expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
        expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
        expect(screen.getByText(/please enter your phone number/i)).toBeInTheDocument();
        expect(submitForm).not.toHaveBeenCalled();
    });

    test("submits the form when all data is valid", () => {
        const submitForm = jest.fn();

        render(
            <BookingForm
                availableTimes={availableTimes}
                dispatch={jest.fn()}
                submitForm={submitForm}
            />
        );

        fireEvent.change(screen.getByLabelText(/choose date/i), {
            target: { value: getTomorrowDate() },
        });

        fireEvent.change(screen.getByLabelText(/choose time/i), {
            target: { value: "18:00" },
        });

        fireEvent.change(screen.getByLabelText(/number of guests/i), {
            target: { value: "4" },
        });

        fireEvent.change(screen.getByLabelText(/occasion/i), {
            target: { value: "Birthday" },
        });

        fireEvent.change(screen.getByLabelText(/full name/i), {
            target: { value: "Dixon Bustos" },
        });

        fireEvent.change(screen.getByLabelText(/email address/i), {
            target: { value: "dixon@example.com" },
        });

        fireEvent.change(screen.getByLabelText(/phone number/i), {
            target: { value: "8888-8888" },
        });

        fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

        expect(submitForm).toHaveBeenCalledTimes(1);
    });
});