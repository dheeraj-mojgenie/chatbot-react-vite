/* eslint-disable indent */
/* eslint-disable no-nested-ternary */
/* eslint-disable consistent-return */
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import moment from 'moment';
import {
  ListPaginatedCallReports,
  ToggleFavoriteCallReport,
} from '../../../common/api-collection/Telephony/Reports/CallReport';
import { CallReportsList, EmailReportUsers } from '../data/chart-data';
import Layout from '../../../common/layout';
import ReportListItem from '../components/ReportListItem';
import Pagination from '../../CommVoice/components/pagination/Pagination';
import ReportsSidebar from '../components/ReportsSidebar';
import ReportsTabHeader from '../components/ReportsTabHeader';
import ToastCustom from '../../CommVoiceAdmin/components/call-back-list/ToastCustom';
import ExportEmailModal from '../components/ExportEmailModal';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import DocumentationListItem from '../components/DocumentationListItem';
import AnalyticsPrint from './AnalyticsPrint';
import useStore from '../store';
import '../../../styles/scss/pages/analytics-dashboard/analytics_dashboard.scss';
import '../../../styles/scss/pages/analytics-dashboard/system-report-share-offcanvas.scss';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';

function AnalyticsDashboard() {
  const location = useLocation();
  const printContentRef = useRef();
  const { activeTab, setActiveTab } = useStore();
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState({
    '#call-reports': '',
    '#favourite-reports': '',
    '#sms-reports': '',
  });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 991);
  const [show, setShow] = useState({ isVisible: false, type: '' });
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [callReports, setCallReports] = useState({
    data: [],
    pagination: {},
    isLoading: true,
    page: 1,
  });
  const [page, setPage] = useState({
    type: location.hash,
    callReportsPage: 1,
    smsReportsPage: 1,
    favoriteReportsPage: 1,
  });
  const [toastState, setToastState] = useState({
    isVisible: false,
    message: '',
    statusCode: '',
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 991;
      setIsMobile(mobile);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSearch = useCallback(
    (value) => {
      const currentHash = location.hash || '#call-reports';
      setSearchTerm((prev) => ({
        ...prev,
        [currentHash]: value,
      }));
    },
    [location.hash]
  );

  const handleExport = useCallback((type) => {
    let message = '';
    if (type === 'excel') {
      message = 'Successfully exported as excel';
    } else if (type === 'pdf') {
      message = 'Successfully exported as PDF';
    } else if (type === 'csv') {
      message = 'Successfully exported as csv';
    }
    if (message) {
      setToastState({
        isVisible: true,
        message,
        statusCode: '',
      });
    }
  }, []);

  const handleSelectAction = useCallback((type) => {
    setShow({ isVisible: true, type });
  }, []);

  const handleRemoveSelectedUSer = useCallback((userId) => {
    setSelectedUsers((prev) => prev.filter((user) => user.id !== userId));
  }, []);

  const handleSelectedUSer = useCallback((user) => {
    setSelectedUsers((prev) => {
      const userExists = prev.some((u) => u.id === user.id);
      if (!userExists) {
        return [...prev, user];
      }
      return prev;
    });
  }, []);

  const handleEmailReport = useCallback(() => {
    setSelectedUsers([]);
    setShow({ isVisible: false, type: '' });
    setToastState({
      isVisible: true,
      message: 'Report has been sent successfully',
      statusCode: '',
    });
  }, []);

  const handleClose = useCallback(() => {
    setSelectedUsers([]);
    setShow({ isVisible: false, type: '' });
  }, []);

  const handlePaginationFunction = useCallback(
    (pageNumber) => {
      const currentHash = location.hash;
      if (currentHash === '#call-reports') {
        setPage((prev) => ({ ...prev, type: currentHash, callReportsPage: pageNumber }));
      } else if (currentHash === '#sms-reports') {
        setPage((prev) => ({ ...prev, type: currentHash, smsReportsPage: pageNumber }));
      } else if (currentHash === '#favourite-reports') {
        setPage((prev) => ({ ...prev, type: currentHash, favoriteReportsPage: pageNumber }));
      }
    },
    [location.hash]
  );

  const handleUpdateFavorites = useCallback((isFavorite, id) => {
    const data = {
      type: 'reports',
      attributes: {
        id: parseInt(id, 10),
        is_favourite: isFavorite,
      },
    };
    ToggleFavoriteCallReport(id, data)
      ?.then(() => {
        setLastUpdated(Date.now());
        setToastState({
          isVisible: true,
          message: 'update favorite status',
          statusCode: 'success',
        });
      })
      .catch(() => {
        setToastState({
          isVisible: true,
          message: 'Failed to update favorite status',
          statusCode: 'error',
        });
      });
  }, []);

  const handleShowPrintPreview = useCallback((visible) => {
    setShowPrintPreview(visible);
  }, []);

  function updateReportsWithUrls(reportsArray) {
    const urlMap = CallReportsList.reduce((acc, item) => {
      acc[item.id] = item.url;
      return acc;
    }, {});
    return reportsArray.map((report) => {
      const url = urlMap[report.id];
      return {
        ...report,
        attributes: {
          ...report.attributes,
          url: url || null,
        },
      };
    });
  }

  const fetchCallReports = useCallback(async () => {
    setCallReports((prev) => ({ ...prev, isLoading: true }));
    try {
      const currentHash = location.hash || '#call-reports';
      const searchKey = searchTerm[currentHash] || '';

      const response = await ListPaginatedCallReports(
        searchKey,
        page[`${currentHash.replace('#', '')}Page`],
        ''
      );

      const updatedReports = updateReportsWithUrls(response?.data);
      setCallReports({
        data: updatedReports || [],
        pagination: response?.meta?.pagination || {},
        isLoading: false,
        page: page[`${currentHash.replace('#', '')}Page`],
      });
    } catch (error) {
      setCallReports((prev) => ({
        ...prev,
        isLoading: false,
        data: [],
        pagination: {},
      }));
    }
  }, [page, searchTerm, location.hash]);

  useEffect(() => {
    setPage((prev) => ({ ...prev, type: location.hash }));
    if (isMobile && location.hash) {
      setActiveTab({ tab: location.hash, menu: '', active: false });
    } else {
      setActiveTab({ tab: location.hash, menu: '', active: true });
    }
  }, [isMobile]);

  useEffect(() => {
    fetchCallReports();
    return undefined;
  }, [fetchCallReports, lastUpdated]);

  useEffect(() => {
    if (toastState.isVisible) {
      const timer = setTimeout(() => {
        setToastState((prev) => ({ ...prev, isVisible: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastState.isVisible]);

  const shouldShowSidebar = () => {
    if (!isMobile) return true;
    return !activeTab?.active;
  };

  const shouldShowMainContent = () => {
    if (!isMobile) return true;
    return activeTab?.active;
  };

  return (
    <>
      <Layout title="comm voice" headerTitle="Analytic Reports" active="/app/analytics-dashboard">
        <div className="main__wrapper">
          <div className="main__wrapper__inner container-fluid">
            {!showPrintPreview && (
              <div className="row">
                {shouldShowSidebar() && (
                  <ReportsSidebar
                    type={location?.hash}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                  />
                )}
                {shouldShowMainContent() && (
                  <div
                    className={`${
                      isMobile ? 'col-12' : shouldShowSidebar() ? 'col-lg-9 ps-lg-1' : 'col-12'
                    } analytics__main__wrap__outer d-lg-block`}
                  >
                    <div className="analytics__main__wrap p-3 bg-white rounded shadow-1 desktop-scroll-custom">
                      <ReportsTabHeader
                        searchTerm={searchTerm[location.hash || '#call-reports']}
                        handleSearch={handleSearch}
                        pageType={location.hash}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        isMobile={isMobile}
                      />
                      <div>
                        {!callReports?.isLoading &&
                          (location?.hash === '#call-reports' || location?.hash === '') &&
                          callReports?.data?.length > 0 &&
                          callReports?.data?.map((e, index) => (
                            <ReportListItem
                              key={`${e.id}-${index}`}
                              id={e.id}
                              title={e?.attributes?.name}
                              image="/assets/call__report__icon__big__new.svg"
                              url={e?.attributes?.url}
                              updatedOn={moment(e?.attributes?.updated_at).format('DD/MM/YYYY')}
                              isFavorite={e?.attributes?.is_favourite}
                              handleExport={handleExport}
                              handleSelectAction={handleSelectAction}
                              handleUpdateFavorites={handleUpdateFavorites}
                              setShowPrintPreview={handleShowPrintPreview}
                            />
                          ))}

                        {!callReports?.isLoading &&
                          location?.hash === '#sms-reports' &&
                          []?.map((e, index) => (
                            <ReportListItem
                              id={e.id}
                              key={`sms-${index}`}
                              title={e?.attributes?.name}
                              image="/assets/call__report__icon__big__new.svg"
                              url={e?.attributes?.url}
                              updatedOn={moment(e?.attributes?.updated_at).format('DD/MM/YYYY')}
                              isFavorite={e?.attributes?.is_favourite}
                              handleExport={handleExport}
                              handleSelectAction={handleSelectAction}
                              pageType={page?.type}
                              handleUpdateFavorites={handleUpdateFavorites}
                            />
                          ))}

                        {!callReports?.isLoading &&
                          location?.hash === '#favourite-reports' &&
                          callReports?.data
                            ?.filter((e) => e?.attributes?.is_favourite)
                            ?.map((e, index) => (
                              <ReportListItem
                                id={e.id}
                                key={`fav-${index}`}
                                title={e?.attributes?.name}
                                image="/assets/favourite__report__icon.svg"
                                url={e?.attributes?.url}
                                updatedOn={moment(e?.attributes?.updated_at).format('DD/MM/YYYY')}
                                handleExport={handleExport}
                                handleSelectAction={handleSelectAction}
                                isFavorite={e?.attributes?.is_favourite}
                                isExportDisabled
                                isCustomiseReportDisabled
                                handleUpdateFavorites={handleUpdateFavorites}
                                setShowPrintPreview={handleShowPrintPreview}
                              />
                            ))}

                        {!callReports?.isLoading && location?.hash === '#documentation' && (
                          <DocumentationListItem title="Documentation" />
                        )}

                        {callReports?.isLoading && (
                          <div
                            className="d-flex justify-content-center align-items-center mb-2"
                            style={{ width: '100%' }}
                          >
                            <SpinningLoader />
                          </div>
                        )}

                        {!callReports?.isLoading &&
                          (location?.hash === '#call-reports' || location?.hash === '') &&
                          callReports?.data?.length === 0 && (
                            <NoMatchingRecords title="No charts available" />
                          )}

                        {!callReports?.isLoading &&
                          location?.hash === '#sms-reports' &&
                          []?.length === 0 && (
                            <NoMatchingRecords title="No SMS Reports Available" />
                          )}

                        {!callReports?.isLoading &&
                          location?.hash === '#favourite-reports' &&
                          callReports?.data?.filter((e) => e?.attributes?.is_favourite)?.length ===
                            0 && <NoMatchingRecords title="No Favourite Reports Available" />}
                      </div>

                      {/* Pagination for Call Reports */}
                      {!callReports?.isLoading &&
                        (location?.hash === '#call-reports' || location?.hash === '') &&
                        callReports?.data?.length > 0 && (
                          <div className="pagination__outer">
                            <Pagination
                              total={callReports.pagination?.total}
                              count={callReports.pagination?.count}
                              currentPage={callReports.pagination?.current_page}
                              perPage={callReports.pagination?.per_page}
                              totalPages={callReports.pagination?.total_pages}
                              handlePagination={handlePaginationFunction}
                            />
                          </div>
                        )}

                      {/* Pagination for SMS Reports */}
                      {!callReports?.isLoading &&
                        location?.hash === '#sms-reports' &&
                        []?.length > 0 && (
                          <div className="pagination__outer">
                            <Pagination
                              total={callReports.pagination?.total}
                              count={callReports.pagination?.count}
                              currentPage={callReports.pagination?.current_page}
                              perPage={callReports.pagination?.per_page}
                              totalPages={callReports.pagination?.total_pages}
                              handlePagination={handlePaginationFunction}
                            />
                          </div>
                        )}

                      {/* Pagination for Favorite Reports */}
                      {!callReports?.isLoading &&
                        location?.hash === '#favourite-reports' &&
                        callReports?.data?.filter((e) => e?.attributes?.is_favourite).length !==
                          0 && (
                          <div className="pagination__outer">
                            <Pagination
                              count={
                                callReports?.data?.filter((e) => e?.attributes?.is_favourite).length
                              }
                              currentPage={callReports.pagination?.current_page}
                              perPage={callReports.pagination?.per_page}
                              totalPages={callReports.pagination?.total_pages}
                              handlePagination={handlePaginationFunction}
                            />
                          </div>
                        )}
                    </div>
                  </div>
                )}
              </div>
            )}
            {showPrintPreview && (
              <AnalyticsPrint
                show={showPrintPreview}
                onClose={() => setShowPrintPreview(false)}
                printContentRef={printContentRef}
              />
            )}
          </div>
        </div>
      </Layout>

      <ToastCustom
        isVisible={toastState?.isVisible}
        message={toastState?.message}
        statusCode={toastState?.statusCode}
        onClose={() => {
          setToastState({
            isVisible: false,
            message: '',
            statusCode: '',
          });
        }}
      />

      <ExportEmailModal
        show={show?.type === 'email-report' && show?.isVisible}
        selectedUsers={selectedUsers}
        users={EmailReportUsers}
        handleSelectedUSer={handleSelectedUSer}
        handleRemoveSelectedUSer={handleRemoveSelectedUSer}
        handleEmailReport={handleEmailReport}
        handleClose={handleClose}
      />
    </>
  );
}

export default AnalyticsDashboard;
