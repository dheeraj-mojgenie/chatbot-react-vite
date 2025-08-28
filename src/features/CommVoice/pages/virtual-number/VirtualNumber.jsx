import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import Layout from '../../../../common/layout';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import VirtualNumberList from '../../components/virtual-number/VirtualNumberList';
import Pagination from '../../components/virtual-number/common/Pagination';
import DeleteVirtualNumber from '../../components/virtual-number/DeleteVirtualNumber';
import useStore from '../../store/store';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import {
  VendorNumberPlanRecordsList,
  VendorNumberPlanRecordsDelete,
} from '../../../../common/api-collection/Telephony/VirtualNumber';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import { ListCallFlows } from '../../../../common/api-collection/Telephony/CallFlow';

function VirtualNumber() {
  const { toastAction, setToastAction } = useStore();
  const [virtualNumber, setVirtualNumber] = useState({
    data: [],
    filteredData: [],
    links: {},
    meta: {},
    isLoading: false,
    included: [],
  });
  const [page, setPage] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState({
    numberType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    numberType: '',
    isEnable: '',
  });
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: ' ' });
  const [isLoading, setIsLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [normalizedData, setNormalizedData] = useState();
  const [callFlowList, setCallFlowList] = useState();
  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      numberType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      numberType: null,
      isEnable: null,
    });
    setActiveFilter({ numberType: '', isEnable: '', carrierGroup: '' });
  };

  const handleApplyFilter = () => {
    const { numberType, isEnable } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      numberType: numberType?.attributes?.name ?? '',
      isEnable: isEnable?.value ?? '',
    });
  };

  useEffect(() => {
    ListCallFlows()?.then((response) => {
      setCallFlowList(response?.data);
    });
  }, []);

  useEffect(() => {
    setVirtualNumber({ isLoading: true });
    VendorNumberPlanRecordsList(
      searchTerm,
      page,
      activeFilter?.numberType,
      activeFilter?.isEnable
    )?.then((response) => {
      setVirtualNumber({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
      });
      setNormalizedData(normalize(response));
    });
  }, [searchTerm, page, refresh, activeFilter?.numberType, activeFilter?.isEnable]);

  const handleDeleteVirtualNumber = () => {
    setIsLoading(true);
    VendorNumberPlanRecordsDelete(parseInt(isModalOpen?.id, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully delete number plan records',
          type: 'success',
        });
        setRefresh(!refresh);
        setIsLoading(false);
        setIsModalOpen({ isVisible: false, type: '' });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setIsLoading(false);
        setIsModalOpen({ isVisible: false, type: '' });
      });
  };

  return (
    <Layout
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
      active="/app/comm-telephony/virtual-number"
      title="comm voice"
      headerTitle="Admin Settings"
      favIcon="/favicon-voice.ico"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link to="/settings" className="d-flex justify-content-center">
                    <img src="/assets/leftback.svg" alt="" />
                  </Link>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2">
                    <Link to="/settings" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>
                    Virtual number
                  </h5>
                  <p className="mb-0 text-secondary">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean bibendum, magna
                    nec vestibulum molestie, lectus neque
                  </p>
                </div>
              </div>
              <div className="equal-pad scroll-custom pb-3 scroll-roles-virtual mt-1">
                <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row px-1">
                  <div className="col-lg-4 col-sm-4 col-10">
                    <SearchWithBorder
                      placeholderText="Search User"
                      searchTerm={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                      }}
                      clearBtn={() => {
                        setSearchTerm('');
                      }}
                    />
                  </div>
                  <div className="col-lg-5 col-sm-5 col-2">
                    <FilterDropdown
                      onApplyFilter={handleApplyFilter}
                      onClearFilter={handleClearFilter}
                      onCloseFilter={handleCloseFilter}
                    >
                      <FilterOption
                        label="Type"
                        selectedOptionName={
                          selectedFilter?.numberType
                            ? selectedFilter?.numberType?.attributes?.name
                            : 'All'
                        }
                      >
                        {[
                          { id: 1, attributes: { name: 'All' }, value: '' },
                          { id: 2, attributes: { name: 'Organization admin' }, value: '' },
                          { id: 3, attributes: { name: 'Product admin' }, value: '' },
                          { id: 4, attributes: { name: 'Agent' }, value: '' },
                          { id: 5, attributes: { name: 'Supervisor' }, value: '' },
                        ]?.map((item) => (
                          <li
                            key={item?.id}
                            onClick={() => {
                              setSelectedFilter({
                                ...selectedFilter,
                                numberType: item,
                              });
                            }}
                            className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                              selectedFilter?.numberType &&
                              selectedFilter?.numberType?.id === item?.id
                                ? 'active'
                                : ''
                            }`}
                            style={{ padding: '10px', marginBottom: '2px' }}
                          >
                            {item?.attributes?.name}
                          </li>
                        ))}
                      </FilterOption>

                      <FilterOption
                        label="Enabled/Disabled"
                        selectedOptionName={
                          selectedFilter?.isEnable
                            ? selectedFilter?.isEnable?.attributes?.name
                            : 'All'
                        }
                      >
                        {[
                          { id: 1, attributes: { name: 'Active' }, value: true },
                          { id: 2, attributes: { name: 'Inactive' }, value: false },
                        ]?.map((status) => (
                          <li
                            key={status?.id}
                            onClick={() => {
                              setSelectedFilter({
                                ...selectedFilter,
                                isEnable: status,
                              });
                            }}
                            className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                              selectedFilter?.isEnable &&
                              selectedFilter?.isEnable?.id === status?.id &&
                              'active'
                            }`}
                            style={{ padding: '10px', marginBottom: '2px' }}
                          >
                            {status?.attributes?.name}
                          </li>
                        ))}
                      </FilterOption>
                    </FilterDropdown>
                  </div>
                  <div className="col-lg-3 col-sm-3 col-12 mt-4 mt-lg-0 mt-sm-0 text-end">
                    <Link
                      to="/comm-telephony/buy-virtual-number/"
                      id="buyNumber"
                      className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
                    >
                      Buy Number
                    </Link>
                  </div>
                  <div />
                </div>
                <div className="table-responsive">
                  <table className="table table-width-mobile">
                    <thead>
                      <tr>
                        <th scope="col">Virtual number</th>
                        <th scope="col">Region</th>
                        <th scope="col">Type</th>
                        <th scope="col">Voice/SMS</th>
                        <th scope="col">Call flows</th>
                        <th scope="col" />
                      </tr>
                    </thead>
                    <tbody>
                      {!virtualNumber?.isLoading &&
                        virtualNumber?.data?.map((item) => (
                          <VirtualNumberList
                            virtualNumberId={item?.id}
                            rolesIcon="/assets/dots-icon.svg"
                            telNumber={item?.attributes?.number}
                            countryName={`${
                              normalizedData?.country[item?.attributes?.country_id]?.attributes
                                ?.name
                            } , ${
                              normalizedData?.state[item?.attributes?.state_id]?.attributes?.name
                            }`}
                            voiceType={item?.voiceType || '_'}
                            virtualType={item?.attributes?.type || '_'}
                            callFlowId={item?.attributes?.call_flow_id}
                            callFlowList={callFlowList || []}
                            setIsModalOpen={setIsModalOpen}
                          />
                        ))}
                    </tbody>
                  </table>
                </div>
                {virtualNumber?.isLoading && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: '10px',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                )}
                {!virtualNumber?.isLoading && virtualNumber?.data?.length === 0 && (
                  <NoMatchingRecords />
                )}
                {virtualNumber?.meta?.pagination != null && virtualNumber?.data?.length > 0 && (
                  <Pagination
                    handlePagination={handlePaginationFunction}
                    currentPage={virtualNumber?.meta?.pagination?.current_page}
                    totalPages={virtualNumber?.meta?.pagination?.total_pages}
                    count={virtualNumber?.meta?.pagination?.count}
                    perPage={virtualNumber?.meta?.pagination?.per_page}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <DeleteVirtualNumber
          isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-vertical-number'}
          onClose={() => {
            setIsModalOpen({ isVisible: false, type: '' });
          }}
          isLoading={isLoading}
          actionKey={handleDeleteVirtualNumber}
          title={isModalOpen?.title}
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
      </div>
    </Layout>
  );
}

export default VirtualNumber;
