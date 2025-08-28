import React, { useEffect, useRef } from 'react';

function BillingAddressModal() {
  const modalRef = useRef(null);

  useEffect(() => {
    const modalElement = modalRef.current;
    if (!modalElement) return undefined;

    const handleModalShow = () => {
      modalElement.removeAttribute('aria-hidden');
    };

    const handleModalHide = () => {
      modalElement.setAttribute('aria-hidden', 'true');
    };

    modalElement.addEventListener('shown.bs.modal', handleModalShow);
    modalElement.addEventListener('hidden.bs.modal', handleModalHide);

    return () => {
      modalElement.removeEventListener('shown.bs.modal', handleModalShow);
      modalElement.removeEventListener('hidden.bs.modal', handleModalHide);
    };
  }, []);

  return (
    <div
      ref={modalRef}
      className="modal fade"
      id="BillingAddressModal"
      tabIndex="-1"
      aria-labelledby="BillingAddressModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog" style={{ maxWidth: '912px' }}>
        <div className="modal-content border-0">
          <div className="modal-body p-md-5 p-3 py-4 position-relative">
            <img
              className="modal-close-sub cursor-pointer"
              data-bs-dismiss="modal"
              src="/sub-and-billing/X.svg"
              alt=""
              onClick={(e) => {
                e.currentTarget.blur();
              }}
            />
            <div className="d-flex align-items-center gap-3">
              <h4 className="fs-16px fw-500 m-0" id="BillingAddressModalLabel">
                Billing Address
              </h4>
            </div>
            <div className="row mt-4">
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Building/Flat No.</label>
                <input
                  type="text"
                  className="form-control bg-white mt-2"
                  placeholder="Pixlei Inc, Floor 2"
                />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Premises Name</label>
                <input
                  type="text"
                  className="form-control bg-white mt-2"
                  placeholder="Pixlei Inc"
                />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Street</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="Ernakulam" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Locality</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="Ernakulam" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">City</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="Kochi" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">State</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="Kerala" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Country</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="India" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Pincode</label>
                <input type="text" className="form-control bg-white mt-2" placeholder="12345678" />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Billing Email Address</label>
                <input
                  type="text"
                  className="form-control bg-white mt-2"
                  placeholder="useryname@example.com"
                />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">Phone Number</label>
                <input
                  type="text"
                  className="form-control bg-white mt-2"
                  placeholder="+12345678907"
                />
              </div>
              <div className="col-sm-6 mb-3">
                <label htmlFor="">VAT Number</label>
                <input
                  type="text"
                  className="form-control bg-white mt-2"
                  placeholder="10001320000000011"
                />
              </div>
            </div>
            <div className="mt-4 d-flex align-items-center gap-3">
              <button
                type="button"
                className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
              >
                Save
              </button>
              <button
                type="button"
                className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                data-bs-dismiss="modal"
                onClick={(e) => {
                  e.currentTarget.blur();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BillingAddressModal;
