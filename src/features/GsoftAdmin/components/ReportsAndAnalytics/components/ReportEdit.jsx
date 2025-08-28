/* eslint-disable react/react-in-jsx-scope */
import '../../../../../styles/scss/pages/analytics-dashboard/edit-report.scss';

function ReportEdit() {
  return (
    <div className="report__edit">
      <div className="edit__report__header px-3 py-3 d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-3">
          <button type="button" className="report__edit__btn active px-3 py-1 rounded">
            Report Edit
          </button>
          <button
            type="button"
            className="report__edit__btn px-3 py-1 rounded card__edit__content d-none"
          >
            Card Edit
          </button>
        </div>
        <img
          className="report__edit__close cursor-pointer"
          id="closeCardFilter"
          src="/analytics__images/close__icon.svg"
          alt=""
        />
      </div>
      <div className="report__edit__content">
        <div className="custom__accodian__content px-3 py-3 pt-0">
          <div className="colour__picker__outer">
            <input type="color" className="color__picker" />
            <div className="d-flex gap-3 align-items-center">
              <h4 className="fs-13px fw-normal m-0">Background</h4>
              <div className="background__display__wrapper rounded">
                <input type="color" className="rounded-1" name="color" />
              </div>
            </div>
            <h4 className="fs-13px fw-normal mt-4">Canvas Size</h4>
            <ul className="propotion__filter canvas_propotion__filter d-flex gap-2 flex-wrap">
              <a
                href="/analytics-dashboard/call-summary-report-canvas-16-9"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active"
              >
                16:9
              </a>
              <a
                href="/analytics-dashboard/call-summary-report-canvas-4-3"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer"
              >
                4:3
              </a>
              <a
                href="/analytics-dashboard/call-summary-report"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer"
              >
                Letter
              </a>
              <a
                href="#/"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer"
              >
                A4
              </a>
            </ul>
            <h4 className="fs-13px fw-normal mt-4">Display Mode</h4>
            <ul className="propotion__filter d-flex gap-2 flex-wrap">
              <a
                href="#/"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active"
              >
                Landscape
              </a>
              <a
                href="#/"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer"
              >
                Portrait
              </a>
            </ul>
            <h4 className="fs-13px fw-normal mt-4">Show Grids</h4>
            <ul className="propotion__filter d-flex gap-2 flex-wrap">
              <a
                href="#/"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active show-no-grid"
              >
                Never
              </a>
              <a
                href="#/"
                className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer show-grid"
              >
                Show grids
              </a>
            </ul>
          </div>
        </div>
        <div className="d-flex px-3 gap-3 report__edit__footer pt-3 pb-3">
          <button
            type="button"
            className="btn bg-black fw-normal fs-13px text-white px-3"
            id="report__save"
          >
            Save
          </button>
          <button
            type="button"
            className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-normal border-gray-blue px-3 report__cancel__btn fs-13px"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReportEdit;
