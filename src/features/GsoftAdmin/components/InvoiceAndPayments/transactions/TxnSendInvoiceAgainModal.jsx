import React, { useState, useEffect } from 'react';
import Checkbox from '../../Common/Checkbox';
import CustomTextEditor from './CustomTextEditor';

const defaultValue = `
<div class="mt-4 remainder-quill">
  <p class="fs-13px mb-2">Dear [Recipient Name],</p>
  <p class="fs-13px mb-0">Please find attached invoice number [Invoice Number] for [Project Name/Service Description], which was originally sent to [Original Recipient Name].</p>
  <p class="fs-13px mb-0">Total Amount Due: [Amount]</p>
  <p class="fs-13px mb-2">Due Date: [Date]</p>
  <p class="fs-13px mb-0">Please contact [Your Name] if you have any questions regarding this invoice.</p>
  <p class="fs-13px mb-0">Sincerely</p>
  <p class="fs-13px mb-0">[Your Name]</p>
  <p class="fs-13px mb-2">[Your Company Name]</p>
  <p class="fs-13px mb-0">Best regards </p>
  <p class="fs-13px mb-0 fw-500">Gsoft account team</p>
</div>
`;

function TxnSendInvoiceAgainModal({ show, onClose, invoiceDetails, setShowModal }) {
  const [subject, setSubject] = useState('[Company Name] – Overdue Payment – [Invoice Number]');
  const [emailBody, setEmailBody] = useState(defaultValue);
  const [autoSendEnabled, setAutoSendEnabled] = useState(false);

  useEffect(() => {
    if (invoiceDetails) {
      const companyName = invoiceDetails.companyName || 'Company Name';
      const invoiceNumber = invoiceDetails.invoiceNumber || 'Invoice Number';
      setSubject(`${companyName} – Overdue Payment – ${invoiceNumber}`);
    }
  }, [invoiceDetails]);

  const handleEmailBodyChange = (content) => {
    setEmailBody(content);
  };

  const handleCheckboxChange = (e) => {
    setAutoSendEnabled(e.target.checked);
  };

  const handleSend = (e) => {
    e.preventDefault();
    setShowModal({
      isVisible: true,
      type: 'txn-send-remainder-modal',
      formData: {
        subject,
        emailBody,
        invoiceDetails,
        autoSendEnabled,
        timestamp: new Date().toISOString(),
      },
    });
  };

  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : 'hiding'}`}
        style={{ display: show ? 'block' : '' }}
      >
        <div className="modal-dialog mx-auto" style={{ maxWidth: '990px', width: '100%' }}>
          <div className="modal-content border shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h4 className="m-0 fs-16px fw-500">Send Invoice</h4>
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="row">
                <div className="col-12 mb-4">
                  <label htmlFor="invoice-subject" className="fs-13px mb-2">
                    Subject
                  </label>
                  <input
                    id="invoice-subject"
                    type="text"
                    className="form-control bg-white"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="" className="fs-13px mb-2">
                    Mail Body
                  </label>
                  <div>
                    <CustomTextEditor initialValue={emailBody} onChange={handleEmailBodyChange} />
                  </div>
                </div>

                {/* PDF Invoice File Viewer */}
                {invoiceDetails?.fileUrl ? (
                  <div className="col-lg-12 mt-3">
                    <div className="p-2 rounded border shadow-1">
                      <div className="d-flex align-items-center gap-4">
                        <div>
                          <a
                            href={invoiceDetails.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button__blue"
                          >
                            <img
                              src="/gsoft-admin-invoice-and-payment/inv-icn.svg"
                              alt="Invoice Icon"
                            />
                          </a>
                        </div>
                        <div>
                          <p className="m-0 fs-12px">
                            {invoiceDetails.fileName || 'Invoice - Unknown.pdf'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="col-lg-12 mt-3">
                    <div className="p-2 rounded border shadow-1 bg-light text-muted">
                      <p className="m-0 fs-12px">No invoice file attached.</p>
                    </div>
                  </div>
                )}

                <div className="col-12">
                  <div className="mt-4 d-flex flex-md-row flex-column flex-d gap-md-5 gap-3 align-items-center flex-column-reverse">
                    <div className="d-flex gap-3">
                      <button type="button" className="button__black" onClick={handleSend}>
                        Send
                      </button>
                      <button type="button" className="button__white" onClick={onClose}>
                        Cancel
                      </button>
                    </div>
                    <div className="d-flex justify-content-center">
                      <div>
                        <Checkbox
                          id="mail-popup-checkbox"
                          title="Auto send email if overdue days greater than 14 days and less than 20 days"
                          checked={autoSendEnabled}
                          onChange={handleCheckboxChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default TxnSendInvoiceAgainModal;
