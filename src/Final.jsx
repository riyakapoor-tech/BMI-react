function Final({ finalResult }) {
  if (finalResult < 25)
    return (
      <>
        <h1> you are fit {finalResult} </h1>
      </>
    );
  else if (finalResult > 25) {
    return (
      <>
        {" "}
        <h1>you are unfit</h1>
      </>
    );
  }
}
export default Final;
