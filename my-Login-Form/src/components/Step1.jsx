function Step1({ formData, handleChange, nextStep }) {
  const handleNext = (e) => {
    e.preventDefault();

    // Validation will be added later
    nextStep();
  };

  return (
    <form className="form-card">

      <h2>Step 1 - Account Information</h2>

      <div className="form-grid">

        {/* Full Name */}
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        {/* Username */}
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        {/* Mobile Number */}
        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="9876543210"
            value={formData.mobile}
            onChange={handleChange}
            maxLength="10"
            required
          />
        </div>

       <div className="form-group">
  <label htmlFor="dob">Date of Birth</label>
  <input
    type="date"
    id="dob"
    name="dob"
    value={formData.dob}
    onChange={handleChange}
    min="1926-01-01"
    max={new Date(new Date().setFullYear(new Date().getFullYear() - 18))
      .toISOString()
      .split("T")[0]}
    required
  />
</div>

        <div className="form-group">
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Blood Group</label>
          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>
        </div>

        <div className="form-group">
          <label>Aadhaar Number</label>
          <input
            type="text"
            name="aadhaar"
            placeholder="123412341234"
            value={formData.aadhaar}
            onChange={handleChange}
            maxLength="12"
            required
          />
        </div>

        <div className="form-group">
          <label>PAN Number</label>
          <input
            type="text"
            name="pan"
            placeholder="ABCDE1234F"
            value={formData.pan}
            onChange={handleChange}
            maxLength="10"
            style={{ textTransform: "uppercase" }}
          />
        </div>

      </div>

      <div className="button-group">
        <button
          type="button"
          className="next-btn"
          onClick={handleNext}
        >
          Next →
        </button>
      </div>

    </form>
  );
}

export default Step1;