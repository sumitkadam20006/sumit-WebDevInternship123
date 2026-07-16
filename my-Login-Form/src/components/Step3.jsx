function Step3({ formData }) {
  // Generate a simple Registration ID
  const registrationId =
    "REG" + Math.floor(100000 + Math.random() * 900000);

  const handleNewRegistration = () => {
    window.location.reload();
  };

  return (
    <div className="success-card">

      <div className="success-icon">
        ✅
      </div>

      <h2>Registration Successful!</h2>

      <p>
        Congratulations <strong>{formData.fullName}</strong>,
        your registration has been completed successfully.
      </p>

      <div className="success-details">

        <div className="detail-row">
          <span>Registration ID</span>
          <strong>{registrationId}</strong>
        </div>

        <div className="detail-row">
          <span>Name</span>
          <strong>{formData.fullName}</strong>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <strong>{formData.email}</strong>
        </div>

        <div className="detail-row">
          <span>Mobile</span>
          <strong>{formData.mobile}</strong>
        </div>

        <div className="detail-row">
          <span>Course</span>
          <strong>{formData.course}</strong>
        </div>

        <div className="detail-row">
          <span>Department</span>
          <strong>{formData.department}</strong>
        </div>

      </div>

      <div className="success-message">
        <p>🎉 Thank you for registering.</p>
        <p>Your account has been created successfully.</p>
      </div>

      <button
        className="new-btn"
        onClick={handleNewRegistration}
      >
        Register Another Student
      </button>

    </div>
  );
}

export default Step3;