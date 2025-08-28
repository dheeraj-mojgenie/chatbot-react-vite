import React from 'react';
import RenameColorSchemeModal from '../../../common/components/modals/RenameColorSchemeModal';
import DeleteColorSchemeModal from '../../../common/components/modals/DeleteColorSchemeModal';

function ColorScheme({
  theme,
  setColorSchemeType,
  color,
  colorSchemeType,
  selectedColocSchemaDetails,
  setSelectedColocSchemaDetails,
  setRenameColorScheme,
  renameColorScheme,
  setToastAction,
  setRefresh,
  refresh,
  deleteColorScheme,
  setDeleteColorScheme,
  getChatWidgetThemeDetails,
}) {
  return (
    <>
      <div
        role="button"
        className={`gradient-section default-theme-box border border-${color} ${
          parseInt(theme?.id, 10) === colorSchemeType ? 'border-blue-active' : ''
        } shadow-6 rounded`}
        onClick={() => {
          getChatWidgetThemeDetails(theme?.id);
          setColorSchemeType(parseInt(theme?.id, 10));
          setSelectedColocSchemaDetails({
            ...selectedColocSchemaDetails,
            isDefault: false,
            name: theme?.attributes?.name,
          });
        }}
      >
        <div className="d-flex flex-column  p-3">
          <div className="d-flex justify-content-between align-items-center  mb-3">
            <div className="text-primary d-flex">{theme?.attributes?.name}</div>
            <div className="dropdown-center d-flex justify-content-end align-items-end">
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img src="/assets/color-vert.svg" alt="" />
              </a>

              <ul className="dropdown-menu shadow-6" aria-labelledby="dropdownMenuLink">
                <li>
                  <a
                    className="dropdown-item py-3 px-4"
                    href="/#"
                    data-bs-toggle="modal"
                    data-bs-target="#renameModal"
                    onClick={(e) => {
                      e.preventDefault();
                      setRenameColorScheme({ id: theme?.id, name: theme?.attributes?.name });
                    }}
                  >
                    Rename
                  </a>
                </li>
                {parseInt(theme?.id, 10) !== colorSchemeType ? (
                  <li>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#deleteModal"
                      className="dropdown-item py-3 px-4"
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                        setDeleteColorScheme({ id: theme?.id, name: theme?.attributes?.name });
                      }}
                    >
                      Delete
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          <div className="d-flex">
            <div className="d-flex align-items-center gap-2 text-primary">
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="color-box  d-flex align-items-center justify-content-center h-4 w-4 rounded-circle"
                style={{ backgroundColor: theme?.attributes?.banner_bg_color_one }}
              />
            </div>
            <div className="d-flex align-items-center gap-2 text-primary">
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="color-box  ms-n2  d-flex align-items-center justify-content-center h-4 w-4 rounded-circle"
                style={{ backgroundColor: theme?.attributes?.banner_text_color }}
              />
            </div>
            <div className="d-flex align-items-center gap-2 text-primary">
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="color-box  ms-n2  d-flex align-items-center justify-content-center h-4 w-4 rounded-circle"
                style={{ backgroundColor: theme?.attributes?.launcher_btn_bg_color_one }}
              />
            </div>
          </div>
        </div>
      </div>

      <RenameColorSchemeModal
        renameColorScheme={renameColorScheme}
        setToastAction={setToastAction}
        onRefresh={() => {
          setRefresh(!refresh);
        }}
      />
      <DeleteColorSchemeModal
        deleteColorScheme={deleteColorScheme}
        setToastAction={setToastAction}
        onRefresh={() => {
          setRefresh(!refresh);
        }}
      />
    </>
  );
}

export default ColorScheme;
