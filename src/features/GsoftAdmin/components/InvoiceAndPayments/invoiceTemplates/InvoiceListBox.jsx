/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable react/jsx-curly-newline */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Checkbox from '../../Common/Checkbox';
import useStore from '../../../store';
import { UpdateInvoiceTemplatesLists } from '../../../../../common/api-collection/InvoiceTemplates';

function InvoiceListBox({ invoiceId, invoiceData, setToastAction }) {
  const { setEditInvoice } = useStore();
  const [notify, setNotify] = useState({
    email: false,
    sms: false,
  });

  // Initialize checkbox states based on invoiceData for this specific invoice ID
  useEffect(() => {
    setNotify({
      email: invoiceData?.notify_by_mail || false,
      sms: invoiceData?.notify_by_sms || false,
    });
  }, [invoiceData, invoiceId]);

  const handleCheckboxChange = (notifyMethod, checked, itemData) => {
    // Update local state
    const updatedNotify = {
      ...notify,
      [notifyMethod]: checked,
    };
    setNotify(updatedNotify);
    const data = {
      type: 'invoice_templates',
      attributes: {
        id: invoiceId, // Use invoiceId instead of itemData?.id
        name: itemData?.name,
        invoice_sequence_id: invoiceData?.invoice_sequence_id,
        invoice_type: invoiceData?.invoice_type,
        notify_by_sms: notifyMethod === 'sms' ? checked : updatedNotify.sms,
        notify_by_mail: notifyMethod === 'email' ? checked : updatedNotify.email,
        invoice_json: invoiceData?.invoice_json,
        user_id: invoiceData?.user_id,
      },
    };

    UpdateInvoiceTemplatesLists(data, invoiceId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully updated the notification settings',
          type: 'success',
        });
      })
      ?.catch((error) => {
        // Revert local state on error
        setNotify(notify);

        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {});
  };

  return (
    <div className="shadow-1 border mt-4 p-4 rounded mb-3" key={invoiceId}>
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <h4 className="mb-1 fs-14px fw-500">{invoiceData?.name}</h4>
          <p className="fs-13 m-0 mb-3 text-primary">
            Invoice Seq. No: {invoiceData?.invoice_sequence_id}
            <span className="mx-2 d-inline-block">|</span>A/c No: {invoiceData?.user_id}
          </p>
        </div>
        <div
          onClick={() => {
            setEditInvoice({ type: invoiceData?.invoice_type, data: invoiceData, id: invoiceId });
          }}
        >
          <Link
            to={`/gsoft-admin/invoice-and-payments/edit-template-purchase-invoice/${invoiceId}`}
            className="boxed-icon boxed-icon--circle"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            title="Edit Template"
          >
            <img src="/gsoft-admin-invoice-and-payment/pencil-1.svg" alt="edit" />
          </Link>
        </div>
      </div>
      <div className="responsive-table">
        <table width="100%" cellPadding="0" cellSpacing="0">
          <thead>
            <tr>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Description</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">HSN Code</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Quantity</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Rate</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Total</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Discount</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">Taxable</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">SGST</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">CGST</p>
              </th>
              <th className="p-3 border">
                <p className="fs-13px fw-500 m-0">IGST</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr key={invoiceId?.id}>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.description || 'No'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.hsnCode || 'No'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.quantity || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.rate || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.total || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.discount || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.taxable || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.sgst || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.cgst || 'NA'}</p>
              </td>
              <td className="p-3 border border-top-0">
                <p className="fs-13px m-0">{invoiceData?.igst || 'NA'}</p>
              </td>
            </tr>

            <tr>
              <td colSpan="10" className="p-3 border border-top-0">
                <div className="fs-13px d-flex align-items-center gap-3">
                  <span className="fs-13px">Notify Tenant By:</span>
                  <div
                    className="d-flex align-items-center gap-2 px-2 py-1 rounded"
                    style={{ backgroundColor: '#EDE2FF' }}
                  >
                    <Checkbox
                      title="Email"
                      id={`email-${invoiceData?.invoice_type}-${invoiceId}`}
                      checked={notify.email}
                      onChange={(e) => handleCheckboxChange('email', e.target.checked, invoiceData)}
                    />
                  </div>
                  <div
                    className="d-flex align-items-center gap-2 px-2 py-1 rounded"
                    style={{ backgroundColor: '#E0F3FF' }}
                  >
                    <Checkbox
                      title="SMS"
                      id={`sms-${invoiceData?.invoice_type}-${invoiceId}`}
                      checked={notify.sms}
                      onChange={(e) => handleCheckboxChange('sms', e.target.checked, invoiceData)}
                    />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InvoiceListBox;
