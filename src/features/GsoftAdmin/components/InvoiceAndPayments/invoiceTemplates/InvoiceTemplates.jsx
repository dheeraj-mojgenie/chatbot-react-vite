import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { InvoiceTemplatesLists } from '../../../../../common/api-collection/InvoiceTemplates';
import InvoiceListBox from './InvoiceListBox';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';

function InvoiceTemplates({ setToastAction }) {
  const [invoices, setInvoices] = useState({
    data: [],
    isLoading: true,
  });

  useEffect(() => {
    setInvoices({
      data: [],
      isLoading: true,
    });
    InvoiceTemplatesLists()?.then((response) => {
      setInvoices({
        data: response?.data || [],
        isLoading: false,
      });
    });
  }, []);

  return (
    <>
      <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
        <Link
          to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
          className="boxed-icon d-lg-none"
        >
          <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
        </Link>
        <span>Invoice Templates</span>
      </h4>
      {invoices?.data?.length > 0 &&
        invoices.data?.map((invoice) => (
          <InvoiceListBox
            key={invoice?.id}
            invoiceId={invoice?.id}
            invoiceData={invoice?.attributes}
            setToastAction={setToastAction}
          />
        ))}
      {invoices?.data?.length === 0 && !invoices?.isLoading && <NoMatchingRecords />}
      {invoices?.isLoading && (
        <div
          style={{
            width: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '50px',
            paddingBottom: '20px',
          }}
        >
          <SpinningLoader />
        </div>
      )}
    </>
  );
}

export default InvoiceTemplates;
