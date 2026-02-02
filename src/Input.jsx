import { useState, useRef } from "react";
import Final from "./Final";

function Input() {
  const [finalResult, setFinalResult] = useState("");

  const height = useRef();
  const weight = useRef();
  let result;
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(height.current.value);
    //console.log(weight.current.value);

    result =
      weight.current.value /
      (((height.current.value / 100) * height.current.value) / 100);
    setFinalResult(result);
    height.current.value = "";
    weight.current.value = "";
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          class="form-control"
          type="text"
          placeholder="Height in cm"
          aria-label="default input example"
          ref={height}
        ></input>

        <input
          class="form-control"
          type="text"
          placeholder="Weight in kg "
          aria-label="default input example"
          ref={weight}
        ></input>
        <button onSubmit={handleSubmit} type="submit">
          submit
        </button>
      </form>
      <Final finalResult={finalResult}></Final>
    </>
  );
}
export default Input;
