import React from 'react';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import AccordionFileAttachment from '../../../common/components/common/AccordionFileAttachment';
import MomentaryFileUpload from '../../../common/api-collection/Common/MomentaryFileUpload';
import { generateUniqueId } from '../../../common/helpers/utils';

function FileAttachment({ setAttachedFilesDetails, attachedFilesDetails, setToastAction }) {
  const handleDocumentSelection = (event) => {
    // const file = event.target.files[0];
    if (!event.target.files[0]) {
      alert('Please select a document.');
    } else if (!event.target.files[0].type.startsWith('application/')) {
      alert('Invalid file type. Please select an document file.');
    } else {
      const filesArray = Array.from(event.target.files);

      // const formData = new FormData();
      // formData.append('upload_file', event.target.files[0]);
      // MomentaryFileUpload(formData).then((response) => {
      //   setAttachedFilesDetails({
      //     ...attachedFilesDetails,
      //     files: [
      //       ...attachedFilesDetails.files,
      //       {
      //         id: generateUniqueId(),
      //         name: file.name,
      //         url: response?.data?.data?.attributes?.storage_name,
      //       },
      //     ],
      //   });
      // });

      filesArray?.map((file) => {
        const formData = new FormData();

        formData.append('upload_file', file);
        MomentaryFileUpload(formData)
          .then((response) => {
            const newFile = {
              id: generateUniqueId(),
              name: file.name,
              file,
              url: response?.data?.data?.attributes?.storage_name,
              localUrl: URL.createObjectURL(file), // Create a local URL
              type: 3,
            };

            setAttachedFilesDetails((prevDetails) => ({
              ...prevDetails,
              files: [...prevDetails.files, newFile], // Push the new file to the array
            }));
          })
          ?.catch((error) => {
            if (error.response.status === 413) {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: 'Something went wrong. Please check the file size and try again  .',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: 'Something went wrong.',
              });
            }
          });
        return null;
      });
    }
  };
  return (
    <>
      <div
        id="stored-response-attachment"
        className="bg-white shadow-9 collapse floating-box rounded"
      >
        <ul>
          <li>
            <button type="button" id="file-system" className="d-flex dropdown-item py-3 px-5 ps-4">
              <div className="file-input ">
                <input
                  type="file"
                  // name="file-input"
                  id="file-input"
                  className="file-input-system"
                  multiple
                  onChange={handleDocumentSelection}
                  onClick={() => {}}
                />
                <label className="file-input-system-label text-primary" htmlFor="file-input">
                  <img src="/assets/laptop.svg" alt="" />
                  <span className="file text-primary ms-3">Upload file</span>
                </label>
              </div>
            </button>
          </li>
          <li>
            <a
              href="/#"
              id="file-library"
              className=" dropdown-item file-library py-3 px-5 ps-4"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasAttachment"
              aria-controls="offcanvasAttachment"
            >
              <img src="/assets/file-black.svg" alt="" />
              <span className="file text-primary ms-3">File library</span>
            </a>
          </li>
        </ul>
      </div>
      <div
        className="offcanvas offcanvas-end p-3"
        tabIndex="-1"
        id="offcanvasAttachment"
        aria-labelledby="offcanvasAttachmentLabel"
      >
        <div className="offcanvas-header">
          <p className="mb-0 fs-15px fw-medium" id="offcanvasRightLabel">
            Browse files from library
          </p>

          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          <p className="text-secondary fs-13px">Choose files from file library to attach</p>
          <div className="d-flex justify-content-between">
            <p className="text-primary fw-medium">Select files</p>
            <a href="/#" className="fs-13px text-notification-blue">
              <img className="pe-2" src="/assets/file-library.svg" alt="" />
              File library
            </a>
          </div>
          <div>
            <SearchWithBorder
              placeholder
              Text="Search file"
              onChange={() => {}}
              clearBtn={() => {}}
            />
          </div>

          <div className="mt-3">
            <AccordionFileAttachment
              image="/assets/folder-active.svg"
              title="FGS folder"
              id="accordionFGS"
              parent="#accordionFGS"
              collapseId="fgsFolder"
              collapseTarget="#fgsFolder"
              color="blue-active"
              visibility="show"
              expand="true"
              setAttachedFilesDetails={setAttachedFilesDetails}
              attachedFilesDetails={attachedFilesDetails}
              parentId={1}
            />

            {/* </AccordionFileAttachment> */}

            <AccordionFileAttachment
              image="/assets/folder-simple.svg"
              title="Issue attachments"
              id="accordionIssue"
              parent="#accordionIssue"
              collapseId="issueFolder"
              collapseTarget="#issueFolder"
              color="primary"
              visibility=" "
              expand="false"
              collapse="collapsed"
              setAttachedFilesDetails={setAttachedFilesDetails}
              attachedFilesDetails={attachedFilesDetails}
              parentId={2}
            />

            {/* </AccordionFileAttachment> */}
            <AccordionFileAttachment
              image="/assets/folder-simple.svg"
              title="User documents"
              id="accordionUser"
              parent="#accordionUser"
              collapseId="userFolder"
              collapseTarget="#userFolder"
              color="primary"
              visibility=" "
              expand="false"
              collapse="collapsed"
              setAttachedFilesDetails={setAttachedFilesDetails}
              attachedFilesDetails={attachedFilesDetails}
              parentId={3}
            />

            {/* </AccordionFileAttachment> */}

            <div className="mt-3 d-flex justify-content-start border-0">
              <button
                type="button"
                id="fileAttachBtn"
                data-bs-dismiss="offcanvas"
                className="btn bg-black fw-medium fs-14px text-white px-4 py-12px"
                onClick={() => {
                  setAttachedFilesDetails({ ...attachedFilesDetails, isAttached: true });
                }}
              >
                Attach
                <span>({attachedFilesDetails.files.length})</span>
                files
              </button>

              <button
                type="button"
                className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-4 py-12px ms-3"
                data-bs-dismiss="offcanvas"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FileAttachment;
