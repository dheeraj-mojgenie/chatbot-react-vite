import React from 'react';

function CreditPack({ credit = '', setShow, active = false, packId, formik }) {
  const disabledStyle = {
    width: '28px',
    borderRadius: '50px',
    background: '#AFB5BF',
    height: '16px',
    position: 'relative',
  };

  const activeStyle = {
    width: '28px',
    borderRadius: '50px',
    background: '#645DF6',
    height: '16px',
    position: 'relative',
  };

  const toggleSwitchDisabled = {
    height: '12px',
    width: '12px',
    borderRadius: '50%',
    background: '#fff',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    left: '2.5px',
    transition: 'all ease 0.5s',
  };

  const toggleSwitchEnabled = {
    height: '12px',
    width: '12px',
    borderRadius: '50%',
    background: '#fff',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    left: 'calc(100% - 14px)',
    transition: 'all ease 0.5s',
  };

  const toggleCloseImage = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translateX(-50%) translateY(-50%)',
  };

  return (
    <div className="p-3 rounded creditpack__item__outer" style={{ border: '1px solid #D2D7E1' }}>
      <button
        type="button"
        className="btn btn-primary enable__modal d-none"
        data-bs-toggle="modal"
        data-bs-target="#enable__credit__pack"
      >
        enable__modal
      </button>
      <button
        type="button"
        className="btn btn-primary disable__modal d-none"
        data-bs-toggle="modal"
        data-bs-target="#disable__credit__pack"
      >
        disable__modal
      </button>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <p className="fs-12px m-0">
            <span className="fw-500 fs-14px">₹{credit}</span> Credits
          </p>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div>
            <div>
              <div
                className={`toggle-outer cursor-pointer ${active ? 'active' : ''}`}
                id=""
                style={active ? activeStyle : disabledStyle}
                onClick={() => {
                  setShow({
                    type: active ? 'disable-add-ons' : 'enable-add-ons',
                    isVisible: true,
                    planId: packId,
                    planName: '',
                    status: !active,
                  });
                }}
              >
                <div
                  className="toggle-switch"
                  style={active ? toggleSwitchEnabled : toggleSwitchDisabled}
                >
                  {active ? (
                    <img src="/assets/toggle-check.svg" alt="" style={toggleCloseImage} />
                  ) : (
                    <img src="/bot-admin/toggle-close.svg" alt="" style={toggleCloseImage} />
                  )}
                </div>
              </div>
              <input
                id=""
                type="checkbox"
                checked={active}
                className="d-none custom-checkbox"
                onChange={() => {}}
              />
            </div>
          </div>
          <div>
            <div className="dropdown">
              <img
                src="/assets/3dod-horizondal.svg"
                className="cursor-pointer"
                alt=""
                data-bs-toggle="dropdown"
                aria-expanded="false"
              />
              <ul className="dropdown-menu p-2">
                <li>
                  <span
                    className="dropdown-item px-3 py-2 cursor-pointer"
                    onClick={() => {
                      setShow({
                        type: 'edit-add-ons',
                        isVisible: true,
                        id: packId,
                      });
                      formik.setFieldValue('productIds', [1]);
                      formik.setFieldValue('creditPrice', credit);
                      formik.setFieldValue('isActive', active);
                    }}
                  >
                    Edit
                  </span>
                </li>
                <li>
                  <span
                    className="dropdown-item px-3 py-2 cursor-pointer"
                    onClick={() => {
                      setShow({
                        type: 'delete-add-ons',
                        isVisible: true,
                        planId: packId,
                        planName: credit,
                      });
                    }}
                  >
                    Delete
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreditPack;
