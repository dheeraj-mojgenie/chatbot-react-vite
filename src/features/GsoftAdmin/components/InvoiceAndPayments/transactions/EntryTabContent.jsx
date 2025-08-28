import React from 'react';

function EntryTabContent({ type, setActivePage, setShowModal, data, isLoading }) {
  const filteredEntries = React.useMemo(() => {
    switch (type) {
      case 'auto':
        return data?.filter((item) => item.autoGen === 'Yes');
      case 'manual':
        return data.filter((item) => item.autoGen !== 'Yes');
      case 'removed':
        return data.filter((item) => item.autoGen !== 'Yes');
      case 'all':
      default:
        return data;
    }
  }, [type]);

  return (
    <div>
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <td className="border-bottom p-3 ps-0">
                <h4 className="fs-13px m-0 fw-500">Ledger Id</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Date</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Description</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Tenant Id</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Reference</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Amount</h4>
              </td>
              <td className="border-bottom px-3">
                <h4 className="fs-13px m-0 fw-500">Auto Gen</h4>
              </td>
              <td className="border-bottom px-3 pe-0">
                <h4 className="fs-13px m-0 fw-500">{}</h4>
              </td>
            </tr>
          </thead>
          <tbody>
            {!isLoading &&
              filteredEntries.map((item, index) => (
                <tr key={index}>
                  <td className="p-3 border-bottom ps-0">
                    <a
                      href="#/"
                      type="button"
                      className="fs-13px m-0 color-blue-active"
                      onClick={(e) => {
                        e.preventDefault();
                        setActivePage({
                          isVisible: true,
                          type: 'adv-ledger-details',
                          entriesData: item,
                        });
                      }}
                    >
                      {item.ledgerId}
                    </a>
                  </td>
                  <td className="p-3 border-bottom">
                    <p className="fs-13px m-0">{item.date}</p>
                  </td>
                  <td className="p-3 border-bottom">
                    <p className="fs-13px m-0">{item.description}</p>
                  </td>
                  <td className="p-3 border-bottom">
                    <a
                      href="#/"
                      className="fs-13px m-0 color-blue-active"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      {item.tenantId}
                    </a>
                  </td>
                  <td className="p-3 border-bottom">
                    <p className="fs-13px m-0">{item.reference}</p>
                  </td>
                  <td className="p-3 border-bottom">
                    <p className="fs-13px m-0">{item.amount}</p>
                  </td>
                  <td className="p-3 border-bottom">
                    <p className="fs-13px m-0">{item.autoGen}</p>
                  </td>
                  <td className="p-3 border-bottom pe-0" align="right">
                    <div className="dropdown">
                      <button
                        className="p-0 bg-transparent m-0 border-0"
                        type="button"
                        id="dropdownMenuButton1"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                      </button>
                      <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton1">
                        <li>
                          <button
                            type="button"
                            className="dropdown-item px-3 py-2"
                            onClick={(e) => {
                              e.preventDefault();
                              setActivePage({
                                isVisible: true,
                                type: 'adv-ledger-details',
                                entriesData: item,
                              });
                            }}
                          >
                            View Details
                          </button>
                        </li>
                        {type === 'manual' && (
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                                setShowModal({
                                  isVisible: true,
                                  type: 'adv-remove-ledger-modal',
                                  entriesData: item,
                                });
                              }}
                            >
                              Remove Entry
                            </button>
                          </li>
                        )}
                        <li>
                          <a
                            className="dropdown-item px-3 py-2"
                            href="#/"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                          >
                            Print
                          </a>
                        </li>
                      </ul>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EntryTabContent;
