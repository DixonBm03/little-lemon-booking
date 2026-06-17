export const occasions = ["Casual", "Birthday", "Anniversary", "Business"];

const baseTimes = [
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
];

export function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}

function createSeed(date) {
    let seed = 0;

    for (let i = 0; i < date.length; i += 1) {
        seed += date.charCodeAt(i);
    }

    return seed;
}

export function fetchAPI(date) {
    const seed = createSeed(date);

    return baseTimes.filter((_, index) => {
        return (index + seed) % 3 !== 0;
    });
}

export function submitAPI(formData) {
    return Boolean(
        formData.date &&
        formData.time &&
        formData.guests &&
        formData.name &&
        formData.email &&
        formData.phone
    );
}

export function initializeTimes() {
    return fetchAPI(getTodayDate());
}

export function updateTimes(state, action) {
    switch (action.type) {
        case "dateChanged":
            return fetchAPI(action.date);

        default:
            return state;
    }
}

export function validateBooking(formData, availableTimes) {
    const errors = {};
    const today = getTodayDate();

    if (!formData.date) {
        errors.date = "Please choose a reservation date.";
    } else if (formData.date < today) {
        errors.date = "The reservation date cannot be in the past.";
    }

    if (!formData.time) {
        errors.time = "Please choose an available time.";
    } else if (!availableTimes.includes(formData.time)) {
        errors.time = "The selected time is not available for this date.";
    }

    const guestsNumber = Number(formData.guests);

    if (!formData.guests) {
        errors.guests = "Please enter the number of guests.";
    } else if (Number.isNaN(guestsNumber)) {
        errors.guests = "The number of guests must be valid.";
    } else if (guestsNumber < 1 || guestsNumber > 10) {
        errors.guests = "The number of guests must be between 1 and 10.";
    }

    if (!formData.name.trim()) {
        errors.name = "Please enter your full name.";
    } else if (formData.name.trim().length < 2) {
        errors.name = "The name must contain at least 2 characters.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
        errors.email = "Please enter your email address.";
    } else if (!emailPattern.test(formData.email)) {
        errors.email = "Please enter a valid email address.";
    }

    const phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (!formData.phone.trim()) {
        errors.phone = "Please enter your phone number.";
    } else if (!phonePattern.test(formData.phone)) {
        errors.phone = "Please enter a valid phone number.";
    }

    return errors;
}