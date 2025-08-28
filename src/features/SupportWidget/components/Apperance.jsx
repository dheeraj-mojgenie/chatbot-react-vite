import React, { useState } from 'react';
import ColorScheme from './ColorScheme';
import ButtonWhite from '../../../common/components/buttons/ButtonWhite';
import DefaultColorScheme from './DefaultColorScheme';
import CustomColorSchema from './CustomColorSchema';
import WidgetPositioning from '../../ChatWidget/components/WidgetPositioning';
import BackgroundTexture from './BackgroundTexture';
import Branding from './Branding';
import LauncherButtonSection from './LauncherButtonSection';

function Apperance() {
  const [colorSchemeType, setColorSchemeType] = useState(1);

  const [showBannerColorSelection, setShowBannerColorSelection] = useState({
    solidColors: true,
    gradientColors: false,
  });

  const [showLauncherButtonColorSelection, setShowLauncherButtonColorSelection] = useState({
    solidColors: true,
    gradientColors: false,
    default: false,
  });

  return (
    <div
      className="tab-pane fade"
      id="tab-appearance"
      role="tabpanel"
      aria-labelledby="appearance-tab"
    >
      <div className="scroll-wrap scroll-custom p-1 pe-3 position-relative">
        <div className="">
          <div className="col-lg-12 col-sm-12">
            <div className="upload-logo d-flex gap-3 rounded mt-30 p-4 shadow-6 mx-1">
              <span className="image-upload" onClick={() => {}}>
                <label htmlFor="file-input">
                  <img
                    className="rounded-circle"
                    src="/assets/topic-upload.svg"
                    alt=""
                    // role="button"
                  />
                </label>

                <input className="d-none" id="file-input" type="file" />
              </span>
              <div className="d-flex flex-column gap-2">
                <div className="text-primary fw-medium">Widget logo</div>
                <div className="text-secondary">
                  Upload image resolution 100X100 and 1:1 aspect ratio (jpg,png,svg,webp)
                </div>
              </div>
            </div>
          </div>

          <div className="theming ps-1">
            <h6 className="mt-5 mb-4">
              Select a color scheme (You can add up to 10 color schemes)
            </h6>
            <div className="d-flex gap-4 flex-wrap text-center">
              <div className="parent">
                <div className="d-flex gap-3 flex-wrap ">
                  <DefaultColorScheme
                    id={1}
                    colorSchemeType={colorSchemeType}
                    setColorSchemeType={setColorSchemeType}
                  />

                  <ColorScheme
                    id={2}
                    theme="Purple mix"
                    color="transparent"
                    primaryColor="medium-purple"
                    secondaryColor="white"
                    tertiaryColor="purple-heart"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={3}
                    theme="Misty black"
                    color="transparent"
                    primaryColor="dove-grey"
                    secondaryColor="white"
                    tertiaryColor="black"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={4}
                    theme="Grad Violet"
                    color="transparent"
                    primaryColor="grad-violet"
                    secondaryColor="white"
                    tertiaryColor="warm-blue"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={5}
                    theme="Soft pink"
                    color="transparent"
                    primaryColor="raspberry-pink"
                    secondaryColor="white"
                    tertiaryColor="deep-rose"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={6}
                    theme="Neo green"
                    color="transparent"
                    primaryColor="boring-green"
                    secondaryColor="white"
                    tertiaryColor="lawn-green"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={7}
                    theme="Flame yellow"
                    color="transparent"
                    primaryColor="bamboo"
                    secondaryColor="white"
                    tertiaryColor="bamboo"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={8}
                    theme="Dark pink"
                    color="transparent"
                    primaryColor="medium-purple"
                    secondaryColor="white"
                    tertiaryColor="jasmine-purple"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={9}
                    theme="Leaf green"
                    color="transparent"
                    primaryColor="mustard-green"
                    secondaryColor="white"
                    tertiaryColor="mustard-green"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={10}
                    theme="Red mix"
                    color="transparent"
                    primaryColor="valentine-red"
                    secondaryColor="wild-blue-yonder"
                    tertiaryColor="brick"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <ColorScheme
                    id={11}
                    theme="Light green"
                    color="transparent"
                    primaryColor="mint"
                    secondaryColor="white"
                    tertiaryColor="mint"
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />

                  <CustomColorSchema
                    id={12}
                    setColorSchemeType={setColorSchemeType}
                    colorSchemeType={colorSchemeType}
                  />
                </div>
              </div>
            </div>

            <div
              id="customSection"
              className={`shadow-6 mt-5 p-4 rounded opacity ${
                colorSchemeType === 1 ? 'opacity-50' : ''
              } `}
            >
              <div className="row gx-5">
                <div className="">
                  <h6 className="fs-14 fw-500">Banner color</h6>
                  <div className="col-sm-10 mt-5">
                    <div className="d-flex flex-wrap gap-5">
                      <div>
                        <div className="d-flex gap-3">
                          <div className="">
                            <input
                              id="solidColorBanner"
                              className="gs-radio"
                              name="banner-color"
                              type="radio"
                              value="solid"
                              checked={showBannerColorSelection?.solidColors}
                              onChange={(e) => {
                                setShowBannerColorSelection({
                                  solidColors: e.target.checked,
                                  gradientColors: !e.target.checked,
                                });
                              }}
                            />
                            <label
                              htmlFor="solidColorBanner"
                              className="radio-tick-label text-primary"
                            >
                              Solid colors
                            </label>
                          </div>

                          <div className="">
                            <input
                              id="gradientColorBanner"
                              className="gs-radio"
                              name="banner-color"
                              type="radio"
                              value="gradient"
                              checked={showBannerColorSelection?.gradientColors}
                              onChange={(e) => {
                                setShowBannerColorSelection({
                                  solidColors: !e.target.checked,
                                  gradientColors: e.target.checked,
                                });
                              }}
                            />
                            <label
                              htmlFor="gradientColorBanner"
                              className="radio-tick-label text-primary"
                            >
                              Gradient colors
                            </label>
                          </div>
                        </div>
                        <div
                          className={`d-flex align-items-center gap-3 bg-white mt-4 solid-color ${
                            showBannerColorSelection.solidColors ? '' : 'd-none'
                          }`}
                        >
                          <div className="border rounded-1 d-flex align-items-center p-2 justify-content-center">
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
                          className={`d-flex align-items-center gap-3 bg-white mt-4 ${
                            showBannerColorSelection?.gradientColors ? '' : 'd-none'
                          }  gradient-color`}
                        >
                          <div className="border rounded d-flex align-items-center p-2 justify-content-center">
                            <div
                              className="d-flex align-items-center gap-2 text-primary"
                              onChange={() => {}}
                            >
                              <input
                                className="color1"
                                type="color"
                                value="#AF7DDB"
                                onChange={() => {}}
                              />
                              <input
                                className="color2"
                                type="color"
                                value="#AF7BDB"
                                onChange={() => {}}
                              />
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
                      <div className="d-flex gap-lg-5 gap-2 ms-width">
                        <div>
                          <label className="text-primary fs-normal">Banner text color</label>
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
                    <hr className="m-0 mt-5 border-black o-16" />

                    {/* launcher button section starts */}
                    <LauncherButtonSection
                      setShowLauncherButtonColorSelection={setShowLauncherButtonColorSelection}
                      showBannerColorSelection={showBannerColorSelection}
                      showLauncherButtonColorSelection={showLauncherButtonColorSelection}
                    />
                    {/* launcher button section ends */}
                  </div>
                </div>
              </div>
            </div>

            {/* background texture section starts */}
            <BackgroundTexture />
            {/* background texture section ends */}

            {/* widget positioning section starts */}
            <WidgetPositioning />
            {/* widget positioning section ends */}

            <Branding />

            <div className="setting-buttons d-flex align-items-end mt-5 mb-5">
              <button
                id="saveWidgetAppearance"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-4 py-12px"
              >
                Save
              </button>

              <ButtonWhite text="Cancel" onClick="#" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Apperance;
