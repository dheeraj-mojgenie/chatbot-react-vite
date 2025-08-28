import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import Selectbox from './Selectbox';

function SubscriptionPlanHeader({
  searchTerm,
  setSearchTerm,
  setActiveFilter,
  activeFilter,
  countries,
}) {
  const navigate = useNavigate();

  const transformCountries = (data) => {
    const result = [{ id: 0, label: 'Default', value: '' }];
    data?.forEach((item, index) => {
      result.push({
        id: index + 1,
        label: item.attributes.name,
        value: Number(item.id),
      });
    });

    return result;
  };

  return (
    <div>
      <h4 className="text-primary m-0 fs-15px fw-500 d-flex align-items-center gap-2 cursor-pointer">
        <img
          src="/assets/mobile-back.svg"
          alt=""
          className="subscription__back__btn d-block d-lg-none"
          onClick={() => {
            navigate('/comm-telephony/plans-billing/subscription#mobile-sidenav');
          }}
        />
        <span>Plans</span>
      </h4>

      <div className="d-flex flex-lg-row flex-column-reverse align-items-lg-center justify-content-between gap-3 mt-3">
        <div className="d-flex gap-3 sub__header__select__items__outer flex-md-nowrap flex-wrap">
          <div className="sub__header__select__items" style={{ minWidth: '90px' }}>
            <Selectbox
              options={transformCountries(countries)}
              onSelect={(item) => {
                setActiveFilter({ ...activeFilter, countryId: item.value });
              }}
              selectedValue={activeFilter?.countryId || ''}
            />
          </div>
          <div className="sub__header__select__items">
            <Selectbox
              options={[
                { id: 0, label: 'All Status', value: '' },
                { id: 1, label: 'Live', value: true },
                { id: 2, label: 'Inactive', value: false },
              ]}
              onSelect={(item) => {
                setActiveFilter({ ...activeFilter, isEnabled: item.value });
              }}
              selectedValue={activeFilter?.isEnabled || ''}
            />
          </div>
          <div className="sub__header__select__items">
            <a
              href="#create-new-plan"
              className="button__black__large px-3 fs-13px w-100 d-inline-block d-flex align-items-center justify-content-center text-white"
            >
              Create
            </a>
          </div>
        </div>
        <div className="d-flex flex-md-row flex-column align-items-md-center gap-3">
          <div style={{ width: '235px' }} className="w-100">
            <SearchWithBorder
              placeholderText="Search Batch"
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm || ''}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionPlanHeader;
