import React, { Component } from "react";

export default class Modal extends Component {
  render() {
    const { content, onClose } = this.props;
    if (!content) return null; // chưa chọn sản phẩm thì không hiện

    return (
      <>
        <div className="modal-backdrop fade show"></div>
        <div
          className="modal fade show"
          style={{ display: "block" }}
          tabIndex="-1"
          onClick={onClose}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{content.name}</h5>
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-5 text-center">
                    <img src={content.image} alt={content.name} className="img-fluid" />
                  </div>
                  <div className="col-md-7">
                    <p><b>Giá:</b> {content.price} $</p>
                    <p><b>Số lượng còn:</b> {content.quantity}</p>
                    <p><b>Mô tả ngắn:</b> {content.shortDescription}</p>
                    <p><b>Mô tả:</b> {content.description}</p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={onClose}>Đóng</button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
