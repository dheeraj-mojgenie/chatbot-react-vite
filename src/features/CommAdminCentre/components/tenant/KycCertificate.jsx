/* eslint-disable react/jsx-curly-newline */
/* eslint-disable implicit-arrow-linebreak */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PdfAndImagePreview from './PdfAndImagePreview';

function KycCertificate({ status, docUrl, setIsModalOpen }) {
  const navigate = useNavigate();

  // Function to handle direct file download
  const handleDownload = async (url, filename = 'document') => {
    try {
      // For same-origin requests or CORS-enabled resources
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors', // Try CORS first
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();

      // Get file extension from URL or content type
      const contentType = response.headers.get('content-type') || '';
      let extension = '';

      if (contentType.includes('pdf')) {
        extension = '.pdf';
      } else if (contentType.includes('image/jpeg') || contentType.includes('image/jpg')) {
        extension = '.jpg';
      } else if (contentType.includes('image/png')) {
        extension = '.png';
      } else if (contentType.includes('image/gif')) {
        extension = '.gif';
      } else if (contentType.includes('image/webp')) {
        extension = '.webp';
      } else {
        // Fallback: get extension from URL
        const urlParts = url.split('.');
        const urlExtension = urlParts[urlParts.length - 1]?.toLowerCase().split('?')[0];
        if (urlExtension && ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'webp'].includes(urlExtension)) {
          extension = `.${urlExtension}`;
        } else {
          extension = '.pdf'; // Default fallback
        }
      }

      // Create blob URL and trigger download
      const blobUrl = URL.createObjectURL(blob);
      const downloadLink = document.createElement('a');
      downloadLink.href = blobUrl;
      downloadLink.download = filename + extension;
      downloadLink.style.display = 'none';

      // Add to DOM, click, and remove
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      // Clean up the blob URL
      setTimeout(() => URL.revokeObjectURL(blobUrl), 100);
    } catch (error) {
      // Fallback method: Try using a simple download link approach
      try {
        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = filename;
        downloadLink.setAttribute('target', '_blank');
        downloadLink.style.display = 'none';

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      } catch (fallbackError) {
        // Last resort: open in new tab
        window.open(url, '_blank');
      }
    }
  };

  const statusConfig = {
    pending: {
      backgroundColor: '#F9942233',
      color: '#C55C21',
      text: 'Pending',
      buttons: (
        <>
          <button
            type="button"
            className="boxed-icon"
            onClick={() => handleDownload(docUrl, 'Agreement_service_2023')}
            title="Download file"
          >
            <img src="/tenant/download.svg" alt="Download" />
          </button>
          <button
            type="button"
            className="button__black"
            onClick={() =>
              setIsModalOpen({
                isVisible: true,
                type: 'approve-certificate',
                fileName: 'Service Agreement.pdf',
              })
            }
          >
            Approve
          </button>
          <button
            type="button"
            className="button__white"
            onClick={() =>
              setIsModalOpen({
                isVisible: true,
                type: 'reject-certificate',
                fileName: 'Service Agreement.pdf',
              })
            }
          >
            Reject
          </button>
        </>
      ),
    },
    verified: {
      backgroundColor: '#DDEFE2',
      text: (
        <>
          <img src="/tenant/green-circle-tick.svg" className="me-2" alt="" />
          Verified
        </>
      ),
      buttons: (
        <>
          <a href="#/" className="fs-13px m-0 d-block" style={{ color: '#333333' }}>
            <img src="/tenant/message-text-notification.svg" className="me-2" alt="" />
            Notes
          </a>
          <button
            type="button"
            className="boxed-icon"
            onClick={() => handleDownload(docUrl, 'Agreement_service_2023')}
            title="Download file"
          >
            <img src="/tenant/download.svg" alt="Download" />
          </button>
        </>
      ),
    },
    rejected: {
      backgroundColor: '#FFDCDC',
      text: (
        <>
          <img src="/tenant/alert.svg" className="me-2" alt="" />
          Rejected
        </>
      ),
      buttons: (
        <>
          <a href="#/" className="fs-13px m-0 d-block" style={{ color: '#333333' }}>
            <img src="/tenant/message-text-notification.svg" className="me-2" alt="" />
            Notes
          </a>
          <button
            type="button"
            className="boxed-icon"
            onClick={() => handleDownload(docUrl, 'Agreement_service_2023')}
            title="Download file"
          >
            <img src="/tenant/download.svg" alt="Download" />
          </button>
        </>
      ),
    },
  };

  const { backgroundColor, color, text, buttons } = statusConfig[status] || {};

  return (
    <div style={{ height: '100%' }}>
      {status && (
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div>
              <a
                href="#/"
                className="boxed-icon-grey"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(-1);
                }}
              >
                <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
              </a>
            </div>
            <div>
              <h4 className="fw-500 m-0 fs-15px">
                Agreement_service_2023.pdf{' '}
                <span className="fw-normal text-secondary">(Starstruck Solutions)</span>
              </h4>
            </div>
            <div>
              <span className="px-2 py-1 rounded d-inline-block" style={{ backgroundColor, color }}>
                {text}
              </span>
            </div>
          </div>
          <div className="d-flex gap-3 align-items-center">{buttons}</div>
        </div>
      )}
      <div
        className="w-100 p-3 rounded mt-3 d-flex align-items-center justify-content-center"
        style={{ backgroundColor: '#E9E9E9', height: 'auto' }}
      >
        <PdfAndImagePreview url={docUrl} />
      </div>
    </div>
  );
}

export default KycCertificate;
