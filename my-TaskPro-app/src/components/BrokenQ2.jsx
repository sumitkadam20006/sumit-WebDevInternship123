// Q2: Bugs: (1) class should be className, (2) multiple root elements need a wrapper
function BrokenQ2() {
  return (
    <>
      <div className="box"><p>Hi</p></div>
      <div>Bye</div>
    </>
  );
}

export default BrokenQ2;