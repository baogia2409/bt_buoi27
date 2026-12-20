import React, { Component } from "react";
import ProductItem from "./ProductItem";

export default class ProductList extends Component {
  render() {
    const { productsData, setStateModal, addToCart } = this.props;
    return (
      <div className="row">
        {productsData.map((product) => (
          <div className="col-12 col-sm-6 col-lg-4 mb-4" key={product.id}>
            <ProductItem
              item={product}
              setStateModal={setStateModal}
              addToCart={addToCart}
            />
          </div>
        ))}
      </div>
    );
  }
}
