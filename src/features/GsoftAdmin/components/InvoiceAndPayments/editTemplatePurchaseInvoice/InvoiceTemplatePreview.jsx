/* eslint-disable function-paren-newline */
/* eslint-disable max-len */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import useStore from '../../../store';
import EditLogoModal from '../modals/EditLogoModal';
import EditAddressModal from '../modals/EditAddressModal';
import {
  InvoiceAddressList,
  UpdateInvoiceAddress,
} from '../../../../../common/api-collection/InvoiceTemplates';
import { invoiceItemsData, tenantDetailsData } from '../../../data';

function InvoiceTemplatePreview({
  activeMobilePreview,
  updateColumn,
  updateFooterPattern,
  customInvoiceStyles = { font_family: 'Poppins', font_size: '13' },
  setToastAction,
}) {
  const { editInvoice } = useStore();
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [companyInfo, setCompanyInfo] = useState([]);
  const [companyInfoId, setCompanyInfoId] = useState([]);
  const [isUpdate, setIsUpdate] = useState(false);

  useEffect(() => {
    InvoiceAddressList()
      ?.then((response) => {
        setCompanyInfo(response?.data?.attributes);
        setCompanyInfoId(response?.data?.id);
      })
      ?.catch((error) => {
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
  }, [editInvoice?.id, editInvoice?.data]);

  const handleUpdateAddress = (formik, isAddress) => {
    setIsUpdate(false);
    const addressesData = {
      type: 'addresses',
      attributes: {
        id: parseInt(companyInfoId, 10),
        company_name: 'Acme Corporation',
        provider_address: formik?.values?.provider_address1,
        country: formik?.values?.country,
        phone: formik?.values?.tel,
        email: formik?.values?.email,
        gstin_no: formik?.values?.gstn,
        pan_no: formik?.values?.pan,
      },
    };
    const logoData = {
      type: 'addresses',
      attributes: {
        id: parseInt(companyInfoId, 10),
        address_image: formik?.values?.logo_url,
      },
    };
    const data = isAddress ? addressesData : logoData;
    UpdateInvoiceAddress(data, parseInt(companyInfoId, 10))
      ?.then(() => {
        setShowModal({ isVisible: false, type: '' });
        setIsUpdate(true);
        setToastAction({
          isVisible: true,
          message: `Successfully ${isAddress ? 'Edited Address' : 'Edited Logo'}`,
          type: 'success',
        });
      })
      ?.catch((error) => {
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
      ?.finally(() => {
        setIsUpdate(false);
      });
  };

  const textStyle = {
    fontFamily: customInvoiceStyles?.font_family,
    fontSize: `${customInvoiceStyles?.font_size}px`,
  };
  const labelStyle = { ...textStyle, fontWeight: 'bold' };

  const validate = (values) => {
    const errors = {};
    if (showModal.type === 'edit-address-modal') {
      if (!values.provider_name || !values.provider_name.trim()) {
        errors.provider_name = 'Provider name is required';
      }
      if (!values.email || !values.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
        errors.email = 'Invalid email format';
      }
      if (!values.tel || !values.tel.toString().trim()) {
        errors.tel = 'Phone number is required';
      } else if (
        !/^\+?\d{1,3}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
          values.tel.toString()
        )
      ) {
        errors.tel = 'Invalid phone number format';
      }
      if (!values.provider_address1 || !values.provider_address1.trim()) {
        errors.provider_address1 = 'Provider Address Line 1 is required';
      }
      if (!values.provider_address2 || !values.provider_address2.trim()) {
        errors.provider_address2 = 'Provider Address Line 2 is required';
      }
      if (!values.country || values.country === 'select' || values.country === '') {
        errors.country = 'Country is required';
      }
      if (!values.state || values.state === 'select' || values.state === '') {
        errors.state = 'State is required';
      }
      if (!values.city || values.city === 'select' || values.city === '') {
        errors.city = 'City is required';
      }
      if (!values.pin_code || !values.pin_code.toString().trim()) {
        errors.pin_code = 'Pin code is required';
      } else if (!/^\d{6}$/.test(values.pin_code.toString())) {
        errors.pin_code = 'Pin code must be 6 digits';
      }
      if (!values.gstn || !values.gstn.trim()) {
        errors.gstn = 'GST number is required';
      } else if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(values.gstn)) {
        errors.gstn = 'Invalid GST number format';
      }
      if (!values.pan || !values.pan.trim()) {
        errors.pan = 'PAN number is required';
      } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(values.pan)) {
        errors.pan = 'Invalid PAN number format';
      }
    } else if (showModal.type === 'edit-logo-modal') {
      if (!values.logo_url || !values.logo_url.trim()) {
        errors.logo_url = 'Logo URL is required';
      }
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      provider_name: '',
      email: '',
      tel: null,
      provider_address1: '',
      provider_address2: '',
      country: '',
      state: '',
      city: '',
      pin_code: null,
      gstn: '',
      pan: '',
      logo_url: '',
      logo_preview: '',
    },
    validate,
    onSubmit: (values) => {
      const isAddressModal = showModal.type === 'edit-address-modal';
      const updatedInfo = isAddressModal
        ? { ...companyInfo, ...values }
        : { ...companyInfo, logo_url: values.logo_url };
      setCompanyInfo(updatedInfo);
      handleUpdateAddress(formik, isAddressModal);
    },
  });

  const openEditModal = (type) => {
    const fieldMappings = {
      'edit-address-modal': {
        provider_name: companyInfo?.provider_name || '',
        email: companyInfo?.email || '',
        tel: companyInfo?.phone || '',
        provider_address1: companyInfo?.provider_address || '',
        provider_address2: companyInfo?.provider_address2 || '',
        country: companyInfo?.country || '',
        state: companyInfo?.state || '',
        city: companyInfo?.city || '',
        pin_code: companyInfo?.pin_code ? parseInt(companyInfo.pin_code, 10) : '',
        gstn: companyInfo?.gstin_no || '',
        pan: companyInfo?.pan_no || '',
      },
      'edit-logo-modal': {
        logo_url: companyInfo?.logo_url || '',
      },
    };
    if (fieldMappings[type]) {
      formik.resetForm();
      Object.entries(fieldMappings[type]).forEach(([field, value]) => {
        formik.setFieldValue(field, value);
      });
    }
    setShowModal({ isVisible: true, type });
  };

  const renderTableColumn = (column, item, key) => {
    if (!column.checked) return null;
    const columnData = {
      description: item.description,
      hsn_code: item.hsn_code,
      quantity: item.quantity,
      rate: item.rate,
      total: item.total,
      discount: item.discount,
      taxable: item.taxable,
      sgst: item.sgst,
      cgst: item.cgst,
      igst: item.igst,
    }[column.id];
    if (columnData === undefined) return null;
    return (
      <td key={key} className="p-3 border border-top-0" style={textStyle}>
        <p className="fs-13px m-0" style={textStyle}>
          <span style={textStyle}>{columnData}</span>
        </p>
      </td>
    );
  };

  return (
    <>
      <div className={` ${activeMobilePreview ? '' : 'd-none'} col-lg-9 d-lg-block`} id="content">
        <div
          className="p-4 bg-white rounded shadow-1 scroll-custom mt-3 invoice-template-wrap"
          style={{
            height: 'calc(100vh - 207px)',
            backgroundImage: `url(${
              updateFooterPattern?.imgSrc || '/gsoft-admin-invoice-and-payment/invoice-footer.svg'
            })`,
            backgroundSize: 'contain',
            backgroundPosition: 'bottom',
            backgroundRepeat: 'no-repeat',
            fontFamily: customInvoiceStyles?.font_family,
            fontSize: `${customInvoiceStyles?.font_size}px`,
          }}
        >
          <div className="row align-items-center">
            <div className="col-lg-3 mb-2">
              <div className="d-flex align-items-top gap-3">
                <div className="mx-lg-0 mx-auto">
                  <div
                    className="rounded p-3 d-flex flex-column justify-content-center align-items-center edit-template-invoice-logo"
                    style={{
                      width: '110px',
                      height: '110px',
                      border: '1px dashed #5F678491',
                      background: '#F8F8F8',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      className="img-fluid"
                      src={
                        formik?.values?.logo_preview ||
                        companyInfo?.address_media_url ||
                        '/gsoft-admin-invoice-and-payment/gsoft-logo.svg'
                      }
                      alt="logo"
                      style={{ minHeight: '70px', maxHeight: '70px', objectFit: 'contain' }}
                    />
                    <a
                      href="#/"
                      className="d-inline-block mt-2 color-blue-active fs-13px"
                      onClick={(e) => {
                        e.preventDefault();
                        openEditModal('edit-logo-modal');
                      }}
                      style={textStyle}
                    >
                      <img src="/gsoft-admin-invoice-and-payment/edit-blue.svg" alt="" /> Edit Logo
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-3">
              <div>
                <h4 className="fw-bolder fs-17px mb-1 text-center" style={textStyle}>
                  <span
                    style={{
                      fontFamily: textStyle?.fontFamily,
                      fontSize: `${parseFloat(textStyle?.fontSize) + 4}px`,
                    }}
                  >
                    {companyInfo?.company_name || 'Company Name'}
                  </span>
                </h4>

                <p className="fs-13px m-0 text-center" style={textStyle}>
                  <span className="fw-bold" style={textStyle}>
                    Provider address:
                  </span>{' '}
                  <span style={textStyle}>
                    {[
                      companyInfo?.provider_address || '_',
                      companyInfo?.provider_address2,
                      companyInfo?.city || '_',
                      companyInfo?.state || '_',
                      companyInfo?.country || '_',
                      companyInfo?.pin_code ? `- ${companyInfo.pin_code}` : '_',
                    ]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                  <span className="fw-500" style={textStyle}>
                    {' '}
                    Tel:
                  </span>{' '}
                  <span style={textStyle}>{companyInfo?.phone || '_'},</span>
                  <span className="fw-500" style={textStyle}>
                    {' '}
                    Email:
                  </span>{' '}
                  <span style={textStyle}>{companyInfo?.email || '_'},</span>{' '}
                  <span className="fw-500" style={textStyle}>
                    GSTN No:
                  </span>{' '}
                  <span style={textStyle}>{companyInfo?.gstin_no || '_'},</span>
                  <span className="fw-500" style={textStyle}>
                    {' '}
                    PAN No:
                  </span>{' '}
                  <span style={textStyle}>{companyInfo?.pan_no || '_'}</span>
                </p>
              </div>
            </div>
            <div className="col-lg-3 mb-3 text-lg-start text-center">
              <a
                href="#/"
                className="d-inline-block fs-13px"
                onClick={(e) => {
                  e.preventDefault();
                  openEditModal('edit-address-modal');
                }}
                style={textStyle}
              >
                <img src="/gsoft-admin-invoice-and-payment/edit-blue.svg" alt="" /> Edit Address
              </a>
            </div>
          </div>
          <div className="p-4 rounded-2 mt-3" style={{ border: '1px solid #C3CEE9' }}>
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-6">
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>Tenant</label>
                    <span style={textStyle}>: {tenantDetailsData?.name}</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>Billing Address</label>
                    <span style={textStyle}>: {tenantDetailsData?.billing_address}</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>GST Number</label>
                    <span style={textStyle}>: {tenantDetailsData?.gst_number}</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>
                      {editInvoice?.type === 'purchase' ? 'Invoice Number' : 'Usage Statement No'}
                    </label>
                    <span style={textStyle}>
                      :{' '}
                      {editInvoice?.type === 'purchase'
                        ? tenantDetailsData?.invoice_number
                        : tenantDetailsData?.usage_statement_no}
                    </span>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>
                      {editInvoice?.type === 'purchase'
                        ? 'Billing Period'
                        : 'Usage Statement Period'}
                    </label>
                    <span style={textStyle}>
                      :{' '}
                      {editInvoice?.type === 'purchase'
                        ? tenantDetailsData?.billing_period
                        : tenantDetailsData?.usage_statement_period}
                    </span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>
                      {editInvoice?.type === 'purchase' ? 'Invoice Date' : 'Usage Statement Date'}
                    </label>
                    <span style={textStyle}>
                      :{' '}
                      {editInvoice?.type === 'purchase'
                        ? tenantDetailsData?.invoice_date
                        : tenantDetailsData?.usage_statement_date}
                    </span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <label style={{ width: '175px', ...labelStyle }}>Due Date</label>
                    <span style={textStyle}>: {tenantDetailsData?.due_date}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <h4 className="fs-13px fw-bolder m-0" style={textStyle}>
              <span style={textStyle}>Invoice Items</span>
            </h4>
          </div>
          <div className="mt-3 responsive-table">
            <table width="100%" className="rounded-2" style={textStyle}>
              <tbody>
                <tr>
                  <td className="w-100 p-0">
                    <table width="100%" cellPadding="0" cellSpacing="0" style={textStyle}>
                      <thead>
                        <tr>
                          {updateColumn?.map(
                            (column) =>
                              column.checked && (
                                <td className="p-3 border" key={column.id} style={textStyle}>
                                  <p className="fs-13px fw-500 m-0" style={textStyle}>
                                    <span style={textStyle}>{column.name}</span>
                                  </p>
                                </td>
                              )
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {invoiceItemsData?.map((item, index) => (
                          <tr key={index}>
                            {updateColumn?.map((column) =>
                              renderTableColumn(column, item, `${index}-${column.id}`)
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <EditAddressModal
        formik={formik}
        show={showModal.type === 'edit-address-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        customStyles={customInvoiceStyles}
      />
      <EditLogoModal
        formik={formik}
        show={showModal.type === 'edit-logo-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        customStyles={customInvoiceStyles}
        clearData={isUpdate}
      />
    </>
  );
}

export default InvoiceTemplatePreview;
