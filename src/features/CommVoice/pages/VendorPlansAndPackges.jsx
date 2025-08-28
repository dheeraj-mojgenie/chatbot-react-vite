import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { ListAllCarriers } from '../../../common/api-collection/Telephony/VendorCarriers';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import CarriersGroupDetails from '../components/off-canvas/CarriersGroupDetails';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import AddExistingCarrierGroup from '../components/AddExistingCarrierGroup';
import {
  ExportCarrierGroups,
  CreateCarrierGroup,
  DeleteCarrierGroup,
  ListPaginatedCarrierGroups,
  UpdateCarrierGroup,
} from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import AddNewCarrierGroup from '../components/AddNewCarrierGroup';
import EditCarrierGroup from '../components/EditCarrierGroup';
import Pagination from '../components/pagination/Pagination';
import VirtualPlanList from '../components/VirtualPlanList';
import DeleteCarrierGroupModal from '../../../common/components/modals/DeleteCarrierGroupModal';

function VendorPlansAndPackges({ updateCount, setToastAction }) {
  const temp = [];
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [unPaginatedCarriersList, setUnPaginatedCarriersList] = useState([]);
  const [selectedCarriers, setSelectedCarriers] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [bulkSelectedItems, setBulkSelectedItems] = useState([]);
  const [paginatedCarrierGroupsData, setPaginatedCarrierGroupsData] = useState({
    data: {},
    links: {},
    meta: {},
    included: {},
    isLoading: false,
  });

  const handlePagination = (newPage) => {
    setPage(newPage);
  };

  const handleBulkSelection = (selectedGroup) => {
    const existingItem = bulkSelectedItems.find((group) => group?.id === selectedGroup?.id);
    if (existingItem) {
      const newArray = bulkSelectedItems.filter((group) => group?.id !== selectedGroup?.id);
      setBulkSelectedItems(newArray);
    } else {
      setBulkSelectedItems([...bulkSelectedItems, selectedGroup]);
    }
  };

  const handleAddNewGroup = (formik, name = '') => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_carrier_groups',
      attributes: {
        name,
      },
      relationships: {
        carriers: {
          data: formik?.values?.carriers,
        },
      },
    };
    CreateCarrierGroup(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully created carrier group',
          type: 'success',
        });
        setRefresh(!refresh);
        formik.resetForm();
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
        setDataSubmitting(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleEditGroup = (formik, data, groupId) => {
    setDataSubmitting(true);
    UpdateCarrierGroup(data, groupId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully updated carrier group',
          type: 'success',
        });
        setRefresh(!refresh);
        formik.resetForm();
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Something went wrong!',
        });
      })
      .finally(() => {
        setDataSubmitting(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleDeleteGroup = () => {
    setDataSubmitting(true);
    DeleteCarrierGroup(show?.groupId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted carrier group',
          type: 'success',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Something went wrong!',
        });
      })
      .finally(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
      });
  };

  const handleCarriersToGroup = () => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_carrier_groups',
      id: parseInt(show?.data?.groupId, 10),
      attributes: {
        name: show?.data?.groupName,
      },
      relationships: {
        carriers: {
          data: selectedCarriers,
        },
      },
    };

    UpdateCarrierGroup(data, show?.data?.groupId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully updated carrier group',
          type: 'success',
        });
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

  const handleBulkExport = (data, type) => {
    const exportData = data || [];
    ExportCarrierGroups(exportData, type)
      ?.then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'carriergroups.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          message: 'You have successfully bulkExport carrier groups',
          type: 'success',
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
        setBulkSelectedItems([]);
      });
  };

  // const handleBulkDeleteGroups = () => {
  //   if (bulkSelectedItems?.length === 0) {
  //     setToastAction({
  //       isVisible: true,
  //       type: 'failed',
  //       message: 'Select at least one Group',
  //     });
  //     setShow({ isVisible: false, type: '' });
  //   } else {
  //     setDataSubmitting(true);
  //     BulkDeleteCarrierGroup(bulkSelectedItems)
  //       ?.then(() => {
  //         setToastAction({
  //           isVisible: true,
  //           message: "Carrier group's deleted You have successfully deleted carrier group's",
  //           type: 'success',
  //         });
  //         setRefresh(!refresh);
  //       })
  //       ?.catch((error) => {
  //         if (error?.response?.status === 500) {
  //           setToastAction({
  //             isVisible: true,
  //             message: 'Something went wrong.',
  //             type: 'failed',
  //           });
  //         } else {
  //           setToastAction({
  //             isVisible: true,
  //             type: 'failed',
  //             message: error?.response?.data?.error?.message
  //               ? error?.response?.data?.error?.message
  //               : 'Something went wrong!',
  //           });
  //         }
  //       })
  //       .finally(() => {
  //         setDataSubmitting(false);
  //         setBulkSelectedItems([]);
  //         setShow({ isVisible: false, type: '' });
  //       });
  //   }
  // };

  useEffect(() => {
    setPaginatedCarrierGroupsData({
      isLoading: true,
    });

    ListPaginatedCarrierGroups(searchTerm, page)?.then((response) => {
      updateCount(response?.meta?.pagination?.total);
      setPaginatedCarrierGroupsData({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        included: response?.included,
        isLoading: false,
      });
    });
  }, [refresh, page, searchTerm]);

  useEffect(() => {
    ListAllCarriers()?.then((response) => {
      setUnPaginatedCarriersList(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllSelected) {
      paginatedCarrierGroupsData?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_carrier_groups', id: parseInt(batch?.id, 10) });
        return null;
      });
      setBulkSelectedItems(temp);
    } else {
      setBulkSelectedItems([]);
    }
  }, [isAllSelected]);

  return (
    <>
      <>
        <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
          <div className="col-lg-4 col-sm-4 col-md-6 col-12 vendor-mobile-search">
            <SearchWithBorder
              placeholderText="Search Group"
              searchTerm={searchTerm}
              onChange={(e) => {
                setSearchTerm(e?.target?.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
            />
          </div>

          <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end gap-3">
            <a
              href="#/"
              id="newCarrierGroup"
              className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
              onClick={(e) => {
                e.preventDefault();
                setShow({ isVisible: true, type: 'add-new-group' });
              }}
            >
              Add Group
            </a>

            <div className="dropdown">
              <a
                href="#/"
                className="hor-dots"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onClick={(e) => e.preventDefault()}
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
                      handleBulkExport(bulkSelectedItems, 'csv');
                    }}
                  >
                    <img src="/assets/export-black.svg" alt="" /> Export
                  </a>
                </li>
                {/* <li>
                  <a
                    href="#/"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({ isVisible: true, type: 'bulk-delete-group' });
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
                      id="groupId"
                      onChange={() => {}}
                      onClick={() => {
                        setIsAllSelected(!isAllSelected);
                      }}
                      checked={
                        bulkSelectedItems?.length === paginatedCarrierGroupsData?.data?.length
                      }
                      disabled={paginatedCarrierGroupsData?.data?.length === 0}
                    />
                    <label className="text-primary mb-0" htmlFor="groupId">
                      Group name
                    </label>
                  </div>
                </th>
                <th scope="col">Carriers</th>
                <th scope="col">Carrier Usage</th>
                <th scope="col">Total MRC/MRC(Inc)</th>
                <th scope="col">Created on</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {paginatedCarrierGroupsData?.data?.length > 0 &&
                paginatedCarrierGroupsData?.data?.map((group, index) => (
                  <VirtualPlanList
                    key={index}
                    groupId={group?.id}
                    groupData={group?.attributes}
                    carriersCount={group?.relationships?.carriers?.data?.length}
                    createdDate={
                      group?.attributes?.created_at &&
                      moment(group?.attributes?.created_at)?.format('DD/MM/YYYY')
                    }
                    existCarriers={group?.relationships?.carriers?.data}
                    setShow={setShow}
                    bulkSelectedItems={bulkSelectedItems}
                    handleBulkSelection={handleBulkSelection}
                    setSelectedCarriers={setSelectedCarriers}
                  />
                ))}
            </tbody>
          </table>
          {paginatedCarrierGroupsData?.isLoading && (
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
          {paginatedCarrierGroupsData?.data?.length === 0 && <NoMatchingRecords />}
        </div>
        {paginatedCarrierGroupsData?.meta?.pagination?.total > 0 && (
          <Pagination
            handlePagination={handlePagination}
            count={paginatedCarrierGroupsData?.meta?.pagination?.count}
            currentPage={paginatedCarrierGroupsData?.meta?.pagination?.current_page}
            perPage={paginatedCarrierGroupsData?.meta?.pagination?.per_page}
            total={paginatedCarrierGroupsData?.meta?.pagination?.total}
            totalPages={paginatedCarrierGroupsData?.meta?.pagination?.total_pages}
          />
        )}
      </>

      <AddNewCarrierGroup
        show={show?.isVisible && show?.type === 'add-new-group'}
        carriersList={unPaginatedCarriersList}
        actionKey={handleAddNewGroup}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <CarriersGroupDetails
        show={show?.isVisible && show?.type === 'carriers-group-details'}
        groupDetails={show?.data}
        includedData={paginatedCarrierGroupsData?.included}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <EditCarrierGroup
        groupId={show?.groupId}
        show={show?.isVisible && show?.type === 'edit-carrier-group'}
        carriersList={unPaginatedCarriersList}
        actionKey={handleEditGroup}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <AddExistingCarrierGroup
        show={show?.isVisible && show?.type === 'add-existing-carriers-modal'}
        groupName={show?.data?.groupName}
        carriersList={unPaginatedCarriersList}
        selectedCarriers={selectedCarriers}
        setSelectedCarriers={setSelectedCarriers}
        actionKey={handleCarriersToGroup}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <DeleteCarrierGroupModal
        show={show?.isVisible && show?.type === 'delete-group'}
        name={show?.groupName}
        actionKey={handleDeleteGroup}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      {/* <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-group'}
        title="Delete Carrier groups"
        actionType="Delete "
        text="the selected carrier group's."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="Delete"
        isProcessing={dataSubmitting}
        handleAction={() => {
          handleBulkDeleteGroups();
        }}
      /> */}
    </>
  );
}

export default VendorPlansAndPackges;
