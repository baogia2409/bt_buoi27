import React, { Component } from "react";

export default class ProductItem extends Component {
  render() {
    const { item, setStateModal, addToCart } = this.props;
    return (
      <div className="card h-100">
        <img
          src={item.image}
          alt={item.name}
          className="card-img-top p-3"
          style={{ height: 200, objectFit: "contain", cursor: "pointer" }}
          onClick={() => setStateModal(item)} // click ảnh -> xem chi tiết
        />
        <div className="card-body">
          <p
            className="mb-1 small"
            style={{ cursor: "pointer" }}
            onClick={() => setStateModal(item)} // click tên -> xem chi tiết
          >
            {item.name}
          </p>
          <p className="mb-2 small">{item.price} $</p>
          <button
            className="btn btn-dark btn-sm me-2"
            onClick={() => addToCart(item)} // thêm vào giỏ hàng
          >
            add to carts 🛒
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setStateModal(item)}
          >
            Chi tiết
          </button>
        </div>
      </div>
    );
  }
}
