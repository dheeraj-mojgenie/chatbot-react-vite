import React, { useEffect, useState, Suspense } from 'react';
import { useFormik } from 'formik';
import 'react-tooltip/dist/react-tooltip.css';
import Layout from '../../../../common/layout';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import Sidebar from '../Components/Sidebar';
import {
  CreateContactListModal,
  UpdateContactlistModal,
  DeleteContactListModal,
  DeleteContactModal,
  DeleteSelectedContact,
  ImportContactsModal,
  MoveContactModal,
  MoveSelectedContactModal,
  ProgressContainerModal,
  UploadCsvModal,
  CopySelectedContactModal,
  CopyContactModal,
} from '../Components/ContactsModals';
import {
  BulkImportTelephonyContactsFromCsv,
  BulkdeleteTelephonyContact,
  BulkmoveTelephonyContact,
  CopyOrBulkCopyContacts,
  CreateContactList,
  DeleteContactList,
  DeleteTelephonyContact,
  DuplicateContactList,
  ExportBulkTelephonyContact,
  ListTelephonyContacts,
  ListWithoutPaginationContactList,
  MoveTelephonyContact,
  UpdateContactList,
} from '../../../../common/api-collection/Telephony/CampaignContact';
import GetCountries from '../../../../common/api-collection/Common/Countries';
import getNameById from '../Components/common/GetNameById';

const ContactsPage = React.lazy(() => import('./ContactsPage'));
const NewContactPage = React.lazy(() => import('./NewContactPage'));
const EditContactPage = React.lazy(() => import('./EditContactPage'));
const ContactDetailsPage = React.lazy(() => import('./ContactDetailsPage'));

