import React, { Component } from "react";
import products from "./dataShoes.json";
import ProductList from "./ProductList";
import Modal from "./Modal";
import Cart from "./Cart";

export default class ShoesStore extends Component {
  state = {
    productDetail: null, // sản phẩm đang xem chi tiết trong Modal
    cart: [], // [{ ...product, qty }]
    showCart: false,
  };

  setStateModal = (product) => {
    this.setState({ productDetail: product });
  };

  // Thêm vào giỏ: nếu đã có thì tăng số lượng (không vượt quá tồn kho)
  addToCart = (product) => {
    this.setState((prev) => {
      const found = prev.cart.find((i) => i.id === product.id);
      if (!found) return { cart: [...prev.cart, { ...product, qty: 1 }] };
      if (found.qty >= product.quantity) return null;
      return {
        cart: prev.cart.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    });
  };

  // delta = +1 hoặc -1, số lượng giữ trong khoảng 1 .. tồn kho
  changeQty = (id, delta) => {
    this.setState((prev) => ({
      cart: prev.cart.map((i) => {
        if (i.id !== id) return i;
        const qty = Math.min(i.quantity, Math.max(1, i.qty + delta));
        return { ...i, qty };
      }),
    }));
  };

  removeItem = (id) => {
    this.setState((prev) => ({ cart: prev.cart.filter((i) => i.id !== id) }));
  };

  render() {
    const { cart, showCart, productDetail } = this.state;
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);

    return (
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="m-0">Shoes shop</h2>
          <button
            className="btn btn-outline-dark"
            onClick={() => this.setState({ showCart: true })}
          >
            🛒 Giỏ hàng ({totalQty})
          </button>
        </div>

        <ProductList
          productsData={products}
          setStateModal={this.setStateModal}
          addToCart={this.addToCart}
        />

        <Modal content={productDetail} onClose={() => this.setStateModal(null)} />

        <Cart
          show={showCart}
          cart={cart}
          changeQty={this.changeQty}
          removeItem={this.removeItem}
          onClose={() => this.setState({ showCart: false })}
        />
      </div>
    );
  }
}
