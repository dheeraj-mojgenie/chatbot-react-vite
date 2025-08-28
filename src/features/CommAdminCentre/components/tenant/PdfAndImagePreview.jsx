import React, { useState, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function PdfAndImagePreview({ url }) {
  const [pages, setNumPages] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [content, setContent] = useState(null);
  const [contentType, setContentType] = useState(null);
  const containerRef = useRef(null);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 3;

  const isImageUrl = (imageUrl) => {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];
    return imageExtensions.some((ext) => imageUrl.toLowerCase().endsWith(ext));
  };

  const isPdfUrl = (pdfUrl) => pdfUrl.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (isImageUrl(url)) {
          setContentType('image');
          setContent(url);
        } else if (isPdfUrl(url)) {
          setContentType('pdf');
          const response = await fetch(`https://cors-anywhere.herokuapp.com/${url}`, {
            headers: { Accept: 'application/pdf' },
          });
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

          const blob = await response.blob();
          setContent(blob);
        } else {
          throw new Error('Unsupported file type. Please provide a PDF or image URL.');
        }
      } catch (err) {
        setError(err.message || 'Failed to load file.');
        if (retryCount < MAX_RETRIES) {
          setTimeout(() => setRetryCount((prev) => prev + 1), 2000 * (retryCount + 1));
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (url) fetchContent();
  }, [url, retryCount]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);
    setError(null);
  };

  const onDocumentLoadError = () => {
    setIsLoading(false);
    setError('Unable to load PDF. Please try again later.');
  };

  const renderContent = () => {
    if (error) {
      return (
        <div className="text-center p-4 space-y-4">
          <p className="text-red-500">{error}</p>
          {retryCount < MAX_RETRIES && (
            <button
              type="button"
              onClick={() => setRetryCount((prev) => prev + 1)}
              className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600 transition-colors"
            >
              Retry Loading
            </button>
          )}
        </div>
      );
    }

    if (contentType === 'image') {
      return (
        <div className="d-flex justify-content-center align-items-center w-100 rounded">
          <img
            src={content}
            alt="Preview"
            className="img-fluid rounded shadow"
            style={{ maxHeight: '80vh', objectFit: 'contain' }}
            onError={() => setError('Failed to load image.')}
          />
        </div>
      );
    }

    if (contentType === 'pdf' && content) {
      return (
        <div className="w-100 d-flex flex-column align-items-center">
          <Document
            file={content}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
          >
            {Array.from(new Array(pages), (_, index) => {
              const pageNumber = index + 1;
              return (
                <div key={pageNumber} className="mb-3 shadow rounded overflow-hidden">
                  <Page
                    pageNumber={pageNumber}
                    renderTextLayer
                    renderAnnotationLayer
                    width={Math.min(window.innerWidth * 0.7, 800)}
                  />
                </div>
              );
            })}
          </Document>
          {pages && <div className="text-center text-muted mt-3 small">Total Pages: {pages}</div>}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="w-100" ref={containerRef}>
      {isLoading && (
        <div
          className="w-100 d-flex justify-content-center align-items-center"
          style={{ height: '200px' }}
        >
          <SpinningLoader />
        </div>
      )}
      {!isLoading && renderContent()}
    </div>
  );
}

export default PdfAndImagePreview;