function CampaignsContacts() {
  const [showModal, setShowModal] = useState({ isVisible: false, type: '', flag: '' });
  const [isSubmitted, setIsSubmitted] = useState({ isLoading: false, type: '' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [contactList, setContactList] = useState({ isLoading: false, data: [] });
  const [countries, setCountries] = useState({ isLoading: false, data: [] });
  const [refreshContactList, setRefreshContactList] = useState(false);
  const [searchContactListTerm, setSearchContactListTerm] = useState('');
  const [refreshTelephonyContacts, setRefreshTelephonyContacts] = useState(false);
  const [searchTelephonyContactTerm, setSearchTelephonyContactTerm] = useState('');
  const [page, setPage] = useState(1);
  const [activeContactListId, setActiveContactListId] = useState(null);
  const [activeContactListName, setActiveContactListName] = useState('');
  const [selectedItemsForBulkSelection, setSelectedItemsForBulkSelection] = useState([]);
  const [isSelectedAll, setIsAllSelected] = useState(false);
  const [activePage, setActivePage] = useState('contacts');
  const [paginatedTelephonyContacts, setPaginatedTelephonyContacts] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });
  const [screenType, setScreenType] = useState('');
  const [showPage, setShowPage] = useState(false);
  const [editId, setEditId] = useState(null);
  const [detailsId, setDetailsId] = useState(null);

  const temp = [];

  // responsive screen functon
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window?.innerWidth <= 991;
      setScreenType(isMobile ? 'Mobile' : 'Laptop');
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const catchErrorMessage = (error) => {
    if (error?.response?.status === 500) {
      setToastAction({
        isVisible: true,
        message: error?.message,
        type: 'failed',
      });
    } else {
      setToastAction({
        isVisible: true,
        message: error?.response?.data?.error?.message
          ? error?.response?.data?.error?.message
          : 'Something went wrong.',
        type: 'failed',
      });
    }
  };
  const resetLoadingState = () => {
    setShowModal({ isVisible: false, type: '' });
    setIsSubmitted({ isLoading: false, type: '' });
  };

  // telephony-contact-list Api
  useEffect(() => {
    setContactList({ isLoading: true, data: [] });
    ListWithoutPaginationContactList(searchContactListTerm)
      .then((response) => {
        setContactList({ isLoading: false, data: response?.data });
      })
      .catch((error) => {
        catchErrorMessage(error);
        setContactList({ isLoading: false, data: [] });
      });
  }, [refreshContactList, searchContactListTerm]);

  // Countrie Names Api
  useEffect(() => {
    setContactList({ isLoading: true, data: [] });
    GetCountries()
      .then((response) => {
        setCountries({ isLoading: false, data: response?.data });
      })
      .catch((error) => {
        catchErrorMessage(error);
        setCountries({ isLoading: false, data: [] });
      });
  }, []);

  // telephony-contact Contacts Api
  useEffect(() => {
    setPaginatedTelephonyContacts({ isLoading: true, data: [] });
    ListTelephonyContacts(searchTelephonyContactTerm, page, activeContactListId)
      .then((response) => {
        setPaginatedTelephonyContacts({
          data: response?.data,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      })
      .catch(() => {
        setPaginatedTelephonyContacts({ isLoading: false, data: [] });
      });
  }, [refreshTelephonyContacts, searchTelephonyContactTerm, page, activeContactListId]);

  // ContactList submit actions to Api
  const handleCreateContactList = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'create-contact-list' });
    const data = {
      type: 'telephony_contact_list',
      attributes: {
        name: formik?.values?.createContactLisName,
      },
    };
    CreateContactList(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'New Contact List has been saved successfully.',
        });
        setRefreshContactList(!refreshContactList);
        formik.resetForm();
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleUpdateContactList = (formik) => {
    setIsSubmitted({ isLoading: true, type: ' update-contact-list' });
    const data = {
      type: 'telephony_contact_lists',
      id: parseInt(showModal.id, 10),
      attributes: {
        name: formik?.values?.updateContactListName,
      },
    };
    UpdateContactList(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Contact has been changed successfully.',
        });
        setRefreshContactList(!refreshContactList);
        formik.resetForm();
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleDuplicateContactList = () => {
    const data = {
      type: 'telephony_contact_lists',
      id: parseInt(showModal?.id, 10),
    };
    DuplicateContactList(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Duplicate List generated.',
        });
        setRefreshContactList(!refreshContactList);
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleDeleteContactList = () => {
    setIsSubmitted({ isLoading: true, type: 'delete-contact-list' });
    DeleteContactList(showModal?.id)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Contact has been deleted successfully.',
        });
        setRefreshContactList(!refreshContactList);
        setActiveContactListId(null);
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };

  // Bulk Selection function
  useEffect(() => {
    if (isSelectedAll) {
      paginatedTelephonyContacts?.data?.map((e) => {
        temp.push({ type: 'telephony_contacts', id: parseInt(e?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkSelection(temp);
    } else {
      setSelectedItemsForBulkSelection([]);
    }
  }, [isSelectedAll]);

  const handleBulkSelection = (selectedpItems) => {
    const existingItem = selectedItemsForBulkSelection?.find(
      (item) => item?.id === selectedpItems?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkSelection?.filter(
        (item) => item?.id !== selectedpItems?.id
      );
      setSelectedItemsForBulkSelection(newArray);
    } else {
      setSelectedItemsForBulkSelection([...selectedItemsForBulkSelection, selectedpItems]);
    }
  };

  // Selected contact actions to Api
  // DropDown options
  const handleExportBulkTelephonyContact = () => {
    // const activeContactListIds = selectedItemsForBulkSelection?.map((obj) => obj.id);
    // const id = 55;
    ExportBulkTelephonyContact()
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Campaigns-contacts.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          message: 'Contacts has been exported successfully',
          type: 'success',
        });
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleBulkCopyContacts = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'copy-selected-contacts' });
    const activeContactListIds = selectedItemsForBulkSelection?.map((obj) => obj.id);
    const data = {
      type: 'telephony_contacts',
      attributes: {
        contact_ids: activeContactListIds,
        contact_list_id: parseInt(formik.values?.selectedCopyContactListId, 10),
      },
    };

    CopyOrBulkCopyContacts(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Contacts has been copied successfully',
        });
        setRefreshTelephonyContacts(!refreshTelephonyContacts);
        setRefreshContactList(!refreshContactList);
        setSelectedItemsForBulkSelection([]);
        formik.resetForm();
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
        setSelectedItemsForBulkSelection([]);
      });
  };
  const handleBulkmoveTelephonyContact = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'move-selected-contacts' });
    const activeContactListIds = selectedItemsForBulkSelection?.map((obj) => obj.id);
    const data = {
      type: 'telephony_contacts',
      attributes: {
        contact_ids: activeContactListIds,
        contact_list_id: parseInt(formik.values?.selectedMoveContactListId, 10),
      },
    };
    BulkmoveTelephonyContact(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          message: 'Contacts has been moved successfully',
          type: 'success',
        });
        setRefreshTelephonyContacts(!refreshTelephonyContacts);
        setRefreshContactList(!refreshContactList);
        setSelectedItemsForBulkSelection([]);
        formik.resetForm();
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
        setSelectedItemsForBulkSelection([]);
      });
  };
  const handleBulkdeleteTelephonyContact = () => {
    setIsSubmitted({ isLoading: true, type: 'delete-selected-contact' });
    if (selectedItemsForBulkSelection?.length > 0) {
      const data = {
        data: selectedItemsForBulkSelection,
      };
      BulkdeleteTelephonyContact(data)
        .then(() => {
          setToastAction({
            isVisible: true,
            message: 'Contact has been deleted successfully.',
            type: 'success',
          });
          setRefreshContactList(!refreshContactList);
          setRefreshTelephonyContacts(!refreshTelephonyContacts);
        })
        ?.catch((error) => {
          catchErrorMessage(error);
        })
        ?.finally(() => {
          resetLoadingState();
          setSelectedItemsForBulkSelection([]);
        });
    } else {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'please select contact',
      });
      resetLoadingState();
      setSelectedItemsForBulkSelection([]);
    }
  };

  // Header options
  const handleImportBulkTelephonyContact = () => {
    setIsSubmitted({ isLoading: true, type: 'import-contacts-commvoice' });
    // const data = {
    //   list: parseInt(formik.values?.importContactlistId, 10),
    // };
    setTimeout(() => {
      setIsSubmitted({ isLoading: false, type: '' });
      setShowModal({ isVisible: true, type: 'progress-container' });
    }, 3000);
    setTimeout(() => {
      setShowModal({ isVisible: false, type: '' });
      setToastAction({
        isVisible: true,
        message: 'Something went wrong.',
        type: 'failed',
      });
    }, 4000);
  };

  const handleUploadCSV = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'upload-csv-file' });
    const listId = parseInt(formik.values?.uploadContactListId, 10);
    const CsvString = formik.values?.uploadCsvFile;
    BulkImportTelephonyContactsFromCsv(listId, CsvString)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Csv file has been upload to list',
        });
        setRefreshContactList(!refreshContactList);
        setRefreshTelephonyContacts(!refreshTelephonyContacts);
        formik.setFieldValue('uploadCsvFile', []);
      })
      ?.catch((error) => {
        catchErrorMessage(error);
        formik.setFieldValue('uploadCsvFile', []);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };

  // Contact item actions to Api
  const handleMoveContact = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'move-telephony-contact' });
    const data = {
      type: 'telephony_vendor_callers',
      id: showModal?.id,
      attributes: {
        contact_list_id: parseInt(formik.values?.contactMoveListId, 10),
      },
    };
    MoveTelephonyContact(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Contact “${showModal?.name}” has been moved to list “${getNameById(
            formik?.values?.contactMoveListId,
            contactList?.data
          )}”`,
        });
        setRefreshTelephonyContacts(!refreshTelephonyContacts);
        setRefreshContactList(!refreshContactList);
        setActiveContactListId(formik?.values?.contactMoveListId);
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleCopyContacts = (formik) => {
    setIsSubmitted({ isLoading: true, type: 'copy-telephony-contact' });

    const data = {
      type: 'telephony_contacts',
      attributes: {
        contact_ids: [parseInt(showModal?.id, 10)],
        contact_list_id: parseInt(formik.values?.contactCopyListId, 10),
      },
    };

    CopyOrBulkCopyContacts(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'copy generated.',
        });
        setRefreshContactList(!refreshContactList);
        if (
          parseInt(formik.values?.contactCopyListId, 10) ===
          parseInt(formik.values?.currentContactListId, 10)
        ) {
          setRefreshTelephonyContacts(!refreshTelephonyContacts);
        }
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleDeleteContact = () => {
    setIsSubmitted({ isLoading: true, type: 'delete-telephony-contact' });
    DeleteTelephonyContact(showModal?.id)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Contact “${showModal?.name}” has been deleted`,
        });
        setRefreshTelephonyContacts(!refreshTelephonyContacts);
        setRefreshContactList(!refreshContactList);
        setActivePage('contacts');
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };

  // Pagination function
  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const validate = (data) => {
    const errors = {};

    if (showModal.type === 'upload-csv-file' && showModal.isVisible === true) {
      if (data.uploadCsvFile?.length === 0) {
        errors.uploadCsvFile = 'upload file is required';
      }
      if (data.uploadContactListId === null) {
        errors.uploadContactListId = 'list name is required';
      }
    }
    return errors;
  };
  const formik = useFormik({
    initialValues: {
      createContactLisName: '',
      updateContactListName: '',
      selectedCopyContactListId: null,
      selectedMoveContactListId: null,
      importContactlistId: null,
      uploadCsvFile: [],
      uploadContactListId: null,
      contactMoveListId: null,
      contactCopyListId: null,
      currentContactListId: '',
    },
    validate,
    onSubmit: () => {
      if (showModal?.flag === 'contact-list') {
        if (showModal?.type === 'create-contact-list') {
          handleCreateContactList(formik);
        } else if (showModal?.type === ' update-contact-list') {
          handleUpdateContactList(formik);
        } else if (showModal?.type === 'duplicate-contact-list') {
          handleDuplicateContactList();
        } else if (showModal?.type === 'delete-contact-list') {
          handleDeleteContactList();
        }
      }

      if (showModal?.flag === 'selected-option') {
        if (showModal?.type === 'export-all-contacts') {
          formik.setFieldValue('telephonyContactsId', activeContactListId);
          handleExportBulkTelephonyContact(formik);
        } else if (showModal?.type === 'copy-selected-contacts') {
          handleBulkCopyContacts(formik);
        } else if (showModal?.type === 'move-selected-contacts') {
          handleBulkmoveTelephonyContact(formik);
        } else if (showModal?.type === 'delete-selected-contact') {
          handleBulkdeleteTelephonyContact();
        } else if (showModal?.type === 'import-contacts-commvoice') {
          handleImportBulkTelephonyContact(formik);
        } else if (showModal?.type === 'upload-csv-file') {
          handleUploadCSV(formik);
        }
      }

      if (showModal?.flag === 'telephony-contact') {
        if (showModal?.type === 'move-telephony-contact') {
          handleMoveContact(formik);
        } else if (showModal?.type === 'copy-telephony-contact') {
          handleCopyContacts(formik);
        } else if (showModal?.type === 'delete-telephony-contact') {
          handleDeleteContact();
        }
      }
    },
  });

  // Pages Render function Edit Add Details
  const renderActivePage = () => {
    switch (activePage) {
      case 'contacts':
        return (
          <ContactsPage
            formik={formik}
            searchTelephonyContactTerm={searchTelephonyContactTerm}
            setSearchTelephonyContactTerm={setSearchTelephonyContactTerm}
            setShowModal={setShowModal}
            selectedItemsForBulkSelection={selectedItemsForBulkSelection}
            activeContactListId={activeContactListId}
            paginatedTelephonyContacts={paginatedTelephonyContacts}
            setIsAllSelected={setIsAllSelected}
            handleBulkSelection={handleBulkSelection}
            isSelectedAll={isSelectedAll}
            handlePaginationFunction={handlePaginationFunction}
            setActivePage={setActivePage}
            contactList={contactList?.data}
            activeContactListName={activeContactListName}
            setShowPage={setShowPage}
            setDetailsId={setDetailsId}
            setEditId={setEditId}
          />
        );
      case 'newContact':
        return (
          <NewContactPage
            contactList={contactList?.data}
            countries={countries?.data}
            setActivePage={setActivePage}
            setToastAction={setToastAction}
            setRefreshContactList={setRefreshContactList}
            setRefreshTelephonyContacts={setRefreshTelephonyContacts}
          />
        );
      case 'editContact':
        return (
          <EditContactPage
            editId={editId}
            contactList={contactList?.data}
            countries={countries?.data}
            setActivePage={setActivePage}
            setToastAction={setToastAction}
            setRefreshContactList={setRefreshContactList}
            setRefreshTelephonyContacts={setRefreshTelephonyContacts}
          />
        );
      case 'contactDetails':
        return (
          <ContactDetailsPage
            detailsId={detailsId}
            setEditId={setEditId}
            countries={countries?.data}
            formik={formik}
            setShowModal={setShowModal}
            contactList={contactList}
            setActivePage={setActivePage}
          />
        );
      default:
        return null;
    }
  };

  const fallbackContent = (
    <div className="bg-white w-100 h-100 d-flex align-items-center justify-content-center">
      <SpinningLoader />
    </div>
  );

  return (
    <Layout
      title="Campaigns"
      headerTitle="Campaigns"
      favIcon="/favicon-campaign.ico"
      sideNavIcon="/assets/campaign-logo.svg"
    >
      <>
        <div className="wrapper">
          <div className="d-flex">
            <div className="bg-gray-bright w-100">
              <div className="d-flex flex-column flex-lg-row gap-3 d-flex flex-column flex-lg-row gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
                {/* Left Side --> */}
                <div
                  className={`col-lg-3 col-sm-12 bg-white rounded shadow-1 h-max-content panel-left right-sec-campaign ${
                    screenType === 'Mobile' && showPage ? 'd-none' : ''
                  } d-lg-block`}
                >
                  <Sidebar
                    formik={formik}
                    setShowModal={setShowModal}
                    searchContactListTerm={searchContactListTerm}
                    setSearchContactListTerm={setSearchContactListTerm}
                    contactList={contactList}
                    setActivePage={setActivePage}
                    setActiveContactListName={setActiveContactListName}
                    activeContactListId={activeContactListId}
                    setActiveContactListId={setActiveContactListId}
                    setSelectedItemsForBulkSelection={setSelectedItemsForBulkSelection}
                    setShowPage={setShowPage}
                  />
                </div>
                {/* Right Side --> */}
                <div
                  className={`col-lg-9 col-sm-12 pe-0 pe-lg-3 overflow-x-hidden campaign-box rounded  h-100 ${
                    screenType === 'Mobile' && !showPage ? 'd-none ' : ''
                  } d-lg-block`}
                >
                  <Suspense fallback={fallbackContent}>{renderActivePage()}</Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ContactList Modals */}
        <CreateContactListModal
          show={showModal?.type === 'create-contact-list' && showModal?.isVisible}
          value={formik.values?.createContactLisName}
          onChange={formik.handleChange}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'create-contact-list'}
          onCancel={() => {
            formik.resetForm();
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <UpdateContactlistModal
          show={showModal?.type === ' update-contact-list' && showModal?.isVisible}
          value={formik.values?.updateContactListName}
          onChange={formik.handleChange}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === ' update-contact-list'}
          onCancel={() => {
            formik.resetForm();
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <DeleteContactListModal
          show={showModal?.type === 'delete-contact-list' && showModal?.isVisible}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'delete-contact-list'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        {/* Selected Contact actions Modals */}
        <CopySelectedContactModal
          show={showModal?.type === 'copy-selected-contacts' && showModal?.isVisible}
          options={contactList?.data}
          onChange={(option) => {
            formik.setFieldValue('selectedCopyContactListId', option?.id);
          }}
          selectedContactLength={showModal?.length}
          activeContactList={activeContactListName}
          currentContactListId={formik?.values?.currentContactListId}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'copy-selected-contacts'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <MoveSelectedContactModal
          show={showModal?.type === 'move-selected-contacts' && showModal?.isVisible}
          options={contactList?.data}
          onChange={(option) => {
            formik.setFieldValue('selectedMoveContactListId', option?.id);
          }}
          selectedContactLength={showModal?.length}
          activeContactList={activeContactListName}
          currentContactListId={formik?.values?.currentContactListId}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'move-selected-contacts'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <DeleteSelectedContact
          show={showModal?.type === 'delete-selected-contact' && showModal?.isVisible}
          selectedContactLength={showModal?.length}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'delete-selected-contact'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        {/* Header Selected Contact actions Modals */}
        <ImportContactsModal
          show={showModal?.type === 'import-contacts-commvoice' && showModal?.isVisible}
          options={contactList?.data}
          onChange={(option) => {
            formik.setFieldValue('importContactlistId', option.target.value);
          }}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'import-contacts-commvoice'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <ProgressContainerModal
          show={showModal?.type === 'progress-container' && showModal?.isVisible}
        />
        <UploadCsvModal
          show={showModal?.type === 'upload-csv-file' && showModal?.isVisible}
          options={contactList?.data}
          onChange={(contact) => {
            formik.setFieldValue('uploadContactListId', contact?.id);
          }}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'upload-csv-file'}
          isError={isFormFieldValid(formik, 'uploadContactListId')}
          errorMessage={getFormErrorMessage(formik, 'uploadContactListId')}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
          uploadCsvFileLength={formik.values?.uploadCsvFile?.length}
          uploadFileOnChange={(data) => formik.setFieldValue('uploadCsvFile', data)}
          uploadFileOnCancel={() => formik.setFieldValue('uploadCsvFile', [])}
          isUploadFileError={isFormFieldValid(formik, 'uploadCsvFile')}
          isUploadFileErrorMessage={getFormErrorMessage(formik, 'uploadCsvFile')}
        />
        {/* Contact item actions Modals */}
        <CopyContactModal
          show={showModal?.type === 'copy-telephony-contact' && showModal?.isVisible}
          name={showModal?.name}
          options={contactList?.data}
          activeContactList={activeContactListName}
          currentContactListId={formik?.values?.currentContactListId}
          onChange={(option) => {
            formik.setFieldValue('contactCopyListId', option?.id);
          }}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'copy-telephony-contact'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <MoveContactModal
          show={showModal?.type === 'move-telephony-contact' && showModal?.isVisible}
          name={showModal?.name}
          options={contactList?.data}
          activeContactList={activeContactListName}
          currentContactListId={formik?.values?.currentContactListId}
          onChange={(contact) => {
            formik.setFieldValue('contactMoveListId', contact?.id);
          }}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'move-telephony-contact'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        <DeleteContactModal
          show={showModal?.type === 'delete-telephony-contact' && showModal?.isVisible}
          name={showModal?.name}
          currentList={activeContactListName}
          submitBtn={formik.handleSubmit}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'delete-telephony-contact'}
          onCancel={() => {
            setShowModal({ isVisible: false, type: '' });
          }}
        />
        {/* Toast messages  */}
        {toastAction.type === 'success' ? (
          <ToastSuccess
            id="RenameWidgetMsg"
            onClose={() => {
              setToastAction({ isVisible: false, message: '' });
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
      </>
    </Layout>
  );
}

export default CampaignsContacts;
