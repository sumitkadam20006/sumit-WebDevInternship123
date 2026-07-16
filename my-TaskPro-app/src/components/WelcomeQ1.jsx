// Q1: Component that renders <h1> with name and <p> with today's date using new Date()
function WelcomeQ1() {
  return (
    <div>
      <h1>Sumit kadam
      </h1>
      <p>{new Date().toDateString()}</p>
    </div>
  );
}

export default WelcomeQ1;