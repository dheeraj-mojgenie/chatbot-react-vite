import React from 'react';
import UserListRow from './UserListRow';
import UserListRowMobile from './UserListRowMobile';

function ContactList({
  setIsModalOpen,
  contactListData,
  companiesData,
  normalizedContacts,
  selectedIds,
  selectedContactIds,
  setSelectedContactIds,
  selectedPrimaryContactId,
  setSelectedPrimaryContactId,
}) {
  const getCompanyName = (companiesArray, companyId) =>
    companiesArray?.find((company) => parseInt(company.id, 10) === parseInt(companyId, 10))
      ?.attributes?.name;

  return (
    <>
      <div className="d-none d-lg-block">
        {contactListData?.data?.map((contact) => {
          const contactEmails =
            contact?.relationships?.emails?.data?.map((emailRef) => {
              const emailId = emailRef.id;
              const emailData = normalizedContacts?.emails?.[emailId];
              return {
                id: emailId,
                email: emailData?.attributes?.email || '',
                type: emailData?.attributes?.label || 'Personal',
              };
            }) || [];

          const contactPhones =
            contact?.relationships?.phones?.data?.map((phoneRef) => {
              const phoneId = phoneRef.id;
              const phoneData = normalizedContacts?.phones?.[phoneId];
              return {
                id: phoneId,
                phone: phoneData?.attributes?.phone || '',
                type: phoneData?.attributes?.label || 'Personal',
              };
            }) || [];

          const companyName = getCompanyName(companiesData, contact.attributes.company_id);
          const isSelected = selectedIds?.includes(contact.id);
          return (
            <UserListRow
              key={contact.id}
              contactId={contact.id}
              contactDisplayName={contact.attributes.display_name || '_'}
              companyName={companyName || '_'}
              contactEmails={contactEmails}
              contactPhones={contactPhones}
              isSelected={isSelected}
              setIsModalOpen={setIsModalOpen}
              selectedContactIds={selectedContactIds}
              setSelectedContactIds={setSelectedContactIds}
              selectedPrimaryContactId={selectedPrimaryContactId}
              setSelectedPrimaryContactId={setSelectedPrimaryContactId}
              contactData={{ ...contact, normalizedContacts }}
            />
          );
        })}
      </div>
      <div className="d-block d-lg-none">
        {contactListData?.data?.map((contact) => {
          const contactEmails =
            contact?.relationships?.emails?.data?.map((emailRef) => {
              const emailId = emailRef.id;
              const emailData = normalizedContacts?.emails?.[emailId];
              return {
                id: emailId,
                email: emailData?.attributes?.email || '',
                type: emailData?.attributes?.label || 'Personal',
              };
            }) || [];

          const contactPhones =
            contact?.relationships?.phones?.data?.map((phoneRef) => {
              const phoneId = phoneRef.id;
              const phoneData = normalizedContacts?.phones?.[phoneId];
              return {
                id: phoneId,
                phone: phoneData?.attributes?.phone || '',
                type: phoneData?.attributes?.label || 'Personal',
              };
            }) || [];

          const companyName = getCompanyName(companiesData, contact.attributes.company_id);
          const isSelected = selectedIds?.includes(contact.id);
          return (
            <UserListRowMobile
              key={contact.id}
              contactId={contact.id}
              contactDisplayName={contact.attributes.display_name || '_'}
              companyName={companyName || '_'}
              contactEmails={contactEmails}
              contactPhones={contactPhones}
              isSelected={isSelected}
              setIsModalOpen={setIsModalOpen}
              selectedContactIds={selectedContactIds}
              setSelectedContactIds={setSelectedContactIds}
              selectedPrimaryContactId={selectedPrimaryContactId}
              setSelectedPrimaryContactId={setSelectedPrimaryContactId}
              contactData={{ ...contact, normalizedContacts }}
            />
          );
        })}
      </div>
    </>
  );
}

export default ContactList;
