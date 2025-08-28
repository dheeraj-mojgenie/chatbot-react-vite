import React from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import PaymentInfoModal from '../modals/PaymentInfoModal';
import ChartOfAccountsTab from './chartOfAccounts/ChartOfAccountsTab';
import AddDirectIncomeModal from '../modals/AddDirectIncomeModal';
import AddAccountIncomeModal from '../modals/AddAccountIncomeModal';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';

function ChartOfAccounts() {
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
            <span>Chart of Accounts</span>
          </h4>
        </div>
        <div className="d-md-flex align-items-center gap-3 mt-md-0 mt-3">
          <div>
            <SearchWithBorder placeholderText="Search" />
          </div>
        </div>
      </div>
      <div className="mt-3">
        <ChartOfAccountsTab />
      </div>
      <PaymentInfoModal />
      <AddDirectIncomeModal />
      <AddAccountIncomeModal />
    </>
  );
}

export default ChartOfAccounts;
