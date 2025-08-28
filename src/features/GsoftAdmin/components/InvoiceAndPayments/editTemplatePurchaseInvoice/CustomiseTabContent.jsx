import React, { useEffect, useState } from 'react';
import Checkbox from '../../Common/Checkbox';
import SelectBoxNew from '../../Common/SelectBoxNew';
import PatternSelector from './PatternSelector';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

const HEADER_PATTERN_OPTIONS = [
  { id: 0, name: 'None', isText: true, imgSrc: '' },
  {
    id: 1,
    name: 'Pattern 1',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-1.svg',
  },
  {
    id: 2,
    name: 'Pattern 2',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-2.svg',
  },
  {
    id: 3,
    name: 'Pattern 3',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-3.svg',
  },
  {
    id: 4,
    name: 'Pattern 4',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-4.svg',
  },
  {
    id: 5,
    name: 'Pattern 5',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-5.svg',
  },
];

const FOOTER_PATTERN_OPTIONS = [
  { id: 0, name: 'None', isText: true, imgSrc: '' },
  {
    id: 1,
    name: 'Pattern 1',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-1.svg',
  },
  {
    id: 2,
    name: 'Pattern 2',
    imgSrc: '/gsoft-admin-invoice-and-payment/header-pattern-2.svg',
  },
  { id: 3, name: 'Pattern 3', imgSrc: '/tenant/footer_pattern-3.svg' },
  { id: 4, name: 'Pattern 4', imgSrc: '/tenant/footer_pattern-4.svg' },
  { id: 5, name: 'Pattern 5', imgSrc: '/tenant/footer_pattern-5.svg' },
];

const FONT_FAMILY = ['Poppins', 'Poppins2'];

