import React from 'react';
import Layout from '../../../common/layout';
import SubHead from '../components/SubHead';
import ReportConfigurationHeader from '../components/ReportConfigurationHeader';
import AnalyticsFilter from '../components/AnalyticsFilter';
import CardSettings from '../components/CardSettings';
import GraphSection from '../components/GraphSection';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';

function EditReport() {
  return (
    <Layout
      title="comm voice"
      headerTitle="Analytic Reports"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit flows-pad-mob">
        <div className="col-lg-12">
          <div className="row h-100">
            <div className="col-12">
              <div className="row">
                <div className="analytics-header-outer">
                  <SubHead
                    activeGraph="active"
                    title="Custom_Call Volume Analysis"
                    graphViewLink="/analytics-dashboard/call-summary-report/"
                    listingViewLink="/analytics-dashboard/call-summary-report-listing/"
                  />
                </div>
                <div className="report__config__header__outer d-none">
                  <ReportConfigurationHeader />
                </div>

                <div className="main-body">
                  <div className="main-body-analytics scroll__desktop bg-white shadow-1 rounded-bottom">
                    <div className="row">
                      <GraphSection />

                      <AnalyticsFilter />
                      <CardSettings />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default EditReport;
