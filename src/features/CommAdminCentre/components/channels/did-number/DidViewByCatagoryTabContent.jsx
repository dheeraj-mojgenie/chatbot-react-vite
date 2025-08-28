import React, { useState } from 'react';
import VerificationNumber from './VerificationNumber';
import SalesNumbers from './SalesNumbers';
import SupportNumbers from './SupportNumbers';
import UnassignedNumbers from './UnassignedNumbers';
import PaginationNew from '../../tenant/PaginationNew';

function DidViewByCatagoryTabContent({ setIsModalOpen }) {
  const [validate, setValidate] = useState(false);
  const [sales, setSales] = useState(true);
  const [support, setSupport] = useState(false);

  const ValidationClickHandler = () => {
    setValidate(true);
    setSales(false);
    setSupport(false);
  };

  const SalesClickHandler = () => {
    setValidate(false);
    setSales(true);
    setSupport(false);
  };

  const SupportClickHandler = () => {
    setValidate(false);
    setSales(false);
    setSupport(true);
  };

  return (
    <div>
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 py-2 border-bottom ps-0">
                <h4 className="fs-13px m-0 fw-500">DID Number</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Number Type</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Location</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Voice/SMS</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Assigned For</h4>
              </th>
              <th className="p-3 py-2 border-bottom pe-0" />
            </tr>
          </thead>
          <tbody>
            <VerificationNumber setIsModalOpen={setIsModalOpen} />
            <SalesNumbers
              setIsModalOpen={setIsModalOpen}
              ValidationClickHandler={ValidationClickHandler}
              validate={validate}
              SalesClickHandler={SalesClickHandler}
              sales={sales}
              support={support}
              SupportClickHandler={SupportClickHandler}
            />
            <SupportNumbers setIsModalOpen={setIsModalOpen} />
            <UnassignedNumbers setIsModalOpen={setIsModalOpen} />
          </tbody>
        </table>
      </div>
      <div className="mt-2">
        <PaginationNew />
      </div>
    </div>
  );
}

export default DidViewByCatagoryTabContent;
