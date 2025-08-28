import React, { useCallback, useEffect, useRef, useState } from 'react';
import Layout from '../../../../../common/layout';
import Pagination from '../../Common/Pagination';
import CallTrafficAnalysisOffCanvas from '../model/ChartFilterOffCanvas';
import UnderlyingTopHeaderStrip from './UnderlyingTopHeaderStrip';
import UnderlyingSubHeaderStrip from './UnderlyingSubHeaderStrip';
import DynamicTable from '../components/DynamicTable';
import { CallTrafficAnalysisData } from '../../../data';
import useStore from '../../../store';
import ToastSuccess from '../../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../../common/components/toast/ToastError';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/reports/style.scss';

function UnderlyingDataCallTrafficAnalysis() {
  const { toastAction, setToastAction } = useStore();
  const filterLogRef = useRef(null);
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [filters, setFilters] = useState({
    period: {
      id: 3,
      label: 'This Week',
      value: 'this week',
    },
    startDate: '2023-01-01',
    endDate: '2023-01-31',
    timezone: {
      id: 1,
      label: 'UTC+05:30 - Indian Standard Time',
      value: 'UTC+05:30',
    },
    orderBy: {
      id: 1,
      label: 'Days',
      value: 'days',
    },
    filterType: null,
    filterOperator: null,
    filterValue: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [dataPeriod, setDataPeriod] = useState('daily');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleFilterUpdate = useCallback((newFilters) => {
    filterLogRef.current = newFilters;
    setFilters(newFilters);
    setRefreshKey((prevKey) => prevKey + 1);
  }, []);

  useEffect(() => {
    if (filters.orderBy?.value === 'hours') {
      setDataPeriod('hourly');
    } else if (filters.orderBy?.value === 'days') {
      setDataPeriod('daily');
    } else if (filters.orderBy?.value === 'months') {
      setDataPeriod('monthly');
    }

    if (filters.period) {
      switch (filters.period.value) {
        case 'today':
        case 'yesterday':
          setDataPeriod('hourly');
          break;
        case 'this week':
        case 'last week':
          setDataPeriod('daily');
          break;
        case 'this month':
        case 'last month':
          setDataPeriod('weekly');
          break;
        case 'this year':
        case 'last year':
          setDataPeriod('monthly');
          break;
        default:
          // Keep existing period type
          break;
      }
    }
  }, [filters.orderBy, filters.period]);

  const handleSubHeaderDropDownItemClick = (item) => {
    switch (item.action) {
      case 'export_excel':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'export_pdf':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'export_csv':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'email_pdf':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'print':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      default:
        break;
    }
  };

  return (
    <Layout title="Gsoft Admin" headerTitle="Settings" favIcon="/favicon-admin.ico">
      <div
        className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <UnderlyingTopHeaderStrip url="#" title="Reports & Analytics" />
        <div>
          <UnderlyingSubHeaderStrip
            title="Underlying Data"
            url="/gsoft-admin/reports/"
            setShowModal={setShowModal}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            handleDropDownItemClick={handleSubHeaderDropDownItemClick}
          />
          <div
            className="rounded p-4 shadow-1 border bg-white scroll-custom underlying-data-body"
            style={{ height: 'calc(100vh - 213px)' }}
          >
            <DynamicTable data={CallTrafficAnalysisData} />
            <div className="mb-2">
              <Pagination />
            </div>
          </div>
        </div>
      </div>
      <CallTrafficAnalysisOffCanvas
        show={showModal.isVisible && showModal.type === 'chart-filter-canvas'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        onSubmit={handleFilterUpdate}
        isLoading={false}
      />
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default UnderlyingDataCallTrafficAnalysis;
