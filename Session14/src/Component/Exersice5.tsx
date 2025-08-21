import { Component, type ChangeEvent, type FormEvent } from "react";

interface Product {
  productCode: string;
  productName: string;
  price: number | string;
  quantity: number | string;
}

interface State {
  product: Product;
}

export default class Exersice5 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        productCode: "",
        productName: "",
        price: "",
        quantity: "",
      },
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      product: {
        ...prevState.product,
        [name]: value,
      },
    }));
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { product } = this.state;

    const formattedProduct: Product = {
      ...product,
      price: Number(product.price),
      quantity: Number(product.quantity),
    };

    console.log(formattedProduct);

    this.setState({
      product: {
        productCode: "",
        productName: "",
        price: "",
        quantity: "",
      },
    });
  };

  render() {
    const { productCode, productName, price, quantity } = this.state.product;

    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Thêm mới sản phẩm</h2>

        <div>
          <label>Mã sản phẩm</label>
          <input
            type="text"
            name="productCode"
            value={productCode}
            onChange={this.handleChange}
          />
        </div>

        <div>
          <label>Tên sản phẩm</label>
          <input
            type="text"
            name="productName"
            value={productName}
            onChange={this.handleChange}
          />
        </div>

        <div>
          <label>Giá</label>
          <input
            type="number"
            name="price"
            value={price}
            onChange={this.handleChange}
          />
        </div>

        <div>
          <label>Số lượng</label>
          <select name="quantity" value={quantity} onChange={this.handleChange}>
            <option value="">Chọn số lượng</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>

        <button type="submit">Đăng ký</button>
      </form>
    );
  }
}
