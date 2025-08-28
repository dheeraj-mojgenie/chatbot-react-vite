import React from 'react';

function LauncherButtonSection({
  setShowLauncherButtonColorSelection,
  showBannerColorSelection,
  showLauncherButtonColorSelection,
}) {
  return (
    <div className="widget-state mt-5">
      <div className="d-flex align-items-center gap-4 flex-wrap">
        <h6 className="font-13 text-primary mb-0">Launcher button color</h6>
        <div className="check-box border-blue-active">
          <input
            type="checkbox"
            id="same-color"
            onChange={(e) => {
              setShowLauncherButtonColorSelection({
                solidColors: showBannerColorSelection?.solidColors,
                gradientColors: showBannerColorSelection?.gradientColors,
                default: e.target.checked,
              });
            }}
          />
          <label className="text-primary mb-0" htmlFor="same-color">
            Apply same color scheme of Banner
          </label>
        </div>
      </div>

      <div
        className={`launcher-color-section d-flex align-items-center gap-5 flex-wrap mt-5 ${
          showLauncherButtonColorSelection.default ? 'opacity-50' : ''
        }`}
      >
        <div>
          <div className="d-flex gap-3">
            <div className="mb-4">
              <input
                id="widgetSolid"
                className="gs-radio launch-color"
                name="launcher-color"
                value="solid"
                type="radio"
                checked={showLauncherButtonColorSelection?.solidColors}
                onChange={() => {
                  setShowLauncherButtonColorSelection({
                    solidColors: true,
                    gradientColors: false,
                    default: false,
                  });
                }}
              />
              <label htmlFor="widgetSolid" className="radio-tick-label text-primary">
                Solid colors
              </label>
            </div>

            <div className="mb-4">
              <input
                id="widgetGradient"
                className="gs-radio launch-color"
                name="launcher-color"
                type="radio"
                value="gradient"
                checked={showLauncherButtonColorSelection?.gradientColors}
                onChange={() => {
                  setShowLauncherButtonColorSelection({
                    solidColors: false,
                    gradientColors: true,
                    default: false,
                  });
                }}
              />
              <label htmlFor="widgetGradient" className="radio-tick-label text-primary">
                Gradient colors
              </label>
            </div>
          </div>

          <div
            className={`d-flex align-items-center gap-2 gap-lg-3 bg-white launcher-solid ${
              showLauncherButtonColorSelection?.solidColors ? '' : 'd-none'
            }`}
          >
            <div className="border rounded d-flex align-items-center p-2 justify-content-center">
              <div className="d-flex align-items-center gap-2 text-primary">
                <input
                  type="color"
                  className="rounded-1 single-color"
                  name="color"
                  value="#5D5AEC"
                  onChange={() => {}}
                />
                <input
                  maxLength="7"
                  className="color-picker-value border-0 ps-1"
                  type="text"
                  value="#5D5AEC"
                  onChange={() => {}}
                />
              </div>
            </div>
          </div>

          <div
            className={`d-flex align-items-center gap-3 bg-white mt-2 ${
              showLauncherButtonColorSelection?.gradientColors ? '' : 'd-none'
            } launcher-gradient`}
          >
            <div className="border rounded d-flex align-items-center p-2 justify-content-center">
              <div className="d-flex align-items-center gap-2 text-primary">
                <input className="color1" type="color" value="#AF7DDB" onChange={() => {}} />
                <input className="color2" type="color" value="#AF7BDB" onChange={() => {}} />
                <input
                  maxLength="7"
                  className="color-picker-value border-0 ps-1"
                  type="text"
                  value="#AF7DDB"
                  onChange={() => {}}
                />
                ,
                <input
                  maxLength="7"
                  className="color-picker-value border-0 ps-1"
                  type="text"
                  value="#AF7BDB"
                  onChange={() => {}}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <label className="text-primary fs-normal mt-2 mt-lg-0">Launcher Button text color</label>
          <div className="d-flex gap-3 mt-4">
            <div className="border rounded-1 d-flex align-items-center p-2 justify-content-center">
              <div className="d-flex align-items-center gap-2 text-primary">
                <input
                  type="color"
                  className="rounded-1 "
                  name="color"
                  value="#ffffff"
                  onChange={() => {}}
                />
                <input
                  maxLength="7"
                  className="color-picker-value border-0 ps-1"
                  type="text"
                  value="#FFFFFF"
                  onChange={() => {}}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LauncherButtonSection;
