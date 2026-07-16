import { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import ProgressBar from "./ProgressBar";
import "./Form.css";

function MultiStepForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
  
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    aadhaar: "",
    pan: "",

    fatherName: "",
    motherName: "",
    parentMobile: "",
    course: "",
    department: "",
    year: "",
    rollNumber: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    nationality: "",
    category: "",
    photo: null,
    signature: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  
  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Data:", formData);

    setStep(3);
  };

  return (
    <div className="form-container">

      <h1 className="title">Student Registration </h1>
      <p className="subtitle">
        Complete the registration in a few simple steps
      </p>

      <ProgressBar step={step} />

      {step === 1 && (
        <Step1
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
        />
      )}

      {step === 2 && (
        <Step2
          formData={formData}
          handleChange={handleChange}
          prevStep={prevStep}
          handleSubmit={handleSubmit}
        />
      )}

      {step === 3 && (
        <Step3 formData={formData} />
      )}

    </div>
  );
}

export default MultiStepForm;