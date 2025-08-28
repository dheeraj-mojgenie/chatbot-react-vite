import React from 'react';
import Layout from '../../../common/layout';

function CallLog() {
  return (
    <Layout title="Gsoft Admin" headerTitle="Contacts" active="/app/comm-telephony/call-log">
      <div
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 'auto',
          padding: '20px',
        }}
      >
        CallLog
      </div>
    </Layout>
  );
}

export default CallLog;
