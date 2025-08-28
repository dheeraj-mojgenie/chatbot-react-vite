import React from 'react';
import Checkbox from '../../Common/Checkbox';
// import Selectbox from '../../Common/Selectbox';

function AdditionalTabContent({ formik }) {
  // const [contentShow, setContentShow] = useState(false);
  // const [contentShow2, setContentShow2] = useState(false);
  // const [addItem, setAddItem] = useState(false);

  // const ContentShowHandler = () => {
  //   setContentShow(!contentShow);
  // };

  // const ContentShowHandler2 = () => {
  //   setContentShow2(!contentShow2);
  // };

  // const addItemHandler = () => {
  //   setAddItem(true);
  // };

  return (
    <div className="">
      <div className="p-3 rounded-2 mb-3" style={{ backgroundColor: '#E9F4FF' }}>
        <h4 className="fs-13px mb-3 fw-500">GST Settings</h4>
        <div className="d-flex gap-1 mb-3">
          <div>
            <Checkbox
              id="split_gst"
              checked={formik.values?.split_gst}
              onChange={(e) => formik.setFieldValue('split_gst', e.target.checked)}
            />
          </div>
          <div>
            <p className="fs-13px m-0">
              Split and publish GST according to the number of taxable items.
            </p>
          </div>
        </div>
        <div className="d-flex gap-1 mb-3">
          <div>
            <Checkbox
              id="summation_gst"
              checked={formik.values?.summation_gst}
              onChange={(e) => formik.setFieldValue('summation_gst', e.target.checked)}
            />
          </div>
          <div>
            <p className="fs-13px m-0">
              Publish the summation for taxable, non-taxable and GST amounts
            </p>
          </div>
        </div>
        <div className="d-flex gap-1 mb-3">
          <div>
            <Checkbox
              id="gst_exemption"
              checked={formik.values?.gst_exemption}
              onChange={(e) => formik.setFieldValue('gst_exemption', e.target.checked)}
            />
          </div>
          <div>
            <p className="fs-13px m-0">Apply GST exemption on this template</p>
          </div>
        </div>
      </div>
      {/* <h4 className="fs-13px mb-3 fw-500">Invoice Items</h4>
      <div className="px-2 py-2 rounded-2 border shadow-1">
        <div className="d-flex align-items-center gap-3">
          <span className="boxed-icon">1</span>
          <button
            type="button"
            className="border-0 bg-transparent p-0 m-0 text-primary"
            onClick={ContentShowHandler}
          >
            Rental Charges
          </button>
        </div>
        <div className={`mt-3 ${contentShow === false && 'd-none'}`}>
          <div className="px-2">
            <div className="row">
              <div className="col-lg-12 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Description
                </label>
                <input
                  type="text"
                  placeholder="Rental Charges"
                  className="form-control bg-transparent"
                />
              </div>
              <div className="col-lg-12 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Account
                </label>
                <Selectbox options={['Plan Rental Charge']} />
              </div>
              <div className="col-lg-6 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Type
                </label>
                <Selectbox options={['Amount Based']} />
              </div>
              <div className="col-lg-6 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  HSN/SAC
                </label>
                <input type="text" placeholder="-" className="form-control bg-transparent" />
              </div>
              <div className="d-flex gap-1 mb-3 col-lg-12">
                <div>
                  <Checkbox id="16" title="" />
                </div>
                <div>
                  <p className="fs-13px m-0">Taxable Item</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`px-2 py-2 border shadow-1 rounded-2 mt-2 ${addItem === false && 'd-none'}`}>
        <div className="d-flex align-items-center gap-3">
          <span className="boxed-icon">1</span>
          <button
            type="button"
            className="border-0 bg-transparent p-0 m-0 text-primary"
            onClick={ContentShowHandler2}
          >
            Add-On Charges
          </button>
        </div>
        <div className={`mt-3 ${contentShow2 === false && 'd-none'}`}>
          <div className="px-2">
            <div className="row">
              <div className="col-lg-12 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Description
                </label>
                <input
                  type="text"
                  placeholder="Rental Charges"
                  className="form-control bg-transparent"
                />
              </div>
              <div className="col-lg-12 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Account
                </label>
                <Selectbox options={['Plan Rental Charge']} />
              </div>
              <div className="col-lg-6 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Item Type
                </label>
                <Selectbox options={['Amount Based']} />
              </div>
              <div className="col-lg-6 mb-3">
                <label htmlFor="" className="fs-13px mb-2">
                  HSN/SAC
                </label>
                <input type="text" placeholder="-" className="form-control bg-transparent" />
              </div>
              <div className="d-flex gap-1 mb-3 col-lg-12">
                <div>
                  <Checkbox id="17" title="" />
                </div>
                <div>
                  <p className="fs-13px m-0">Taxable Item</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="button__black w-100 mt-3" onClick={addItemHandler}>
        Add Invoice Item
      </button> */}
    </div>
  );
}

export default AdditionalTabContent;
