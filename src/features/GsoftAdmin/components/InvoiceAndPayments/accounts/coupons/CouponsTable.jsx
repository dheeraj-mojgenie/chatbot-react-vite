import React from 'react';
import Checkbox from '../../../Common/Checkbox';

function CouponsTable({
  data,
  setShowModal,
  formik,
  isAllSelected,
  setIsAllSelected,
  handleBatchIdSelection,
}) {
  return (
    <div className="responsive-table">
      <table width="100%">
        <thead>
          <tr>
            <td
              className="border-bottom p-3 ps-0"
              onClick={(e) => {
                e.preventDefault();
                setIsAllSelected(!isAllSelected);
              }}
            >
              <h4 className="fs-13px fw-500 m-0 d-flex align-items-center gap-2">
                <Checkbox
                  id="checkbox-header"
                  title=""
                  checked={data?.length === formik.values.couponIds?.length}
                  onChange={() => setIsAllSelected(!isAllSelected)}
                />
                Coupon Name
              </h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Coupons Code</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Discount</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Start Date</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">End Date</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Status</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0 ">Actions</h4>
            </td>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={item?.id || index}>
              <td className="border-bottom p-3 ps-0">
                <div
                  className="d-flex align-items-center gap-2"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBatchIdSelection(item.id);
                  }}
                >
                  <div>
                    <Checkbox
                      title=""
                      id={`coupon-${item?.id || index}`}
                      checked={
                        !!formik.values?.couponIds?.find(
                          (e) => parseInt(e?.id, 10) === parseInt(item.id, 10)
                        )
                      }
                      onChange={() => handleBatchIdSelection(item.id)}
                    />
                  </div>
                  <div>
                    <p className="fs-13px  m-0">{item?.attributes?.name}</p>
                  </div>
                </div>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px  m-0">{item?.attributes?.code}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item?.attributes?.discount}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item?.attributes?.start_date}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px  m-0">{item?.attributes?.end_date}</p>
              </td>
              <td className="px-3 py-0 border-bottom">
                {item?.attributes?.is_enabled ? (
                  <span
                    className="d-inline-block px-2 py-1 rounded fs-12px"
                    style={{ backgroundColor: '#BCF1E0', color: '#0D5C16' }}
                  >
                    Enabled
                  </span>
                ) : (
                  <span
                    className="d-inline-block px-2 py-1 rounded fs-12px"
                    style={{ backgroundColor: '#DBE4E7', color: '#555555' }}
                  >
                    Disabled
                  </span>
                )}
              </td>
              <td className="p-3 border-bottom pe-0">
                <div className="d-flex align-items-center gap-3 ">
                  <div>
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0 "
                      onClick={(e) => {
                        e.preventDefault();
                        setShowModal({
                          isVisible: true,
                          type: 'edit-coupon-modal',
                          id: item?.id,
                        });
                      }}
                    >
                      <a href="/#" className="blue-icon" onClick={(e) => e.preventDefault()}>
                        <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                      </a>
                    </button>
                  </div>
                  <div>
                    <button
                      type="button"
                      id="edit-del-button"
                      className="border-0 bg-transparent p-0"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowModal({
                          isVisible: true,
                          type: 'delete-coupon-modal',
                          id: item?.id,
                        });
                      }}
                    >
                      <a href="/#" className="blue-icon" onClick={(e) => e.preventDefault()}>
                        <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                      </a>
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CouponsTable;
