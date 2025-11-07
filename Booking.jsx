import React, { useState } from "react";

const times = [
  "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30", "22:00"
];

const dinersOptions = [1, 2, 3, 4, 5, 6];

export default function BookingApp() {
  // Step control: 1 = table selection, 2 = user details
  const [step, setStep] = useState(1);

  // Table reservation info
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [diners, setDiners] = useState(1);

  // User details info
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  // Validation errors
  const [errors, setErrors] = useState({});

  // Validate reservation details before moving to user info
  const validateReservation = () => {
    const newErrors = {};
    if (!date) newErrors.date = "Please select a date";
    if (!time) newErrors.time = "Please select a time";
    if (!diners) newErrors.diners = "Please select number of diners";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate user details before final submission
  const validateUserDetails = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!contact.trim()) newErrors.contact = "Contact info is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle actual form submit (placeholder)
  const handleSubmit = () => {
    alert(`Booking confirmed! 
    Date: ${date}, Time: ${time}, Diners: ${diners}
    Name: ${name}, Contact: ${contact}`);
    // Reset all
    setDate("");
    setTime("");
    setDiners(1);
    setName("");
    setContact("");
    setStep(1);
    setErrors({});
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", fontFamily: "Arial, sans-serif"}}>
      <h1>Reserve a Table</h1>
      
      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (validateReservation()) {
              setStep(2);
              setErrors({});
            }
          }}
        >
          <div style={{ marginBottom: 10 }}>
            <label>Date:</label><br />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
            {errors.date && <div style={{ color: "red" }}>{errors.date}</div>}
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Time:</label><br />
            <select value={time} onChange={e => setTime(e.target.value)}>
              <option value="">Select time</option>
              {times.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.time && <div style={{ color: "red" }}>{errors.time}</div>}
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Number of diners:</label><br />
            <select value={diners} onChange={e => setDiners(parseInt(e.target.value))}>
              {dinersOptions.map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            {errors.diners && <div style={{ color: "red" }}>{errors.diners}</div>}
          </div>

          <button type="submit" style={{ padding: "10px 15px", cursor: "pointer" }}>
            Next
          </button>
        </form>
      )}

      {step === 2 && (
        <form
          onSubmit={e => {
            e.preventDefault();
            if (validateUserDetails()) {
              handleSubmit();
            }
          }}
        >
          <h2>Customer Details</h2>

          <div style={{ marginBottom: 10 }}>
            <label>First and Last Name:</label><br />
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your full name"
              style={{ width: "100%", padding: "8px" }}
            />
            {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Contact Information:</label><br />
            <input
              type="tel"
              value={contact}
              onChange={e => setContact(e.target.value)}
              placeholder="Phone or email"
              style={{ width: "100%", padding: "8px" }}
            />
            {errors.contact && <div style={{ color: "red" }}>{errors.contact}</div>}
          </div>

          <button
            type="button"
            onClick={() => {
              setStep(1);
              setErrors({});
            }}
            style={{ marginRight: 10, padding: "10px 15px" }}
          >
            Back
          </button>

          <button type="submit" style={{ padding: "10px 15px", cursor: "pointer" }}>
            Confirm Booking
          </button>
        </form>
      )}
    </div>
  );
}
