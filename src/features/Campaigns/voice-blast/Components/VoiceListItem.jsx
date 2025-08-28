import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// function ActiveBadge() {
//   return (
//     <p
//       className="m-0 fs-13px"
//       style={{
//         background: '#D6DCF9',
//         padding: '2px 10px',
//         borderRadius: '3px',
//         color: '#364887',
//         textAlign: 'center',
//       }}
//     >
//       Active
//     </p>
//   );
// }

// function InActiveBadge() {
//   return (
//     <p
//       className="m-0 fs-13px"
//       style={{
//         background: '#D6DCF9',
//         padding: '2px 10px',
//         borderRadius: '3px',
//         color: '#364887',
//         textAlign: 'center',
//       }}
//     >
//       Inactive
//     </p>
//   );
// }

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

function Published() {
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
      Published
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
  filterKey,
  createdAt,
  status,
  submitBtn,
}) {
  const [isDropdown, setIsDropdown] = useState(false);
  const selectboxRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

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
    setShowModal({
      isVisible: true,
      type: 'Analysis-Modal',
      title,
      list: filterKey,
      id: parseInt(itemKey, 10),
    });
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
                  <Link
                    className="text-primary"
                    to={`/campaigns/voice-blast/campaign-detailed/${filterKey}/${itemKey}`}
                  >
                    {title}
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-md-0 mb-3">
            <div className="d-flex align-items-center gap-5">
              <div>
                <span>Start on: </span>
                <span>{createdAt}</span>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="d-flex align-items-end gap-3 justify-content-md-end justify-content-between">
              <div>
                {status === 'published' && <Published />}
                {status === 'in progress' && <Progress />}
                {status === 'completed' && <Completed />}
                {status === 'failed' && <Failed />}
                {/* {type?.active && <ActiveBadge />} */}
                {/* {type?.inactive && <InActiveBadge />} */}
                {type?.archived && <Archived />}
              </div>
              {!type?.archived && chart ? (
                <div className="cursor-pointer" onClick={analysisHandler}>
                  <img className="campaign__graph__icon" src="/campaign/column-chart.svg" alt="" />
                </div>
              ) : (
                ''
              )}
              <div className="cursor-pointer">
                <div className="dropdown" ref={selectboxRef}>
                  <a
                    href="#/"
                    role="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsDropdown(!isDropdown);
                    }}
                  >
                    <img src="/campaign/3dots.svg" alt="" />
                  </a>

                  {type?.active && (
                    <ul
                      className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                      style={{ position: 'absolute', right: '0' }}
                    >
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            deactivateHandler();
                            setIsDropdown(false);
                          }}
                        >
                          Deactivate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`/campaigns/start-voice-blast/${filterKey}/${itemKey}`}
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
                            setIsDropdown(false);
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
                            setIsDropdown(false);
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
                            setIsDropdown(false);
                          }}
                        >
                          Delete
                        </a>
                      </li>
                    </ul>
                  )}

                  {type?.inactive && (
                    <ul
                      className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                      style={{ position: 'absolute', right: '0' }}
                    >
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            activateHandler();
                            setIsDropdown(false);
                          }}
                        >
                          Activate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`/campaigns/start-voice-blast/${filterKey}/${itemKey}`}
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
                            setIsDropdown(false);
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
                            setIsDropdown(false);
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            deleteHandler();
                            setIsDropdown(false);
                          }}
                        >
                          Delete
                        </a>
                      </li>
                    </ul>
                  )}

                  {status === 'in progress' && (
                    <ul
                      className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                      style={{ position: 'absolute', right: '0' }}
                    >
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsDropdown(false);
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
                            setIsDropdown(false);
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                    </ul>
                  )}

                  {type?.archived && (
                    <ul
                      className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                      style={{ position: 'absolute', right: '0' }}
                    >
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          id="unarchive-btn"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            unArchiveHandler(parseInt(itemKey, 10));
                            setIsDropdown(false);
                          }}
                        >
                          Unarchive
                        </a>
                      </li>
                    </ul>
                  )}

                  {status === 'completed' && (
                    <ul
                      className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                      style={{ position: 'absolute', right: '0' }}
                    >
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            activateHandler();
                            setIsDropdown(false);
                          }}
                        >
                          Activate
                        </a>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item bg-seaShell-hover p-2"
                          to={`/campaigns/start-voice-blast/${filterKey}/${itemKey}`}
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
                            setIsDropdown(false);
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
                            setIsDropdown(false);
                          }}
                        >
                          Duplicate
                        </a>
                      </li>
                      <li>
                        <a
                          className="dropdown-item bg-seaShell-hover p-2"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            deleteHandler();
                            setIsDropdown(false);
                          }}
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
    </div>
  );
}

export default VoiceListItem;
