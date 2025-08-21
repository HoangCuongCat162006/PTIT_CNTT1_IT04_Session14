/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component } from "react";

type State = {
  email: string;
  password: string;
  message: string;
};

export default class Exersice8 extends Component<object, State> {
  constructor(props:object) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  handleChange = (e: any) => {
    this.setState({ [e.target.name]: e.target.value } as any);
  };

  handleSubmit = (e: any) => {
    e.preventDefault();

    const { email, password } = this.state;

    if (email === "" || password === "") {
      this.setState({ message: "Vui lòng nhập đủ Email và Mật khẩu" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const foundUser = users.find(
      (user: any) => user.email === email && user.password === password
    );

    if (foundUser) {
      this.setState({ message: "Đăng nhập thành công" });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    return (
      <div>
        <h2>Đăng nhập</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Email:</label>
            <input
              type="text"
              name="email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Mật khẩu:</label>
            <input
              type="password"
              name="password"
              value={this.state.password}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng nhập</button>
        </form>

        <p>{this.state.message}</p>
      </div>
    );
  }
}
