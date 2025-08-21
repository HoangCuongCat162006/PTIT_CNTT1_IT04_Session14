import { Component, type ChangeEvent, type FormEvent } from "react";

interface State {
  gender: string;
}

export default class Exersice6 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Giới tính:", this.state.gender);
    alert("Giới tính: " + this.state.gender);
  };

  render() {
    const { gender } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Giới tính:</h3>

        <label>
          <input
            type="radio"
            name="gender"
            value="Nam"
            checked={gender === "Nam"}
            onChange={this.handleChange}
          />
          Nam
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Nữ"
            checked={gender === "Nữ"}
            onChange={this.handleChange}
          />
          Nữ
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="gender"
            value="Khác"
            checked={gender === "Khác"}
            onChange={this.handleChange}
          />
          Khác
        </label>
        <br />

        <button type="submit">Submit</button>

        {gender && <p>Giới tính đã chọn: {gender}</p>}
      </form>
    );
  }
}
