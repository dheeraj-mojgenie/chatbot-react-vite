import React, { useEffect, useState } from 'react';
import EditableGrid from './EditableGrid';
import SearchWithBorder from '../../Common/SearchWithBorder';
import {
  TaxesSettingsLists,
  UpdateTaxesSettings,
} from '../../../../../common/api-collection/InvoiceTemplates';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import Pagination from '../../../../CommVoice/components/pagination/Pagination';

function TaxSettingsTabContent({ formik, setToastAction }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(false);
  const [taxesSettingsLists, setTaxesSettingsLists] = useState({
    data: [],
    meta: {},
    loading: false,
  });

  const handlePaginationFunction = (data) => {
    setPage(data);
  };

  const showToast = (message, type) => {
    setToastAction({
      isVisible: true,
      message,
      type,
    });
  };

  const getErrorMessage = (error) => {
    if (error?.response?.status === 500) {
      return 'Server error occurred. Please try again.';
    }
    if (error?.response?.status === 404) {
      return 'Tax setting not found.';
    }
    if (error?.response?.data?.message) {
      return error.response.data.message;
    }
    if (error?.response?.data?.errors) {
      const { errors } = error.response.data;
      return Object.values(errors).flat().join(', ');
    }
    return 'Something went wrong!';
  };

  const updateTaxSettings = async (updatedData, editRowId) => {
    const data = {
      type: 'coupons',
      attributes: {
        id: parseInt(editRowId, 10),
        country_id: updatedData.countryId || 2,
        autopay_tax: parseFloat(updatedData.autoPayTax) || 0,
        transfer_tax: parseFloat(updatedData.wireTransferTax) || 0,
      },
    };

    try {
      await UpdateTaxesSettings(data, parseInt(editRowId, 10));
      showToast('Tax settings updated successfully', 'success');
      setRefreshKey((pre) => !pre);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showToast(errorMessage, 'failed');
      throw error;
    }
  };

  useEffect(() => {
    setTaxesSettingsLists({
      data: [],
      meta: {},
      loading: true,
    });
    const loadTaxSettings = async () => {
      try {
        const response = await TaxesSettingsLists(searchTerm, page);
        if (response?.data && Array.isArray(response.data)) {
          const transformedData = response.data.map((item) => ({
            ...item,
            autoPayTax: item.attributes?.autopay_tax || '',
            wireTransferTax: item.attributes?.transfer_tax || '',
            name: item.attributes?.name || 'Tax',
            countryId: item.attributes?.country_id || 2,
          }));
          setTaxesSettingsLists({
            data: transformedData,
            meta: response?.meta,
            loading: false,
          });
        }
      } catch (error) {
        showToast('Failed to load tax settings', 'failed');
        setTaxesSettingsLists({
          data: [],
          meta: {},
          loading: false,
        });
      }
    };

    loadTaxSettings();
  }, [refreshKey, searchTerm, page]);

  return (
    <div>
      <div className="d-flex align-items-md-center justify-content-md-between mb-3 flex-md-row flex-column gap-md-0 gap-3">
        <h4 className="fs-14px fw-500 m-0">Tax Settings</h4>
        {/* <div>
          <SearchWithBorder
            placeholderText="Search"
            searchTerm={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            clearBtn={(e) => setSearchTerm(e)}
          />
        </div> */}
      </div>
      <div>
        <EditableGrid
          searchTerm={searchTerm}
          formik={formik}
          showToast={showToast}
          taxesSettingsLists={taxesSettingsLists}
          updateTaxSettings={updateTaxSettings}
        />
      </div>

      {taxesSettingsLists?.loading && (
        <div
          style={{
            width: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '50px',
            paddingBottom: '20px',
          }}
        >
          <SpinningLoader />
        </div>
      )}

      {taxesSettingsLists?.data?.length === 0 && !taxesSettingsLists?.loading && (
        <NoMatchingRecords title="No data found" />
      )}

      {taxesSettingsLists?.data?.length !== 0 && !taxesSettingsLists?.loading && (
        <div className="mt-2">
          <Pagination
            handlePagination={handlePaginationFunction}
            count={taxesSettingsLists?.meta?.pagination?.count}
            currentPage={taxesSettingsLists?.meta?.pagination?.current_page}
            perPage={taxesSettingsLists?.meta?.pagination?.per_page}
            totalPages={taxesSettingsLists?.meta?.pagination?.total_pages}
          />
        </div>
      )}
    </div>
  );
}

export default TaxSettingsTabContent;
