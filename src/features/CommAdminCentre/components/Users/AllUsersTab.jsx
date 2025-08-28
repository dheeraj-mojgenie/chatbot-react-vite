import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import UserRow from './UserRow';
import Pagination from '../../../../common/components/pagination/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';

function AllUsersTab({
  allUsersList,
  allUsersListMeta,
  handlePagination,
  setShowDeleteModal,
  isUserListLoading,
  setChangeUserState,
  setSearchTerm,
  searchTerm,
  type,
}) {
  useEffect(() => {
    handlePagination(allUsersListMeta?.pagination?.current_page);
  }, []);

  return (
    <>
      <div className="d-flex flex-column flex-md-row justify-content-between gap-4 mb-4">
        <div className="d-flex gap-3">
          <SearchWithBorder
            placeholderText="Search User"
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            clearBtn={() => {
              setSearchTerm('');
            }}
            searchTerm={searchTerm}
          />
          <button
            type="button"
            className="btn btn-white border border-gray-blue text-black ws-nowrap h-auto px-auto px-md-4"
          >
            <img src="/svg/icons/funnel.svg" alt="" />
            <span className="d-none d-md-inline"> All access levels</span>
          </button>
        </div>
        <div className="d-flex justify-content-between justify-content-md-start align-items-center gap-5">
          <p className="text-secondary mb-0">
            <span className="text-primary fw-semibold">{allUsersListMeta?.pagination?.total}</span>{' '}
            Agents available
          </p>
          <Link to="/comm-admin-centre/users-add" className="btn btn-black text-white fw-semibold">
            Add New User
          </Link>
        </div>
      </div>

      {isUserListLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <SpinningLoader />
        </div>
      )}

      <div className="d-flex flex-column gap-2">
        {allUsersList?.map((user) => (
          <UserRow
            key={user?.id}
            user={user}
            setShowDeleteModal={setShowDeleteModal}
            setChangeUserState={setChangeUserState}
            type={type}
          />
        ))}
      </div>
      {allUsersList?.length > 0 && (
        <Pagination
          handlePagination={handlePagination}
          currentPage={allUsersListMeta?.pagination?.current_page}
          totalPages={allUsersListMeta?.pagination?.total_pages}
          total={allUsersListMeta?.pagination?.total}
          count={allUsersListMeta?.pagination?.count}
        />
      )}
    </>
  );
}

export default AllUsersTab;
