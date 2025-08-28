import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../../../common/layout';
import CommonTopbarHeaderStrip from '../Common/CommonTopbarHeaderStrip';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';

function TaxInvoice() {
  return (
    <Layout title="Gsoft Admin" headerTitle="Settings" favIcon="/favicon-admin.ico">
      <div
        className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit scroll-custom"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <CommonTopbarHeaderStrip
          url="/gsoft-admin/invoice-and-payments#published-invoices"
          title="Invoices & Payments"
        />
        <div className="border shadow-1" style={{ backgroundColor: '#E4E5ED' }}>
          <div className="bg-white p-3 rounded-top mb-3">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <Link
                  to="/gsoft-admin/invoice-and-payments#published-invoices"
                  className="boxed-icon"
                >
                  <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
                </Link>
                <h4 className="fs-15px fw-500 m-0">Inv-0000131</h4>
              </div>
              <div className="d-flex align-items-center gap-3">
                <button type="button" className="boxed-icon">
                  <img src="/tenant/download.svg" alt="" />
                </button>

                <div className="dropdown">
                  <button
                    className="boxed-icon"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img src="/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg" alt="" />
                  </button>
                  <ul className="dropdown-menu p-2">
                    <li>
                      <a
                        className="dropdown-item px-3 py-2"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Resend Invoice
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item px-3 py-2"
                        href="/gsoft-admin/invoice-and-payments/tax-invoice"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        View Invoice
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item px-3 py-2"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Payment Info
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item px-3 py-2"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Archive
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div
            className="scroll-custom d-lg-block d-none"
            style={{ height: 'calc(100vh - 219px)' }}
          >
            <div
              className="p-5 bg-white shadow-1 rounded position-relative mx-auto"
              style={{ width: '70%' }}
            >
              <img
                src="/gsoft-admin-invoice-and-payment/gsoft-logo.svg"
                className="position-relative"
                alt=""
                style={{ width: '174px', top: '52px' }}
              />
              <div className="mb-4">
                <h4 className="fs-20px fw-500 mb-4 text-center text-uppercase">tax Invoice</h4>
                <h4 className="fs-17px fw-500 text-center mb-2">
                  GsoftComm Enterprise Solution Pvt Ltd
                </h4>
                <p className="m-0 fs-13px text-secondary text-center px-5">
                  <span className="text-black fw-500">Provider address</span>: Space No. 17, Plot
                  No.16, Kinfra, Infopark P.O, Kakkanad, Kochi, Ernakulam, Kerala, India - 682 042{' '}
                  <br />
                  <span className="fw-500 text-black">Tel</span>: 0484-4151222,{' '}
                  <span className="fw-500 text-black">Email</span>:{' '}
                  <span className="color-blue-active">invoice@gsoftcomm.net</span>,{' '}
                  <span className="fw-500 text-black">GSTN No</span>: 32AAKCG0085A1Z6,{' '}
                  <span className="fw-500 text-black">PAN No</span>: AAKCG0085A
                </p>
              </div>
              <div className="row justify-content-between mb-3">
                <div className="col-lg-4">
                  <div>
                    <h4 className="fw-bolder fs-13px mb-2">Customer Address:</h4>
                    <p className="m-0 fs-13px">Star Sink Technologies pvt. ltd.</p>
                    Section-1, Mariana Tower, Infopark,
                  </div>
                  Kochi-682030
                </div>
                <div className="col-lg-4 d-flex justify-content-end flex-column align-items-end">
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Customer GSTIN:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      32AACCF7193E1ZS
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Invoice No:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      Inv-0000131
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Invoice Date:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      02-May-2024
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Billing Period:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      01-Apr-2024 to 30-Apr-2024
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Place of Supply:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      Kerala
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="fs-13px fw-500 text-end d-inline-block"
                      style={{ width: '110px' }}
                    >
                      Tenant Name:
                    </span>
                    <span className="fs-13px d-inline-block ms-2" style={{ width: '185px' }}>
                      Starstuck Solutions
                    </span>
                  </div>
                </div>
              </div>

              <div className="my-3">
                <h4 className="fs-13px fw-500 m-0">
                  Customer GSTIN: <span className="text-normal">32AACCF7193E1ZS</span>
                </h4>
              </div>
              <div className="responsive-table">
                <table className="table table-bordered">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Description</th>
                      <th>HSN Code</th>
                      <th>Quantity</th>
                      <th>Rate (INR)</th>
                      <th>Total</th>
                      <th>Discount</th>
                      <th>Taxable</th>
                      <th colSpan="2">SGST</th>
                      <th colSpan="2">CGST</th>
                      <th colSpan="2">IGST</th>
                    </tr>
                    <tr>
                      <th />
                      <th />
                      <th />
                      <th />
                      <th />
                      <th />
                      <th />
                      <th />
                      <th>Rate</th>
                      <th>Amount</th>
                      <th>Rate</th>
                      <th>Amount</th>
                      <th>Rate</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Call charges</td>
                      <td>998319</td>
                      <td>1</td>
                      <td>200.34</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>Call charges</td>
                      <td>998319</td>
                      <td>1</td>
                      <td>200.34</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Call charges</td>
                      <td>998319</td>
                      <td>1</td>
                      <td>200.34</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td colSpan="5" className="text-end fw-bold">
                        Total
                      </td>
                      <td>200.34</td>
                      <td>-</td>
                      <td>200.34</td>
                      <td colSpan="5" />
                      <td>200.34</td>
                    </tr>
                    <tr>
                      <td colSpan="5" className="text-end fw-bold">
                        Total Invoice Amount
                      </td>
                      <td colSpan="12">INR 286.24</td>
                    </tr>
                    <tr>
                      <td colSpan="5" className="text-end fw-bold">
                        (in words)
                      </td>
                      <td colSpan="12">Two Hundred</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h4 className="fs-13px fw-500 mb-5">
                **By virtue of approval received from Income Tax Authority vide
                &quot;197(1)/AACCE7697J/2021-22/1 dated 09th June 2021&quot;, Exotel is eligible for
                a lower rate of tax deduction @1%. In case of no LTDS certificate, TDS rate as per
                section 194J(a) (Fees for Technical Services) is 2%
              </h4>

              <div className="mb-5">
                <h4 className="mb-2 fw-50 fs-13px">Bank Details for the Fund Transfer</h4>

                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '115px' }}>
                    Bank Name
                  </span>
                  <span className="d-inline-block fs-13px">: KOTAK MAHINDRA BANK LIMITED</span>
                </div>

                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '115px' }}>
                    Current A/C No.
                  </span>
                  <span className="d-inline-block fs-13px">: GCOMMS000097205</span>
                </div>
                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '115px' }}>
                    Beneficiary
                  </span>
                  <span className="d-inline-block fs-13px">
                    : GsoftComm Enterprise Solution Pvt Ltd
                  </span>
                </div>
                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '115px' }}>
                    IFSC Code
                  </span>
                  <span className="d-inline-block fs-13px">: KKBK0008066</span>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="mb-2 fw-50 fs-13px">Other Details</h4>

                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '335px' }}>
                    Whether tax is payable on reverse charge basis
                  </span>
                  <span className="d-inline-block fs-13px">: No</span>
                </div>

                <div>
                  <span className="d-inline-block fs-13px" style={{ width: '335px' }}>
                    PAN
                  </span>
                  <span className="d-inline-block fs-13px">: AACCE7697J</span>
                </div>
              </div>

              <h4 className="fs-13px mb-5">
                <span className="fw-500">Declaration:</span> Certified that all the particulars
                shown in the above tax invoice are true and correct and that my/our registration
                under GST Act-2017 is valid as on date of this Bill.
              </h4>
              <h4 className="fs-14px fw-normal mb-0">
                Subject To Ernakulam Jurisdiction <br />
                This is a Computer Generated Invoice
              </h4>
            </div>
          </div>
          <div className="row justify-content-center container-fluid pb-3 mx-auto">
            <div className="p-5 bg-white mx-auto shadow-1 rounded position-relative col-lg-10 d-lg-none d-block">
              <img
                src="/gsoft-admin-invoice-and-payment/invoice-1.svg"
                alt=""
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default TaxInvoice;
