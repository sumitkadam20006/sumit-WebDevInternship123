// src/utils/validation.js

export function validateForm(values) {
  const errors = {};

  // Full Name
  if (!values.fullName.trim()) {
    errors.fullName = "Full Name is required.";
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = "Name must be at least 3 characters.";
  }

  // Email
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  // Mobile Number
  if (!values.mobile.trim()) {
    errors.mobile = "Mobile Number is required.";
  } else if (!/^[0-9]{10}$/.test(values.mobile)) {
    errors.mobile = "Mobile Number must be 10 digits.";
  }

  // Password
  if (!values.password) {
    errors.password = "Password is required.";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
      values.password
    )
  ) {
    errors.password =
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
  }

  // Confirm Password
  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm Password is required.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  // Gender
  if (!values.gender) {
    errors.gender = "Please select your gender.";
  }

  // Course
  if (!values.course) {
    errors.course = "Please select a course.";
  }

  // Address
  if (!values.address.trim()) {
    errors.address = "Address is required.";
  } else if (values.address.trim().length < 10) {
    errors.address = "Address must be at least 10 characters.";
  }

  return errors;
}