const FONT_SIZE = ['11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];

function CustomiseTabContent({ formik }) {
  const [showHeader, setShowHeader] = useState(formik?.values?.show_header || false);
  const [showFooter, setShowFooter] = useState(formik?.values?.show_footer || false);
  const [selectedHeader, setSelectedHeader] = useState(formik?.values?.header_pattern || 0);
  const [selectedFooter, setSelectedFooter] = useState(formik?.values?.footer_pattern || 0);

  const handleFontFamilyChange = (value) => {
    formik?.setFieldValue('font_family', value);
  };

  const handleFontSizeChange = (value) => {
    formik?.setFieldValue('font_size', value);
  };

  const handleHeaderCheckboxChange = (e) => {
    const isChecked = e.target.checked;
    setShowHeader(isChecked);
    formik?.setFieldValue('show_header', isChecked);
  };

  const handleFooterCheckboxChange = (e) => {
    const isChecked = e.target.checked;
    setShowFooter(isChecked);
    formik?.setFieldValue('show_footer', isChecked);
  };

  const handleHeaderClick = (index) => {
    setSelectedHeader(index);
    const headerPattern =
      HEADER_PATTERN_OPTIONS.find((p) => p.id === index) || HEADER_PATTERN_OPTIONS[0];
    formik?.setFieldValue('header_pattern', {
      id: headerPattern.id,
      imgSrc: headerPattern.imgSrc,
      name: headerPattern?.name,
    });
  };

  const handleFooterClick = (index) => {
    setSelectedFooter(index);
    const footerPattern =
      FOOTER_PATTERN_OPTIONS.find((p) => p.id === index) || FOOTER_PATTERN_OPTIONS[0];
    formik?.setFieldValue('footer_pattern', {
      id: footerPattern.id,
      imgSrc: footerPattern.imgSrc,
      isText: footerPattern.isText,
      name: footerPattern.name,
    });
  };

  useEffect(() => {
    if (formik?.values) {
      setSelectedHeader(formik.values.header_pattern?.id || 0);
      setSelectedFooter(formik.values.footer_pattern?.id || 0);
      setShowHeader(formik.values.show_header || false);
      setShowFooter(formik.values.show_footer || false);
    }
  }, [formik?.values]);

  return (
    <div>
      <div className="row">
        <div className="col-lg-8 mb-3">
          <div>
            <label htmlFor="font_family" className="fs-13px mb-2">
              Font Family
            </label>
            <SelectBoxNew
              className={
                formik?.touched?.font_family && formik?.errors?.font_family ? 'is-invalid' : ''
              }
              disabled={formik?.values?.font_family === 'Select Font'}
              selected={formik?.values?.font_family || 'Poppins'}
              options={FONT_FAMILY}
              onSelect={handleFontFamilyChange}
              formik={formik}
            />
          </div>
        </div>
        <div className="col-lg-4 mb-3">
          <div>
            <label htmlFor="font_size" className="fs-13px mb-2">
              Size
            </label>
            <SelectBoxNew
              className={
                formik?.touched?.font_size && formik?.errors?.font_size ? 'is-invalid' : ''
              }
              disabled={formik?.values?.font_size === 'Select font_size'}
              selected={formik?.values?.font_size || '12'}
              options={FONT_SIZE}
              onSelect={handleFontSizeChange}
              formik={formik}
            />
          </div>
        </div>
        <div className="d-flex gap-1 mb-3 col-lg-12">
          <div>
            <Checkbox
              id="checkbox_16"
              title=""
              checked={formik?.values?.show_header || false}
              onChange={handleHeaderCheckboxChange}
            />
          </div>
          <div>
            <p className="fs-13px m-0">Show Header</p>
          </div>
        </div>
        <div className={`col-lg-12 mb-3 header_text ${showHeader ? '' : 'd-none'}`}>
          <div>
            <label htmlFor="" className="fs-13px mb-2">
              Header Text
            </label>
            <input
              type="text"
              name="header_text"
              value={formik?.values?.header_text || ''}
              className="form-control bg-white"
              onChange={formik?.handleChange}
              style={isFormFieldValid(formik, 'header_text') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'header_text')}
          </div>
        </div>
        <div className="d-flex gap-1 mb-3 col-lg-12">
          <div>
            <Checkbox
              id="checkbox_17"
              title=""
              checked={formik?.values?.show_footer || false}
              onChange={handleFooterCheckboxChange}
            />
          </div>
          <div>
            <p className="fs-13px m-0">Show Footer</p>
          </div>
        </div>
        <div className={`col-lg-12 mb-3 footer_text ${showFooter ? '' : 'd-none'}`}>
          <div>
            <label htmlFor="footer_text" className="fs-13px mb-2">
              Footer Text
            </label>
            <textarea
              name="footer_text"
              id=""
              className="form-control bg-transparent"
              value={formik?.values?.footer_text || ''}
              onChange={formik?.handleChange}
              style={
                isFormFieldValid(formik, 'footer_text')
                  ? { border: '1px solid red', height: '80px' }
                  : { height: '80px' }
              }
            />
            {getFormErrorMessage(formik, 'footer_text')}
          </div>
        </div>
        <div className="col-lg-12 mb-3">
          <div>
            <label htmlFor="footer_declaration" className="fs-13px mb-2">
              Declaration
            </label>
            <textarea
              name="footer_declaration"
              id=""
              className="form-control bg-transparent"
              value={formik?.values?.footer_declaration || ''}
              onChange={formik?.handleChange}
              style={
                isFormFieldValid(formik, 'footer_declaration')
                  ? { border: '1px solid red', height: '80px' }
                  : { height: '80px' }
              }
            />
            {getFormErrorMessage(formik, 'footer_declaration')}
          </div>
        </div>
      </div>
      <hr />
      <div className="d-none">
        <PatternSelector
          patterns={HEADER_PATTERN_OPTIONS}
          selectedPattern={selectedHeader}
          onSelect={handleHeaderClick}
          title="Header Pattern"
        />
      </div>
      <PatternSelector
        patterns={FOOTER_PATTERN_OPTIONS}
        selectedPattern={selectedFooter}
        onSelect={handleFooterClick}
        title="Footer Pattern"
      />
    </div>
  );
}

export default CustomiseTabContent;
