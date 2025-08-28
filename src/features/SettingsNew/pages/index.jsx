import React from 'react';
import {
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../../../common/helpers/utils';
import SettingsSuperAdmin from './SettingsSuperAdmin';
// import SettingsAdmin from './SettingsAdmin';
import SettingsCommVoiceAdmin from './SettingsCommVoiceAdmin';

function SettingsIndex() {
  const isSuperAdmin = isSuperAdminFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isUser = isTenantUserFunction();

  if (isSuperAdmin) {
    return <SettingsSuperAdmin />;
  }
  // if (isTenantAdmin) {
  //   return <SettingsAdmin />;
  // }
  if (isUser || isTenantAdmin) {
    return <SettingsCommVoiceAdmin />;
  }
  return null;
}

export default SettingsIndex;
