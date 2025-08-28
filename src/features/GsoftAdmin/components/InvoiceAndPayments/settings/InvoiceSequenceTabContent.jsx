import React from 'react';

const defaultSequences = [
  {
    type: 'invoice_sequences',
    id: '1',
    attributes: {
      prefix: 'INO/',
      invoice_sequence: '62316',
      type: 'Purchase Invoice',
      is_default: 1,
      created_at: '2025-05-10T06:45:54.000000Z',
      updated_at: '2025-06-05T08:09:04.000000Z',
      deleted_at: null,
    },
  },
  {
    type: 'invoice_sequences',
    id: '1',
    attributes: {
      prefix: 'CUN/',
      invoice_sequence: '2342',
      type: 'Usage Invoice',
      is_default: 1,
      created_at: '2025-05-10T06:45:54.000000Z',
      updated_at: '2025-06-05T08:09:04.000000Z',
      deleted_at: null,
    },
  },
];

function InvoiceSequenceTabContent({ setShowModal, invoiceSequences }) {
  const renderTable = (sequences) => (
    <table width="100%" style={{ tableLayout: 'fixed' }}>
      <thead>
        <tr>
          <th className="fs-13px fw-500 p-3 border-bottom ps-0">Prefix</th>
          <th className="fs-13px fw-500 p-3 border-bottom">Invoice Type</th>
          <th className="fs-13px fw-500 p-3 border-bottom">Next Number</th>
        </tr>
      </thead>
      <tbody>
        {sequences?.map((item, index) => (
          <tr key={index}>
            <td className="fs-13px p-3 border-bottom ps-0">{item?.attributes?.prefix}</td>
            <td className="fs-13px p-3 border-bottom">{item?.attributes?.type}</td>
            <td className="fs-13px p-3 border-bottom">{item?.attributes?.invoice_sequence}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div>
      <h4 className="mb-3 fs-14px fw-500">Invoice Sequences</h4>
      <div className="border shadow-1 rounded p-4 mb-4">
        <h4 className="fs-14px fw-500 mb-3">Default Sequence for Invoice</h4>
        {renderTable(defaultSequences)}
      </div>
      <div className="border shadow-1 rounded p-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3 position-relative">
          <h4 className="fs-14px fw-500">Custom Sequence for Invoice</h4>
          <button
            type="button"
            className="button__black position-absolute"
            style={{ right: '0px', top: '0px' }}
            onClick={(e) => {
              e.preventDefault();
              setShowModal({
                isVisible: true,
                type: 'sequence-add-fund-modal',
              });
            }}
          >
            Create
          </button>
        </div>
        {renderTable(invoiceSequences?.data)}
      </div>
    </div>
  );
}

export default InvoiceSequenceTabContent;
