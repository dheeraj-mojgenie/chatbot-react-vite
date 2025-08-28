import React from 'react';
import ButtonBlack from '../../../common/components/buttons/ButtonBlack';
import ButtonWhite from '../../../common/components/buttons/ButtonWhite';

function ReportConfigurationHeader({ className = '' }) {
  return (
    <div className="px-4 py-sm-2 py-3 rounded d-flex align-items-sm-center justify-content-sm-between bg-aqua-squeeze gap-sm-1 gap-3 flex-column flex-sm-row">
      <h4 className="fs-13px fw-500 m-0">Report Configuration </h4>
      <div className="d-flex gap-3 align-items-center">
        <div className="report-btn">
          <ButtonBlack text="Save" id="configure__save__btn" />
        </div>
        <div className="report-btn">
          <ButtonWhite text="Discard" id="closeCardFilter" className={className} />
        </div>
      </div>
    </div>
  );
}

export default ReportConfigurationHeader;
