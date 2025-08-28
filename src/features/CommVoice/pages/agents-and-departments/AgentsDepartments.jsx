import React from 'react';
import Layout from '../../../../common/layout';
import Pagination from '../../components/pagination/Pagination';
import EditContact from './components/EditContact';
import DeleteContact from './components/DeleteContact';
import AddContact from './components/AddContact';
import MoveToGroup from './components/MoveToGroup';
import CreateNewGroup from './components/CreateNewGroup';
import EditDepartment from './components/EditDepartment';
import AgentsListMobile from './components/AgentsListMobile';
import AgentsList from './components/AgentsList';
import DepartmentsList from './components/DepartmentsList';
import DeleteAgent from './components/DeleteAgent';
import DeleteDepartment from './components/DeleteDepartment';
import AddDepartment from './components/AddDepartment';
import AgentsDepartmentsHeader from './components/AgentsDepartmentsHeader';
import AgentsHeader from './components/AgentsHeader';

function AgentsDepartments() {
  return (
    <Layout title="comm voice" headerTitle="Settings" favIcon="/favicon-voice.ico">
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <div className="row gx-0 bg-white rounded content-area shadow-1">
                <AgentsDepartmentsHeader />
                <div id="chat-expand" className="col-lg-9">
                  <div className="panel-center bg-white rounded-bottom">
                    <div className="p-23px pt-0px user-list-department scroll-custom">
                      <AgentsHeader />
                      <AgentsList />
                      <AgentsListMobile />
                      <Pagination
                        handlePagination={() => {}}
                        count={0}
                        currentPage={0}
                        perPage={0}
                        total={0}
                        totalPages={0}
                      />
                    </div>
                  </div>
                </div>
                <DepartmentsList />
              </div>
            </div>
          </div>
        </div>
      </div>
      <CreateNewGroup />
      <DeleteDepartment />
      <DeleteContact />
      <DeleteAgent />
      <MoveToGroup />
      <AddContact />
      <EditContact />
      <AddDepartment />
      <EditDepartment />
    </Layout>
  );
}

export default AgentsDepartments;
