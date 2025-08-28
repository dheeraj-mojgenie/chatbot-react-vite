import React from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import BillingDetailsTable from './billingDetails/BillingDetailsTable';
import Pagination from '../../Common/Pagination';
import DeleteModal from './billingDetails/DeleteModal';
import EditBillingCanvas from './billingDetails/EditBillingCanvas';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';

function BillingDetails() {
  return (
    <>
      <div className="d-sm-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
              className="boxed-icon d-lg-none"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
            </Link>
            <span>Billing Details</span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3 mt-md-0 mt-3">
          <div className="">
            <SearchWithBorder placeholderText="Search" />
          </div>
          <a
            href="#/"
            className="boxed-icon"
            style={{ height: '38px', width: '38px', marginRight: '0px' }}
          >
            <img src="/gsoft-admin-invoice-and-payment/cloud.svg" alt="" />
          </a>
        </div>
      </div>

      <div
        className="d-flex align-items-center justify-content-between flex-wrap px-3 py-2 rounded-2"
        style={{ backgroundColor: '#E9F1FE', minHeight: '45.45px' }}
      >
        <div>
          <p className="m-0 fs-13px">
            Total Tenants - <span className="fw-500">36</span>
            <span className="mx-3">|</span> GST Registered - <span className="fw-500">189</span>
          </p>
        </div>
      </div>
      <div className="mt-3">
        <BillingDetailsTable />
      </div>
      <div className="mt-2">
        <Pagination />
      </div>
      <DeleteModal />
      <EditBillingCanvas />
    </>
  );
}

export default BillingDetails;
