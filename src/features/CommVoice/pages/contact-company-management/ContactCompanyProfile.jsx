import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import Layout from '../../../../common/layout';
import useStore from '../../store/store';
import {
  CreateContact,
  DeleteContact,
  ListContacts,
  UpdateContact,
} from '../../../../common/api-collection/Contact';
import {
  DeleteCompanyContact,
  ListContactCompanies,
  ListCountries,
} from '../../../../common/api-collection/ContactCompany';
import ContactList from './components/ContactList';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import Pagination from '../../components/pagination/Pagination';
import AddAndEditCompany from './components/AddAndEditCompany';
import DeleteCompanyModal from './components/DeleteCompanyModal';
import DeleteContactsModal from './components/DeleteContactsModal';
import AddAndEditContact from './components/AddAndEditContact';
import ImportContacts from './components/ImportContacts';
import SendSms from './components/SendSms';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import CompanyContactHeader from './components/CompanyContactHeader';
import CompanyHeader from './components/CompanyHeader';

function ContactCompanyProfile() {
  const { id } = useParams();
  const { companyProfile, toastAction, setToastAction } = useStore();
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedContactIds, setSelectedContactIds] = useState([]);
  const [selectedAllContacts, setSelectedAllContacts] = useState(false);
  const [handleReloadContactData, setHandleReloadContactData] = useState(false);
  const [handleReloadCompanyData, setHandleReloadCompanyData] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [contactListData, setContactListData] = useState({
    data: [],
    meta: {},
    included: [],
    isLoading: false,
  });
  const [normalizedContacts, setNormalizedContacts] = useState({});
  const [companiesData, setcompaniesData] = useState([]);
  const [selectedPrimaryContactId, setSelectedPrimaryContactId] = useState('');
  const [countries, setCountries] = useState([]);

  const validate = (data) => {
    const errors = {};
    if (!data.contactFirstName) {
      errors.contactFirstName = 'name is required';
    }
    if (!data.contactMiddleName) {
      errors.contactMiddleName = 'middle is required';
    }
    if (!data.contactLastName) {
      errors.contactLastName = 'last is required';
    }

    if (!data.contactEmails || data.contactEmails.length === 0) {
      errors.contactEmails = 'at least one email is required';
    } else if (data.contactEmails.some((emailObj) => !emailObj.email)) {
      errors.contactEmails = 'email is required';
    } else if (
      data.contactEmails.some(
        (emailObj) => !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(emailObj.email)
      )
    ) {
      errors.contactEmails = 'please enter valid email addresses';
    }
    if (!data.contactPhones || data.contactPhones.length === 0) {
      errors.contactPhones = 'at least one phone is required';
    } else if (data.contactPhones.some((phoneObj) => !phoneObj.phone)) {
      errors.contactPhones = 'phone is required';
    }
    return errors;
  };

  const handleUpdateContacts = (formik) => {
    setIsLoading(true);
    const payload = {
      type: 'contacts',
      ...(id ? { id: parseInt(id, 10) } : {}),
      attributes: {
        first_name: formik.values.contactFirstName,
        middle_name: formik.values.contactMiddleName,
        last_name: formik.values.contactLastName,
        ...(formik.values.companyId ? { company_id: formik.values.companyId } : {}),
      },
      relationships: {
        contact_emails: {
          data: formik.values.contactEmails?.map((item, index) => ({
            type: 'contact_email',
            id: id ? parseInt(item?.id, 10) : index,
            attributes: {
              label_id: String(index + 1),
              email: item?.email,
            },
          })),
        },
        contact_phones: {
          data: formik.values.contactPhones?.map((item, index) => ({
            type: 'contact_phone',
            id: id ? parseInt(item?.id, 10) : index,
            attributes: {
              label_id: String(index + 1),
              phone: item?.phone,
            },
          })),
        },
      },
    };
    const request = id ? UpdateContact(payload, id) : CreateContact(payload);
    request
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Profile details saved successfully!',
        });
        setHandleReloadContactData(!handleReloadContactData);
        setIsModalOpen({ isVisible: false, type: '' });
      })
      .catch(() => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Error saving contacts',
        });
      })
      ?.finally(() => {
        setIsLoading(false);
      });
  };

  const formik = useFormik({
    initialValues: {
      contactFirstName: '',
      contactMiddleName: '',
      contactLastName: '',
      contactEmails: [{ id: '', email: '', type: 'Personal' }],
      contactPhones: [{ id: '', phone: '', type: 'Personal' }],
      companyId: '',
    },
    validate,
    onSubmit: () => {
      if (isModalOpen?.type === 'edit-contact') {
        handleUpdateContacts(formik, isModalOpen?.id);
      }
      if (isModalOpen?.type === 'add-contact') {
        handleUpdateContacts(formik);
      }
    },
  });

  const handlePaginationFunction = (number) => {
    setPage(number);
  };

  const handleContactDelete = () => {
    setIsLoading(true);
    DeleteContact(selectedContactIds)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Contact Deleted',
        });
        setHandleReloadContactData(!handleReloadContactData);
        setIsModalOpen({ isVisible: false, type: '' });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Error while deleting contact!',
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleCompanyDelete = (companyId) => {
    setIsLoading(true);
    DeleteCompanyContact(companyId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Company Deleted',
        });
        setHandleReloadCompanyData(!handleReloadCompanyData);
        setIsModalOpen({ isVisible: false, type: '' });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Error while deleting company!',
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleExportToCSV = () => {
    console.log('ExportNO Api...');
    // setIsLoading(true);
    // ExportToCSV()
    //   ?.then(() => {
    //     setToastAction({
    //       isVisible: true,
    //       type: 'success',
    //       message: 'Contacts Exported',
    //     });
    //     setIsLoading(false);
    //   })
    //   .catch((error) => {
    //     setToastAction({
    //       isVisible: true,
    //       type: 'failed',
    //       message: error?.response?.data?.message || 'Error while exporting contacts!',
    //     });
    //   })
    //   .finally(() => {
    //     setIsLoading(false);
    //   });
  };

  const handleImportContacts = (file, companyId) => {
    console.log('Import NO Api...', file, companyId);
    // setIsLoading(true);
    // ImportContacts()
    //   ?.then(() => {
    //     setToastAction({
    //       isVisible: true,
    //       type: 'success',
    //       message: 'Contacts Imported',
    //     });
    //     setIsLoading(false);
    //   })
    //   .catch((error) => {
    //     setToastAction({
    //       isVisible: true,
    //       type: 'failed',
    //       message: error?.response?.data?.message || 'Error while importing contacts!',
    //     });
    //   })
    //   .finally(() => {
    //     setIsLoading(false);
    //   });
  };

  const listContacts = () => {
    if (isLoading) return;
    setContactListData({ ...companiesData, isLoading: true });
    ListContacts(searchTerm, page, id)
      ?.then((res) => {
        setContactListData({
          data: res?.data,
          meta: res?.meta,
          included: res?.included,
          isLoading: false,
        });
        const normalizedData = normalize(res);
        setNormalizedContacts(normalizedData);
      })
      ?.catch(() => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Error fetching contacts',
        });
      })
      ?.finally(() => {});
  };

  const listCompanies = () => {
    ListContactCompanies()
      .then((response) => {
        setcompaniesData(response?.data);
      })
      .catch(() => {})
      .finally(() => {});
  };

  const listCountries = () => {
    ListCountries()
      .then((response) => {
        if (response?.data) {
          setCountries(response?.data);
        }
      })
      .catch(() => {})
      .finally(() => {});
  };

  useEffect(() => {
    listContacts();
  }, [searchTerm, id, page, handleReloadContactData]);

  useEffect(() => {
    listCompanies();
  }, [handleReloadCompanyData]);

  useEffect(() => {
    listCountries();
  }, []);

  useEffect(() => {
    if (selectedAllContacts) {
      setSelectedContactIds(contactListData?.data?.map((user) => user.id));
    } else {
      setSelectedContactIds([]);
    }
  }, [selectedAllContacts]);

  return (
    <Layout title="comm voice" headerTitle="Contacts" favIcon="/favicon-voice.ico">
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <CompanyHeader companyProfile={companyProfile} setIsModalOpen={setIsModalOpen} />
              <div className="row gx-0 bg-white rounded content-area mt-3">
                <div id="chat-expand" className="col-lg-10 mx-auto">
                  <div className="panel-center bg-white rounded-bottom">
                    <div className="p-23px pt-0 user-list-company scroll-custom">
                      <CompanyContactHeader
                        contactListData={contactListData}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        selectedAllContacts={selectedAllContacts}
                        setSelectedAllContacts={setSelectedAllContacts}
                        setIsModalOpen={setIsModalOpen}
                        selectedContactIds={selectedContactIds}
                        handleExportToCSV={handleExportToCSV}
                      />
                      {!contactListData?.isLoading && contactListData?.data?.length !== 0 && (
                        <ContactList
                          setIsModalOpen={setIsModalOpen}
                          contactListData={contactListData}
                          normalizedContacts={normalizedContacts}
                          companiesData={companiesData}
                          selectedIds={selectedContactIds}
                          selectedContactIds={selectedContactIds}
                          setSelectedContactIds={setSelectedContactIds}
                          selectedPrimaryContactId={selectedPrimaryContactId}
                          setSelectedPrimaryContactId={setSelectedPrimaryContactId}
                        />
                      )}
                      {contactListData?.isLoading && (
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
                      {contactListData?.data?.length === 0 && !contactListData?.isLoading && (
                        <NoMatchingRecords />
                      )}
                      {!contactListData?.isLoading && contactListData?.data?.length > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={contactListData?.meta?.pagination?.count}
                          currentPage={contactListData?.meta?.pagination?.current_page}
                          perPage={contactListData?.meta?.pagination?.per_page}
                          total={contactListData?.meta?.pagination?.total}
                          totalPages={contactListData?.meta?.pagination?.total_pages}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DeleteContactsModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-contact'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        selectedId={selectedContactIds}
        isLoading={isLoading}
        title={isModalOpen?.title}
        actionKey={handleContactDelete}
      />

      <AddAndEditContact
        isVisible={
          isModalOpen?.isVisible &&
          (isModalOpen?.type === 'add-contact' || isModalOpen?.type === 'edit-contact')
        }
        isEditMode={isModalOpen?.type === 'edit-contact'}
        editData={isModalOpen?.data}
        formik={formik}
        isLoading={isLoading}
        companiesData={companiesData}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
      />

      <DeleteCompanyModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-company'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        selectedId={isModalOpen?.id}
        isLoading={isLoading}
        title={isModalOpen?.title}
        actionKey={handleCompanyDelete}
      />

      <AddAndEditCompany
        isVisible={
          isModalOpen?.isVisible &&
          (isModalOpen?.type === 'add-company' || isModalOpen?.type === 'edit-company')
        }
        countries={countries}
        isEditMode={isModalOpen?.type === 'edit-company'}
        editData={isModalOpen?.data}
        setToastAction={setToastAction}
        handleReload={() => setHandleReloadCompanyData(!handleReloadCompanyData)}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
      />

      <SendSms
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'send-sms-modal'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
      />

      <ImportContacts
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'import-contacts'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        companiesData={companiesData}
        handleImportContacts={handleImportContacts}
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default ContactCompanyProfile;
