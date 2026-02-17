function Buttons(props) {
  return (
    <div>
      <button
        onClick={() =>
          props.count === 33
            ? props.setCount(0)
            : props.setCount(props.count + 1)
        }>
        +1
      </button>

      <br /><br />

      <button onClick={() => props.setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Buttons;
