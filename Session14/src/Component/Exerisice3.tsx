import { Component } from "react";

interface State {
  message: string;
}

export default class Exercise3 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      message: "Company: Rikkei Academy"
    };
  }

  handleClick = () => {
    this.setState({
      message: "Company: RikkeiSoft"
    });
  };

  render() {
    return (
      <div>
        <div>Exercise3</div>
        <h2>{this.state.message}</h2>
        <button onClick={this.handleClick}>Change state</button>
      </div>
    );
  }
}
