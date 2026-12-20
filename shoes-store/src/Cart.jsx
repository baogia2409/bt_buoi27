import React, { Component } from "react";

export default class Cart extends Component {
  render() {
    const { show, cart, changeQty, removeItem, onClose } = this.props;
    if (!show) return null;

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
      <>
        <div className="modal-backdrop fade show"></div>
        <div
          className="modal fade show"
          style={{ display: "block", overflowY: "auto" }}
          tabIndex="-1"
          onClick={onClose}
        >
          <div
            className="modal-dialog modal-xl modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Giỏ hàng</h5>
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="modal-body">
                {cart.length === 0 ? (
                  <p className="text-center my-4">Giỏ hàng đang trống.</p>
                ) : (
                  <table className="table align-middle text-center">
                    <thead>
                      <tr>
                        <th>Mã SP</th>
                        <th>Hình</th>
                        <th>Tên SP</th>
                        <th>Đơn giá</th>
                        <th>Số lượng mua</th>
                        <th>Thành tiền</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((i) => (
                        <tr key={i.id}>
                          <td>{i.id}</td>
                          <td>
                            <img src={i.image} alt={i.name} width="70" />
                          </td>
                          <td className="text-start">{i.name}</td>
                          <td>{i.price} $</td>
                          <td>
                            <div className="d-inline-flex align-items-center">
                              <button
                                className="btn btn-outline-dark btn-sm"
                                disabled={i.qty <= 1}
                                onClick={() => changeQty(i.id, -1)}
                              >
                                −
                              </button>
                              <span className="mx-3">{i.qty}</span>
                              <button
                                className="btn btn-outline-dark btn-sm"
                                disabled={i.qty >= i.quantity}
                                onClick={() => changeQty(i.id, 1)}
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td>{i.price * i.qty} $</td>
                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => removeItem(i.id)}
                            >
                              Xóa
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan="5" className="text-end fw-bold">
                          Tổng tiền:
                        </td>
                        <td className="fw-bold">{total} $</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={onClose}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
