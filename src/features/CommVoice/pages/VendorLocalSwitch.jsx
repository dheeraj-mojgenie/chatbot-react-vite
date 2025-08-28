import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import moment from 'moment';
import normalize from 'json-api-normalizer';
import {
  BulkDeleteSwitch,
  CSVExportLocalSwitchSelected,
  CreateLocalSwitch,
  DeleteSwitch,
  DisableLocalSwitch,
  EnableLocalSwitch,
  ListPaginatedLocalSwitches,
  UpdateLocalSwitch,
} from '../../../common/api-collection/Telephony/LocalSwitches';
import { ListAllCarrierGroups } from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import { ListAllCarriers } from '../../../common/api-collection/Telephony/VendorCarriers';
import GetCountries from '../../../common/api-collection/Common/Countries';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import LocalSwitch from '../components/LocalSwitch';
import Pagination from '../components/pagination/Pagination';
import AddLocalSwitch from '../components/AddLocalSwitch';
import EditLocalSwitch from '../components/EditLocalSwitch';
import Delete from '../components/Delete';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import CommonModal from '../../../common/components/modals/CommonModal';
import { isValidIPAddress } from '../../../common/helpers/utils';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import LocalSwitchDetails from '../components/LocalSwitchDetails';

function VendorLocalSwitch({ updateCount, setToastAction }) {
  const temp = [];
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [page, setPage] = useState();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [key, setKey] = useState('');
  const [unpaginatedCarriers, setUnpaginatedCarriers] = useState([]);
  const [unpaginatedCarrierGroups, setUnpaginatedCarrierGroups] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedItemsForBulkDelete, setSelectedItemsForBulkDelete] = useState([]);
  const [normalizedData, setNormalizedData] = useState();
  const [paginatedLocalSwitchData, setPaginatedLocalSwitchData] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    carrier: null,
    carrierGroup: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    carrier: '',
    carrierGroup: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.switchName) {
      errors.switchName = 'switch name is required';
    }
    if (!data.carrierGroup) {
      errors.carrierGroup = 'select a group';
    }
    if (!data.carrierMapping) {
      errors.carrierMapping = 'select a carrier';
    }
    if (!data.switchName) {
      errors.switchName = 'switch name is required';
    }
    if (!data.switchIP) {
      errors.switchIP = 'switch ip is required';
    } else if (isValidIPAddress(data.switchIP) === false) {
      errors.switchIP = 'not a valid ip';
    }
    if (!data.switchPort) {
      errors.switchPort = 'switch port is required';
    }
    if (!data.switchRegion) {
      errors.switchRegion = 'switch region is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      switchName: '',
      carrierGroup: '',
      carrierMapping: '',
      switchIP: '',
      switchPort: '',
      switchRegion: '',
      enable: true,
    },
    validate,
    onSubmit: () => {
      setDataSubmitting(true);
      if (show?.type === 'add-switch') {
        const data = {
          type: 'telephony_vendor_local_switches',
          attributes: {
            carrier_group_id: formik?.values?.carrierGroup,
            carrier_id: formik?.values?.carrierMapping,
            name: formik?.values?.switchName,
            ip: formik?.values?.switchIP,
            port: formik?.values?.switchPort,
            region: formik?.values?.switchRegion,
            is_enabled: formik?.values?.enable,
          },
        };
        CreateLocalSwitch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created the switch',
              type: 'success',
            });
            setRefresh(!refresh);
          })
          ?.catch((error) => {
            if (error?.response?.status === 500) {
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
            setShow({ isVisible: false, type: '' });
            setDataSubmitting(false);
            formik.resetForm();
          });
      } else if (show?.type === 'edit-switch') {
        const data = {
          type: 'telephony_vendor_local_switches',
          id: parseInt(show?.switchId, 10),
          attributes: {
            carrier_group_id: formik?.values?.carrierGroup,
            carrier_id: formik?.values?.carrierMapping,
            name: formik?.values?.switchName,
            ip: formik?.values?.switchIP,
            port: formik?.values?.switchPort,
            region: formik?.values?.switchRegion,
            is_enabled: formik?.values?.enable,
          },
        };
        UpdateLocalSwitch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully edited the switch',
              type: 'success',
            });
            setRefresh(!refresh);
          })
          ?.catch((error) => {
            if (error?.response?.status === 500) {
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
            setShow({ isVisible: false, type: '' });
            setDataSubmitting(false);
            formik.resetForm();
          });
      }
    },
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      carrier: null,
      carrierGroup: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      carrier: null,
      carrierGroup: null,
      isEnable: null,
    });
    setActiveFilter({ carrier: '', isEnable: '', carrierGroup: '' });
  };

  const handleApplyFilter = () => {
    const { carrier, carrierGroup, isEnable } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      carrier: carrier?.id ?? '',
      carrierGroup: carrierGroup?.id ? parseInt(carrierGroup.id, 10) : '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleDeleteSwitch = () => {
    setDataSubmitting(true);
    DeleteSwitch(parseInt(show?.switch?.switchId, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the switch',
          type: 'success',
        });
        setShow({ isVisible: false, type: '' });
        setRefresh(!refresh);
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
        setDataSubmitting(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleBulkDelete = () => {
    if (selectedItemsForBulkDelete?.length === 0) {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Select at least one switch',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setDataSubmitting(true);
      BulkDeleteSwitch(selectedItemsForBulkDelete)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: 'You have successfully deleted the switch',
            type: 'success',
          });
          setShow({ isVisible: false, type: '' });
          setRefresh(!refresh);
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
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
          setSelectedItemsForBulkDelete([]);
        });
    }
  };

  const handleBulkSelection = (selectedSwitch) => {
    const existingItem = selectedItemsForBulkDelete.find(
      (localSwitch) => localSwitch?.id === selectedSwitch?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkDelete.filter(
        (group) => group?.id !== selectedSwitch?.id
      );
      setSelectedItemsForBulkDelete(newArray);
    } else {
      setSelectedItemsForBulkDelete([...selectedItemsForBulkDelete, selectedSwitch]);
    }
  };

  const handleBulkExport = (type) => {
    const exportData = selectedItemsForBulkDelete || [];
    CSVExportLocalSwitchSelected(exportData, type)
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Local-Switch.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully downloaded',
        });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.error?.message,
          });
        }
      })
      ?.finally(() => {
        setSelectedItemsForBulkDelete([]);
      });
  };

  const handleChangeSwitchStatus = () => {
    if (show?.type === 'enable-local-switch') {
      setDataSubmitting(true);
      EnableLocalSwitch(parseInt(show?.id, 10))
        ?.then(() => {
          setRefresh(!refresh);
        })
        ?.catch((error) => {
          if (error?.response?.status === 500) {
            setToastAction({
              isVisible: true,
              message: 'Something went wrong.',
              type: 'failed',
            });
          } else {
            setToastAction({
              isVisible: true,
              message: error?.response?.data?.message
                ? error?.response?.data?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-local-switch') {
      setDataSubmitting(true);
      DisableLocalSwitch(parseInt(show?.id, 10))
        ?.then(() => {
          setRefresh(!refresh);
        })
        ?.catch((error) => {
          if (error?.response?.status === 500) {
            setToastAction({
              isVisible: true,
              message: 'Something went wrong.',
              type: 'failed',
            });
          } else {
            setToastAction({
              isVisible: true,
              message: error?.response?.data?.message
                ? error?.response?.data?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  useEffect(() => {
    ListAllCarrierGroups()?.then((response) => {
      setUnpaginatedCarrierGroups(response?.data);
    });
    ListAllCarriers()?.then((response) => {
      setUnpaginatedCarriers(response?.data);
    });
    GetCountries()?.then((response) => {
      setCountries(response?.data);
    });
  }, []);

  useEffect(() => {
    setPaginatedLocalSwitchData({ isLoading: true });
    ListPaginatedLocalSwitches(
      key,
      page,
      activeFilter?.carrierGroup,
      activeFilter?.carrier,
      activeFilter?.isEnable
    )
      ?.then((response) => {
        updateCount(response?.meta?.pagination?.total);
        setNormalizedData(normalize(response));
        setPaginatedLocalSwitchData({ isLoading: false });
        setPaginatedLocalSwitchData({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      })
      ?.finally(() => {});
  }, [
    refresh,
    key,
    page,
    activeFilter?.carrierGroup,
    activeFilter?.carrier,
    activeFilter?.isEnable,
  ]);

  useEffect(() => {
    if (isAllSelected) {
      paginatedLocalSwitchData?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_local_switches', id: parseInt(batch?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkDelete(temp);
    } else {
      setSelectedItemsForBulkDelete([]);
    }
  }, [isAllSelected]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
          <SearchWithBorder
            placeholderText="Search Switch"
            onChange={(e) => {
              setKey(e.target.value);
            }}
            clearBtn={() => {
              setKey('');
            }}
            searchTerm={key || ''}
          />
        </div>
        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
          <FilterDropdown
            onApplyFilter={handleApplyFilter}
            onClearFilter={handleClearFilter}
            onCloseFilter={handleCloseFilter}
          >
            <FilterOption
              label="Carrier"
              selectedOptionName={
                selectedFilter?.carrier ? selectedFilter?.carrier?.attributes?.name : 'All'
              }
            >
              {unpaginatedCarriers?.map((item) => (
                <li
                  key={item?.id}
                  onClick={() => {
                    setSelectedFilter({
                      ...selectedFilter,
                      carrier: item,
                    });
                  }}
                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                    selectedFilter?.carrier && selectedFilter?.carrier?.id === item?.id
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
              label="Carrier group"
              selectedOptionName={
                selectedFilter?.carrierGroup
                  ? selectedFilter?.carrierGroup?.attributes?.name
                  : 'All'
              }
            >
              {unpaginatedCarrierGroups?.map((group) => (
                <li
                  key={group?.id}
                  onClick={() => {
                    setSelectedFilter({
                      ...selectedFilter,
                      carrierGroup: group,
                    });
                  }}
                  className={`cursor-pointer bg-titan-water-hover
                                   color-blue-active-hover rounded ${
                                     selectedFilter?.carrierGroup &&
                                     selectedFilter?.carrierGroup?.id === group?.id
                                       ? 'active'
                                       : ''
                                   }`}
                  style={{ padding: '10px', marginBottom: '2px' }}
                >
                  {group?.attributes?.name}
                </li>
              ))}
            </FilterOption>
            <FilterOption
              label="Enabled/Disabled"
              selectedOptionName={
                selectedFilter?.isEnable ? selectedFilter?.isEnable?.attributes?.name : 'All'
              }
            >
              {[
                { id: 1, attributes: { name: 'Active' }, value: true },
                { id: 2, attributes: { name: 'Inactive' }, value: false },
              ].map((status) => (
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
        <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end  gap-3">
          <a
            href="#/"
            id="newCarrier"
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier"
            onClick={(e) => {
              e.preventDefault();
              setShow({ isVisible: true, type: 'add-switch' });
            }}
          >
            Add Switch
          </a>
          <div className="dropdown">
            <a
              href="#/"
              className="hor-dots"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <img src="/assets/3-dots-horizontal.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBulkExport('csv');
                  }}
                >
                  <img src="/assets/export-black.svg" alt="" /> Export
                </a>
              </li>
              {/* <li>
                  <a
                    href="/#"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();

                      setShow({ isVisible: true, type: 'bulk-delete-switch' });
                    }}
                  >
                    <img src="/assets/Trash-img.svg" alt="" /> Delete
                  </a>
                </li> */}
            </ul>
          </div>
        </div>
      </div>
      <div className="table-responsive">
        <table className="table table-width-mobile">
          <thead>
            <tr>
              <th scope="col">
                <div className="check-box">
                  <input
                    type="checkbox"
                    id="carrierName"
                    checked={
                      selectedItemsForBulkDelete?.length === paginatedLocalSwitchData?.data?.length
                    }
                    onChange={() => {}}
                  />
                  <label
                    className="text-primary mb-0"
                    htmlFor="carrierName"
                    onClick={() => {
                      setIsAllSelected(!isAllSelected);
                    }}
                  >
                    Switch name
                  </label>
                </div>
              </th>
              <th scope="col">Region</th>
              <th scope="col">Carrier IP</th>
              <th scope="col">Switch Port</th>
              <th scope="col">Carrier Mapping</th>
              <th scope="col">Created on</th>
              <th scope="col">Enable</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {paginatedLocalSwitchData?.data?.length > 0 &&
              paginatedLocalSwitchData?.data?.map((localSwitch, index) => (
                <LocalSwitch
                  key={index}
                  switchId={localSwitch?.id}
                  carrierGroupId={localSwitch?.attributes?.carrier_group_id}
                  carrierId={localSwitch?.attributes?.carrier_id}
                  switchName={localSwitch?.attributes?.name}
                  region={localSwitch?.attributes?.region}
                  switchIp={localSwitch?.attributes?.ip}
                  switchPort={localSwitch?.attributes?.port}
                  carrierMapping={
                    normalizedData?.carrier[localSwitch?.attributes?.carrier_id]?.attributes?.name
                  }
                  enable={localSwitch?.attributes?.is_enabled}
                  createdOn={moment(localSwitch?.attributes?.created_at)?.format(
                    'DD/MM/YYYY hh.mm A'
                  )}
                  setShow={setShow}
                  formik={formik}
                  handleBulkSelection={handleBulkSelection}
                  selectedItemsForBulkDelete={selectedItemsForBulkDelete}
                  LocalSwitchDetails={localSwitch}
                />
              ))}
          </tbody>
        </table>
        {paginatedLocalSwitchData?.isLoading && (
          <div
            style={{
              width: '100%',
              height: 'max-content',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: '10px',
              paddingBottom: '20px',
            }}
          >
            <SpinningLoader />
          </div>
        )}
        {paginatedLocalSwitchData?.data?.length === 0 && <NoMatchingRecords />}
      </div>
      {paginatedLocalSwitchData?.meta?.pagination?.total > 0 && (
        <Pagination
          handlePagination={handlePaginationFunction}
          count={paginatedLocalSwitchData?.meta?.pagination?.count}
          currentPage={paginatedLocalSwitchData?.meta?.pagination?.current_page}
          perPage={paginatedLocalSwitchData?.meta?.pagination?.per_page}
          totalPages={paginatedLocalSwitchData?.meta?.pagination?.total_pages}
        />
      )}
      <AddLocalSwitch
        show={show?.isVisible && show?.type === 'add-switch'}
        dataSubmitting={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        unpaginatedCarriers={unpaginatedCarriers}
        unpaginatedCarrierGroups={unpaginatedCarrierGroups}
        countries={countries}
        formik={formik}
      />
      <EditLocalSwitch
        show={show?.isVisible && show?.type === 'edit-switch'}
        dataSubmitting={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        unpaginatedCarriers={unpaginatedCarriers}
        unpaginatedCarrierGroups={unpaginatedCarrierGroups}
        countries={countries}
        formik={formik}
      />
      <LocalSwitchDetails
        show={show?.isVisible && show?.type === 'switch-details'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        localSwitchDetails={show.details}
      />
      <Delete
        heading="Delete Switch"
        part1="This action will Delete the switch"
        part2={show?.switch?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-switch'}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteSwitch}
      />
      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-switch'}
        title="Delete Switch"
        actionType="Delete "
        text="the selected switch."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="Delete"
        isProcessing={dataSubmitting}
        handleAction={() => {
          handleBulkDelete();
        }}
      />
      <CommonModal
        isVisible={
          show?.isVisible &&
          (show?.type === 'enable-local-switch' || show?.type === 'disable-local-switch')
        }
        title={
          show?.type === 'enable-local-switch' ? ' Enable Local Switch' : ' Disable Local Switch'
        }
        actionType={show?.key}
        text=" the Local switch."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.key}
        isProcessing={dataSubmitting}
        handleAction={handleChangeSwitchStatus}
      />
    </>
  );
}

export default VendorLocalSwitch;
