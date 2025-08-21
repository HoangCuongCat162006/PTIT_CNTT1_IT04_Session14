import { Component } from "react";

interface State {
  message: string;
}

class Exercise4 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      message: "Học code để đi làm"
    };
  }

  handleClick = () => {
    this.setState((prevState) => ({
      message:
        prevState.message === "Học code để đi làm" ? "Học code sẽ thành công. Cố lên!!!" : "Học code để đi làm"
    }));
  };

  render() {
    return (
      <div>
        <h2>{this.state.message}</h2>
        <button onClick={this.handleClick}>Change state</button>
      </div>
    );
  }
}

export default Exercise4;
