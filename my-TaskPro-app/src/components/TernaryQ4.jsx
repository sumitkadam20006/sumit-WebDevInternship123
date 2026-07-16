function TernaryQ4() {
  const isLoggedIn = true;

  return (
    <div>
      <h2>{isLoggedIn ? "Welcome User" : "Please Login"}</h2>
    </div>
  );
}

export default TernaryQ4;