function ProgressBar({ step }) {
  return (
    <div className="progress-container">

      <div className="progress-wrapper">

        {/* Step 1 */}
        <div className="step-item">
          <div className={`circle ${step >= 1 ? "active" : ""}`}>
            1
          </div>
          <p>Account</p>
        </div>

        {/* Line 1 */}
        <div className={`line ${step >= 2 ? "active-line" : ""}`}></div>

        {/* Step 2 */}
        <div className="step-item">
          <div className={`circle ${step >= 2 ? "active" : ""}`}>
            2
          </div>
          <p>Details</p>
        </div>

        {/* Line 2 */}
        <div className={`line ${step >= 3 ? "active-line" : ""}`}></div>

        {/* Step 3 */}
        <div className="step-item">
          <div className={`circle ${step >= 3 ? "active" : ""}`}>
            ✓
          </div>
          <p>Success</p>
        </div>

      </div>

    </div>
  );
}

export default ProgressBar;