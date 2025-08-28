import React, { useState, useEffect } from 'react';
import Selectbox from '../../Common/Selectbox';
import Checkbox from '../../Common/Checkbox';
import CustomTextEditor from '../transactions/CustomTextEditor';

const defaultValue = `
<div className="mt-4 remainder-quill">
 <p className="fs-13px mb-2">Hi [Recipient’s first name],</p>
 <p className="fs-13px mb-2">This is a friendly reminder that we haven’t received payment for Invoice [Invoice Number]. The payment was due on [Due Date]. We’re not aware of any outstanding issues or reasons for non-payment, so we would like to respectfully ask you to make payment as soon as possible.
    Please let us know when we can expect to receive payment for this Invoice. If you have any queries, don’t hesitate to let us know. You can find the original Invoice attached.
    Best regards Gsoft account team</p>
 <p className="fs-13px mb-2">Best Regards,</p>
 <p className="fs-13px mb-2">Gsoft account team</p>
</div>
`;

function TnxSendRemainderMailModal({ show, onClose, paymentDetails, setShowModal }) {
  const [reminderType, setReminderType] = useState({
    id: 1,
    value: 'friendly-remainder',
    label: 'Friendly Remainder',
  });
  const [subject, setSubject] = useState('[Company Name] – Overdue Payment – [Invoice Number]');
  const [mailBody, setMailBody] = useState(defaultValue);
  const [autoSend, setAutoSend] = useState(false);

  useEffect(() => {
    if (paymentDetails) {
      const companyName = paymentDetails.companyName || '[Company Name]';
      const invoiceNumber = paymentDetails.invoiceNumber || '[Invoice Number]';
      setSubject(`${companyName} – Overdue Payment – ${invoiceNumber}`);
    }
  }, [paymentDetails]);

  useEffect(() => {
    if (reminderType && paymentDetails) {
      let template = '';
      const customerName = paymentDetails.customerName || '[Customer Name]';
      const invoiceNumber = paymentDetails.invoiceNumber || '[Invoice Number]';
      const amount = paymentDetails.amount ? `$${paymentDetails.amount}` : '[Amount]';
      const dueDate = paymentDetails.dueDate || '[Due Date]';
      switch (reminderType.value) {
        case 'friendly-remainder':
          template = `Dear ${customerName},\n\nI hope this email finds you well. We'd like to remind you that invoice #${invoiceNumber} for ${amount} was due on ${dueDate}. If you've already sent your payment, please disregard this notice.\n\nIf you have any questions or need assistance, please don't hesitate to contact us.\n\nThank you for your prompt attention to this matter.\n\nBest regards,\n[Your Name]\n[Company Name]`;
          break;
        case 'formal-reminder':
          template = `Dear ${customerName},\n\nThis is a formal reminder that invoice #${invoiceNumber} for ${amount} is now overdue. The payment was due on ${dueDate}.\n\nPlease process this payment as soon as possible. If you have any concerns about the invoice, please contact us immediately.\n\nThank you for your cooperation.\n\nSincerely,\n[Your Name]\n[Company Name]`;
          break;
        case 'latefees-penalties':
          template = `Dear ${customerName},\n\nYour invoice #${invoiceNumber} for ${amount} remains unpaid since ${dueDate}. As per our terms, late fees of 2% per month will now be applied to your outstanding balance.\n\nPlease remit payment immediately to avoid additional charges.\n\nSincerely,\n[Your Name]\n[Company Name]`;
          break;
        case 'final-demand-letter':
          template = `Dear ${customerName},\n\nThis is our final notice regarding invoice #${invoiceNumber} for ${amount} that was due on ${dueDate}.\n\nDespite previous reminders, we have not received your payment. Please settle this outstanding amount within 7 days to avoid further action.\n\nSincerely,\n[Your Name]\n[Company Name]`;
          break;
        case 'legal-mail':
          template = `Dear ${customerName},\n\nThis letter serves as formal notice that invoice #${invoiceNumber} for ${amount} due on ${dueDate} remains unpaid despite multiple reminders.\n\nIf full payment is not received within 5 business days, we will have no choice but to pursue legal remedies to recover the amount owed, which may include additional costs and interest.\n\nPlease contact us immediately to resolve this matter.\n\nSincerely,\n[Your Name]\n[Legal Department]\n[Company Name]`;
          break;
        default:
          template = '';
      }
      setMailBody(template);
    }
  }, [reminderType, paymentDetails]);

  const handleSend = () => {
    setShowModal({
      isVisible: true,
      type: 'txn-send-remainder-modal',
      formData: {
        reminderType: reminderType.value,
        subject,
        mailBody,
        autoSend,
        paymentId: paymentDetails?.id,
      },
    });
  };

  return (
    <>
      <div className={`modal fade ${show ? 'show' : ''}`} style={{ display: show ? 'block' : '' }}>
        <div className="modal-dialog mx-auto" style={{ maxWidth: '990px', width: '100%' }}>
          <div className="modal-content border shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h4 className="m-0 fs-16px fw-500">Send Remainder Mail </h4>
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="row">
                <div className="col-6 mb-4">
                  <label htmlFor="" className="fs-13px mb-2">
                    Remainder Type
                  </label>
                  <Selectbox
                    options={[
                      { id: 1, value: 'friendly-remainder', label: 'Friendly Remainder' },
                      { id: 2, value: 'formal-reminder', label: 'Formal Reminder' },
                      { id: 3, value: 'latefees-penalties', label: 'Late Fees/Penalties' },
                      { id: 4, value: 'final-demand-letter', label: 'Final Demand Letter' },
                      { id: 5, value: 'legal-mail', label: 'Legal Mail' },
                    ]}
                    selected={reminderType}
                    onSelect={(option) => setReminderType(option)}
                  />
                </div>

                <div className="col-12 mb-4">
                  <label htmlFor="" className="fs-13px mb-2">
                    Subject
                  </label>
                  <input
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
                    <CustomTextEditor
                      initialValue={mailBody}
                      onChange={(content) => setMailBody(content)}
                    />
                  </div>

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
                          title="Auto send email if overdue days greater than 14 days and less than 20 days"
                          id="mail-popup-checkbox"
                          onClick={() => setAutoSend(!autoSend)}
                          checked={autoSend}
                          onChange={() => {}}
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

export default TnxSendRemainderMailModal;
