import { Component, type ChangeEvent, type FormEvent, createRef } from "react";

interface User {
  name: string;
  email: string;
  password: string;
  address: string;
}

interface State {
  user: User;
  users: User[];
  message: string;
  errors: string[];
}

export default class Exersice7 extends Component<object, State> {
  nameInputRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      user: { name: "", email: "", password: "", address: "" },
      users: JSON.parse(localStorage.getItem("users") || "[]"),
      message: "",
      errors: [],
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      user: { ...prev.user, [name]: value },
    }));
  };

  validate = (): boolean => {
    const { name, email, password } = this.state.user;
    const { users } = this.state;
    const errors: string[] = [];

    if (!name.trim()) errors.push("Tên sinh viên không được để trống");
    if (!email.trim()) errors.push("Email không được để trống");
    if (!password.trim()) errors.push("Mật khẩu không được để trống");

    if (users.some((u) => u.email === email)) {
      errors.push("Email không được phép trùng");
    }

    this.setState({ errors });
    return errors.length === 0;
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!this.validate()) return;

    const { user, users } = this.state;
    const newUsers = [...users, user];

    localStorage.setItem("users", JSON.stringify(newUsers));

    this.setState({
      user: { name: "", email: "", password: "", address: "" },
      users: newUsers,
      message: "Đăng ký tài khoản thành công",
      errors: [],
    });

    this.nameInputRef.current?.focus();
  };

  render() {
    const { user, message, errors } = this.state;

    return (
      <div style={{ width: "300px", margin: "auto" }}>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Tên sinh viên"
              value={user.name}
              onChange={this.handleChange}
              ref={this.nameInputRef}
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={user.email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={user.password}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="address"
              placeholder="Địa chỉ"
              value={user.address}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>

        {errors.length > 0 && (
          <ul style={{ color: "red" }}>
            {errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}

        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    );
  }
}
