import React from 'react';
import { Link } from 'react-router-dom';
import '../../../../../styles/scss/components/voice-blaster-stepper.scss';
import ToastCustom from '../../../../CommVoiceAdmin/components/call-back-list/ToastCustom';

function ActiveBadge() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#D6DCF9',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#364887',
        textAlign: 'center',
      }}
    >
      Active
    </p>
  );
}

function InActiveBadge() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#D6DCF9',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#364887',
        textAlign: 'center',
      }}
    >
      Inactive
    </p>
  );
}

function Progress() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#FFE9BD',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#D27E00',
        textAlign: 'center',
      }}
    >
      In Progress
    </p>
  );
}

function Completed() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#9FD2C0',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#006C38',
        textAlign: 'center',
      }}
    >
      Completed
    </p>
  );
}

function Failed() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#F9D6D6',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#E41C1C',
        textAlign: 'center',
      }}
    >
      Failed
    </p>
  );
}

function Archived() {
  return (
    <p
      className="m-0 fs-13px"
      style={{
        background: '#D6DCF9',
        padding: '2px 10px',
        borderRadius: '3px',
        color: '#364887',
        textAlign: 'center',
      }}
    >
      Archived
    </p>
  );
}
function VoiceListItem({
  itemKey,
  chart,
  title,
  type,
  setShowModal,
  show,
  createdAt,
  status,
  submitBtn,
}) {
  const activateHandler = () => {
    setShowModal({ isVisible: true, type: 'activate-Modal', title, id: parseInt(itemKey, 10) });
  };
  const deactivateHandler = () => {
    setShowModal({ isVisible: true, type: 'deactivate-Modal', title, id: parseInt(itemKey, 10) });
  };
  const duplicateHandler = () => {
    setShowModal({ isVisible: true, type: 'duplicate-Modal', title, id: parseInt(itemKey, 10) });
  };
  const archiveHandler = () => {
    setShowModal({ isVisible: true, type: 'archive-Modal', title, id: parseInt(itemKey, 10) });
  };

  const analysisHandler = () => {
    setShowModal({ isVisible: true, type: 'Analysis-Modal', title });
  };
  const deleteHandler = () => {
    setShowModal({ isVisible: true, type: 'delete-Modal', title, id: parseInt(itemKey, 10) });
  };
  const unArchiveHandler = (id) => {
    submitBtn(id);
  };

  return (
    <div className="mt-2" key={itemKey}>
      <div
        className="p-3 rounded-2 voice-list-item bg-titan-water-hover"
        style={{
          boxShadow: ' 0px 3px 3px 0px rgba(64, 78, 94, 0.10), 0px 1px 5px 0px rgba(0, 0, 0, 0.25)',
        }}
      >
        <div className="row align-items-md-center">
          <div className="col-md-3 mb-md-0 mb-3">
            <div className="d-flex align-items-center gap-3">
              <div>
                <img src="/campaign/predictive-dailing-icon.svg" alt="" />
              </div>
              <div>
                <p className="fs-13px fw-normal m-0">
                  <Link className="text-primary" to={`campaign-detailed/${show?.type}`}>
                    {title}
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-md-0 mb-3">
            <div className="d-flex align-items-center gap-5">
              {/* <div>
                            <span>Type: </span>
                            <span><strong>Transactional</strong></span>
                        </div> */}
              <div>
                <span>Start on: </span>
                <span>{createdAt}</span>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="d-flex align-items-end gap-3 justify-content-md-end justify-content-between">
              <div>
                {type?.active && <ActiveBadge />}
                {status === 'in progress' && <Progress />}
                {status === 'completed' && <Completed />}
                {status === 'failed' && <Failed />}
                {type?.inactive && <InActiveBadge />}
                {type?.archived && <Archived />}
              </div>
              {chart ? (
                <div className="cursor-pointer" onClick={analysisHandler}>
                  <img src="/campaign/column-chart.svg" alt="" />
                </div>
              ) : (
                ''
              )}
              <div className="cursor-pointer">
                <div className="dropdown">
                  <a
                    className=""
                    href="#/"
                    role="button"
                    id="dropdownMenuLink"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img src="/campaign/3dots.svg" alt="" />
                  </a>

                  {type?.active && (
                    <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          //   data-bs-toggle="modal"
                          //   data-bs-target="#DeactivateCampaignModal"
                          onClick={(e) => {
                            e.preventDefault();
                            deactivateHandler();
                          }}
                        >
                          Deactivate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`start-voice-blast/${show?.type}/${itemKey}`}
                        >
                          Edit
                        </Link>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          id="archive"
                          onClick={(e) => {
                            e.preventDefault();
                            archiveHandler();
                          }}
                        >
                          Archive
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          id="duplicate"
                          onClick={(e) => {
                            e.preventDefault();
                            duplicateHandler();
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          id="delete"
                          onClick={(e) => {
                            e.preventDefault();
                            deleteHandler();
                          }}
                        >
                          Delete
                        </a>
                      </li>
                    </ul>
                  )}
                  {type?.inactive && (
                    <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          //   data-bs-toggle="modal"
                          //   data-bs-target="#ActivateCampaignModal"
                          onClick={activateHandler}
                        >
                          Activate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`start-voice-blast/${show?.type}`}
                        >
                          Edit
                        </Link>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            archiveHandler();
                          }}
                        >
                          Archive
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            duplicateHandler();
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={deleteHandler}
                        >
                          Delete
                        </a>
                      </li>
                    </ul>
                  )}
                  {status === 'in progress' && (
                    <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          //   data-bs-toggle="modal"
                          //   data-bs-target="#DeactivateCampaignModal"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          Deactivate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            duplicateHandler();
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                    </ul>
                  )}
                  {type?.archived && (
                    <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          id="unarchive-btn"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            unArchiveHandler(parseInt(itemKey, 10));
                          }}
                        >
                          Unarchive
                        </a>
                      </li>
                    </ul>
                  )}
                  {status === 'completed' && (
                    <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          //   data-bs-toggle="modal"
                          //   data-bs-target="#ActivateCampaignModal"
                          onClick={activateHandler}
                        >
                          Activate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`start-voice-blast/${show?.type}`}
                        >
                          Edit
                        </Link>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            archiveHandler();
                          }}
                        >
                          Archive
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            duplicateHandler();
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={deleteHandler}
                        >
                          Delete
                        </a>
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastCustom id="deactivate-toast" btnId="deactivate-toast-btn">
        List has been deactivated successfully
      </ToastCustom>
      <ToastCustom id="activate-toast" btnId="activate-toast-btn">
        List has been activated successfully
      </ToastCustom>
      <ToastCustom id="archive-toast" btnId="archive">
        Campaign archived successfully
      </ToastCustom>
      <ToastCustom id="duplicate-toast" btnId="duplicate">
        List has been duplicated successfully
      </ToastCustom>
      <ToastCustom id="delete-toast" btnId="delete">
        List has been activated successfully
      </ToastCustom>

      {/* <DeactivateCampaign /> */}
      {/* <ActivateCampaign /> */}
    </div>
  );
}

export default VoiceListItem;
