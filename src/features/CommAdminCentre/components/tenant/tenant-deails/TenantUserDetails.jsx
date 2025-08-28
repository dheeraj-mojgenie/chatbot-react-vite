/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import TenentAgentLisenceItem from './TenentAgentLisenceItem';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import PaginationNew from '../PaginationNew';
import {
  AgentLicensesGet,
  TenantUsersPaginatedLists,
} from '../../../../../common/api-collection/TenantAdmin/Tenant';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

const productIds = [1];

function TenantUserDetails({ id }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [tenantUsersPaginatedLists, setTenantUsersPaginatedLists] = useState({
    data: [],
    meta: {},
    isLoading: false,
    included: [],
  });

  const [agentLicenseData, setAgentLicenseData] = useState([]);

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    setTenantUsersPaginatedLists({
      ...tenantUsersPaginatedLists,
      isLoading: true,
    });
    TenantUsersPaginatedLists(searchTerm, page)?.then((response) => {
      setTenantUsersPaginatedLists({
        data: response?.data || [],
        links: response?.links,
        meta: {
          pagination: {
            total: response?.total,
            count: (response?.to ?? 0) - (response?.from ?? 0),
            per_page: response?.per_page,
            current_page: response?.current_page,
            total_pages: response?.last_page,
          },
        },
        isLoading: false,
        included: response?.included || [],
      });
    });
  }, [page, searchTerm]);

  const selectedProductIds = React.useMemo(() => {
    if (!productIds || productIds?.length === 0) return [];
    return productIds
      ?.map((p) => {
        if (typeof p === 'object' && p.id) {
          return parseInt(p.id, 10);
        }
        return parseInt(p, 10);
      })
      ?.filter((itemId) => !Number.isNaN(itemId));
  }, [productIds]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        AgentLicensesGet(parseInt(id, 10))?.then((response) => {
          setAgentLicenseData(response?.data || []);
        });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div>
      <h4 className="fs-13px fw-500 mb-3">Agent Licenses</h4>
      <div className="row">
        {agentLicenseData?.map((item, index) => (
          <div className="col-lg-3 col-md-6 mb-md-0 mb-3">
            <TenentAgentLisenceItem
              key={index}
              name={item.name || '_'}
              licenseNo={item.licenseNo || '_'}
              plan={item.plan || '_'}
              licenseUsed={item.licenseUsed || '_'}
              image={item.image || ''}
            />
            {/* {!item?.disabled && (
              <TenentAgentLisenceItem
                key={index}
                name={item.name || '_'}
                licenseNo={item.licenseNo || '_'}
                plan={item.plan || '_'}
                licenseUsed={item.licenseUsed || '_'}
                image={item.image || ''}
              />
            )} */}
          </div>
        ))}
        {agentLicenseData?.length === 0 && <NoMatchingRecords title="No Data" />}
      </div>
      <div className="mt-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="fs-13px fw-500 m-0">Users</h4>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div>
              <SearchWithBorder
                placeholderText="Search..."
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                clearBtn={() => {
                  setSearchTerm('');
                }}
                searchTerm={searchTerm || ''}
              />
            </div>
            <div>
              <Link to="/comm-admin-centre/add-user" type="button" className="button__black">
                Add
              </Link>
            </div>
          </div>
        </div>
        <div className="responsive-table mt-3">
          <table
            width="100%"
            className="border rounded"
            style={{ boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.12)' }}
          >
            <thead>
              <tr>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <h4 className="fs-13px fw-500 m-0">User</h4>
                </th>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <h4 className="fs-13px fw-500 m-0">Email</h4>
                </th>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <h4 className="fs-13px fw-500 m-0">User Type</h4>
                </th>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <h4 className="fs-13px fw-500 m-0">Product</h4>
                </th>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <h4 className="fs-13px fw-500 m-0">Created On</h4>
                </th>
                <th className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }} />
              </tr>
            </thead>
            <tbody>
              {!tenantUsersPaginatedLists?.isLoading &&
                tenantUsersPaginatedLists?.data?.map((item, index) => (
                  <tr key={index}>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <p className="m-0 fs-13px fw-normal">{item?.first_name || '___'}</p>
                    </td>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <p className="m-0 fs-13px fw-normal color-blue-active">
                        {item?.email || '___'}
                      </p>
                    </td>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <p className="m-0 fs-13px fw-normal">
                        {item?.roles_without_organization[0]
                          ? item?.roles_without_organization[0]?.name
                          : '___'}
                      </p>
                    </td>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <ul className="d-flex gap-2 flex-wrap">
                        {selectedProductIds.length > 0 ? (
                          PRODUCTS.filter((product) => selectedProductIds.includes(product.id)).map(
                            (product) => (
                              <span
                                key={product.id}
                                className="rounded p-2 d-inline-block fs-13px"
                                style={{ backgroundColor: '#E9F1FE' }}
                              >
                                {product.name}
                              </span>
                            )
                          )
                        ) : (
                          <span className="text-muted fs-13px">___ </span>
                        )}
                      </ul>
                    </td>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <p className="m-0 fs-13px fw-normal">
                        {moment(item?.created_at).format('DD/MM/YYYY') || '___'}
                      </p>
                    </td>
                    <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                      <div>
                        <div className="dropdown">
                          <button
                            className="p-0 bg-transparent border-0"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                          </button>
                          <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton1">
                            <li>
                              <Link
                                className="dropdown-item py-2 bg-input-gray-hover text-primary"
                                to={`/comm-admin-centre/change-plan/${id}`}
                              >
                                Cancel Subscription
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item py-2 bg-input-gray-hover text-primary"
                                to={`/comm-admin-centre/change-plan/${id}`}
                              >
                                Change Plan
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {tenantUsersPaginatedLists?.isLoading && (
          <div
            style={{
              width: '100%',
              height: 'max-content',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '5rem',
            }}
          >
            <SpinningLoader />
          </div>
        )}
        {tenantUsersPaginatedLists?.data?.length === 0 && !tenantUsersPaginatedLists?.isLoading && (
          <NoMatchingRecords />
        )}
        <div className="mt-2">
          {!tenantUsersPaginatedLists?.isLoading &&
            tenantUsersPaginatedLists?.meta?.pagination?.total > 0 && (
              <PaginationNew
                handlePagination={handlePaginationFunction}
                currentPage={tenantUsersPaginatedLists?.meta?.pagination?.current_page}
                totalPages={tenantUsersPaginatedLists?.meta?.pagination?.total_pages}
                count={tenantUsersPaginatedLists?.meta?.pagination?.per_page}
              />
            )}
        </div>
      </div>
    </div>
  );
}

export default TenantUserDetails;
