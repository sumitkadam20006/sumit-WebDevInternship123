// src/components/RegistrationForm.jsx

import { useState } from "react";
import InputField from "./InputField";
import ErrorMessage from "./ErrorMessage";
import { validateForm } from "../utils/validation";
import "./RegistrationForm.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
    course: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Registration Successful!");

      setFormData({
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
        gender: "",
        course: "",
        address: "",
      });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>

        <InputField
          label="Full Name"
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />
        <ErrorMessage message={errors.fullName} />

        <InputField
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <ErrorMessage message={errors.email} />

        <InputField
          label="Mobile Number"
          type="text"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
        />
        <ErrorMessage message={errors.mobile} />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <ErrorMessage message={errors.password} />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        <ErrorMessage message={errors.confirmPassword} />

        <div className="form-group">
          <label>Gender</label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>

          <ErrorMessage message={errors.gender} />
        </div>

        <div className="form-group">
          <label>Course</label>

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option value="Computer Engineering">Computer Engineering</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
          </select>

          <ErrorMessage message={errors.course} />
        </div>

        <div className="form-group">
          <label>Address</label>

          <textarea
            name="address"
            rows="4"
            value={formData.address}
            onChange={handleChange}
          ></textarea>

          <ErrorMessage message={errors.address} />
        </div>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default RegistrationForm;