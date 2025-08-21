import React, { Component } from "react";

interface State {
  userName: string;
}

class Exercise01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "Hoàng Cương Cát",
    };
    console.log("constructor: state duoc khoi tao");
  }

  componentDidMount() {
    console.log("componentDidMount: component da duoc render lan dau");
  }

  componentDidUpdate() {
    console.log("componentDidUpdate: component da duoc cap nhat");
  }

  componentWillUnmount() {
    console.log("componentWillUnmount: component sap bi go bo khoi giao dien");
  }

  render() {
    return (
      <div>
        <h2>Họ và Tên: {this.state.userName}</h2>
      </div>
    );
  }
}

export default Exercise01;
