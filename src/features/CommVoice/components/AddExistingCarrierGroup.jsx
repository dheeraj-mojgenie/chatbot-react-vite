/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable function-paren-newline */
import React, { useState, useEffect } from 'react';
import CheckBoxCheck from '../../../common/components/common/CheckBoxCheck';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import Checkbox from '../../../common/components/forms/Checkbox';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function AddExistingCarrierGroup({
  show,
  groupName = '',
  carriersList,
  selectedCarriers = [],
  setSelectedCarriers,
  actionKey,
  isLoading,
  onClose,
}) {
  const [key, setKey] = useState('');
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [searchResult, setSearchResult] = useState([]);

  const addOrRemoveValue = (value) => {
    if (selectedCarriers?.some((e) => e.id === value?.id)) {
      setSelectedCarriers(selectedCarriers.filter((item) => item?.id !== value?.id));
    } else {
      setSelectedCarriers([...selectedCarriers, value]);
    }
  };

  const handleClose = () => {
    setIsAllSelected(false);
    setKey('');
    onClose();
  };

  const handleSearch = () => {
    const matchingNames = carriersList?.filter((carrier) =>
      carrier.attributes.name.toLowerCase().includes(key.toLowerCase())
    );
    setSearchResult(matchingNames);
  };

  useEffect(() => {
    handleSearch();
  }, [key]);

  useEffect(() => {
    if (isAllSelected === true) {
      const data = [];
      carriersList?.map((carrier) => data.push({ id: carrier?.id, type: 'carriers' }));
      setSelectedCarriers(data);
    }
  }, [isAllSelected]);

  useEffect(() => {
    if (carriersList?.length === selectedCarriers?.length) {
      setIsAllSelected(true);
    } else {
      setIsAllSelected(false);
    }
  }, [carriersList, selectedCarriers]);

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="addExistingCarriers"
        aria-labelledby="addExistingCarriersLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">
              <b>Add Carriers to group</b>
            </p>
            <p className="mb-0 text-secondary">{groupName}</p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                handleClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas">
            <div className="d-flex justify-content-between align-items-center  mb-3">
              <p className="mb-0">
                <span className="fw-bolder">{selectedCarriers?.length}</span> Carriers selected
              </p>
              <CheckBoxCheck
                title="Select All"
                id="selectAllCheck"
                onClick={() => {
                  setIsAllSelected(!isAllSelected);
                  if (isAllSelected === true) {
                    setSelectedCarriers([]);
                  }
                }}
                checked={isAllSelected}
              />
            </div>
            <div className="w-100 w-md-auto mt-2 mb-3 px-1">
              <SearchWithBorder
                placeholderText="Search carrier"
                onChange={(e) => {
                  setKey(e.target.value);
                }}
                clearBtn={() => {
                  setKey('');
                }}
                searchTerm={key}
              />
            </div>
            <div>
              {(key !== '' ? searchResult : carriersList)?.map((carrier, index) => (
                <div className="mb-2 carrier-group-selected" key={index}>
                  <Checkbox
                    key={carrier?.id}
                    title={carrier?.attributes?.name}
                    id={carrier?.id}
                    onClick={() => {
                      addOrRemoveValue({
                        id: carrier?.id,
                        type: 'telephony_vendor_carriers',
                      });
                    }}
                    checked={selectedCarriers.some(
                      (e) => parseInt(e?.id, 10) === parseInt(carrier?.id, 10)
                    )}
                    onChange={() => {}}
                  />
                </div>
              ))}
              {key !== '' && searchResult?.length === 0 ? <NoMatchingRecords /> : null}
            </div>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-2">
            <button
              id="addPropertyButton"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={() => {
                actionKey();
                setKey('');
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Adding...' : 'Add Carrier'}
            </button>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default AddExistingCarrierGroup;
