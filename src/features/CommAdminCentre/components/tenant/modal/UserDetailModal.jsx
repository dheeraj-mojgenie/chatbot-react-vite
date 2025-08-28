/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
/* eslint-disable max-len */
import React from 'react';
import moment from 'moment';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

function UserDetailModal({ isVisible, onClose, userDetail, productIds = [1] }) {
  const selectedProductIds = React.useMemo(() => {
    if (!productIds || productIds?.length === 0) return [];
    return productIds
      ?.map((p) => {
        if (typeof p === 'object' && p.id) {
          return parseInt(p.id, 10);
        }
        return parseInt(p, 10);
      })
      ?.filter((id) => !Number.isNaN(id));
  }, [productIds]);

  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="user-detail-modal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '830px', width: '100%' }}>
          <div className="modal-content border-0 shadow">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div className="d-flex gap-3">
                  <div>
                    <img src="/tenant/user-detail-dp.svg" alt="" />
                  </div>
                  <div>
                    <h4 className="fs-15px fw-500 mb-1">{userDetail?.first_name || '___'}</h4>
                    <p className="m-0 fs-14px text-secondary">{userDetail?.user_id || '___'}</p>
                  </div>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div className="p-4 rounded-2 mt-3 " style={{ border: '1px solid #0000002E' }}>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        First Name
                      </label>
                      <p className="m-0 fs-13px">{userDetail?.first_name || '___'}</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Last Name
                      </label>
                      <p className="m-0 fs-13px">{userDetail?.last_name || '___'}</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Email
                      </label>
                      <p className="m-0 fs-13px">{userDetail?.email}</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Tenant
                      </label>
                      <a href="#/" className="m-0 fs-13px color-blue-active">
                        {userDetail?.organization?.name || '___'}
                      </a>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        User Type
                      </label>
                      <p className="m-0 fs-13px">
                        {userDetail?.roles_without_organization[0]
                          ? userDetail?.roles_without_organization[0]?.name
                          : '___'}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Phone Number
                      </label>
                      <p className="m-0 fs-13px">{userDetail?.phone || '___'}</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Created On
                      </label>
                      <p className="m-0 fs-13px">
                        {moment(userDetail?.created_at).format('DD/MM/YYYY') || '___'}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label htmlFor="" className="mb-2 fs-13px text-secondary d-block">
                        Products Assigned
                      </label>
                      <div className="d-flex flex-wrap gap-2">
                        {selectedProductIds.length > 0 ? (
                          PRODUCTS.filter((product) => selectedProductIds.includes(product.id)).map(
                            (product) => (
                              <span
                                key={product.id}
                                className="rounded p-2 d-inline-block fs-13px"
                                style={{ backgroundColor: '#E9F1FE' }}
                              >
                                {product.name}
                              </span>
                            )
                          )
                        ) : (
                          <span className="text-muted fs-13px">___ </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <button type="button" className="button__black" onClick={onClose}>
                  ok
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default UserDetailModal;
