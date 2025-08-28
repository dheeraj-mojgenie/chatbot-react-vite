import React, { useEffect, useMemo, useRef, useState } from 'react';
import moment from 'moment';
import $ from 'jquery';
import Pusher from 'pusher-js';
import '../js/emojiPicker';
import { createPicker } from 'picmo';

import Layout from '../../../common/layout';
import ChatCalendar from '../team-inbox-chat/ChatCalendar';
import ChatStoredResponse from '../team-inbox-chat/ChatStoredResponse';
import FileAttachment from '../team-inbox-user-listing/FileAttachment';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import LeftSectionInbox from '../../../common/components/common/LeftSectionInbox';
import SideNavRight from '../../../common/layout/components/navbars/SideNavRight';
import TicketReopenMessage from '../components/TicketReopenMessage';
import NewTicketCreation from '../components/NewTicketCreation';
import ReopenModal from '../components/ReopenModal';
import AddLabelModel from '../components/AddLabelModel';
import ResolveCanvas from '../components/ResolveCanvas';
import CreateTicketCanvas from '../components/CreateTicketCanvas';
import ResolveModal from '../components/ResolveModal';
import Assignmodal from '../components/Assignmodal';
import ReAssign from '../components/ReAssign';
import ReassignAgent from '../components/ReassignAgent';
import ShortcutKeysPopups from '../components/ShortcutKeysPopups';
import ChatHeader from '../components/ChatHeader';
import RightSection from '../components/RightSection';
import AttachedImagesChatBox from '../components/AttachedImagesChatBox';
import AttachedFilesChatBox from '../components/AttachedFilesChatBox';
import ChatTextBox from '../components/ChatTextBox';
import ChatTextBoxActions from '../components/ChatTextBoxActions';
import { generateUniqueId, setCustomDataToLS } from '../../../common/helpers/utils';
import ToastError from '../../../common/components/toast/ToastError';
import { GetUserProfile } from '../../../common/api-collection/TenantUser/Profile';
import GetPusherSettings from '../../../common/api-collection/PusherSettingsForAgent';
import { ListAgents } from '../../../common/api-collection/TenantAdmin/Agents';
import Waste from './Waste';
import { ListChatSessions } from '../../../common/api-collection/ChatWidget/ChatMessages/OmniBoxSessions';
import {
  ReplyToWidget,
  ReplyToWidgetWithMultipleAttachments,
} from '../../../common/api-collection/OmniBoxSessions';
import ImageExpanded from '../components/ImageExpanded';
import Chats from '../team-inbox-chat/Chats';

function TeamInbox() {
  const chatContainerRef = useRef(null);
  const emojiRef = useRef();
  const chatTextBoxRef = useRef(null);
  const fileInputRef = useRef(null);

  const urls = [];
  const chatsTemp = [];
  const tempStorage = [];
  const tempStorageToday = [];

  const today = moment();

  const [oneTimeVariable, setOneTimeVariable] = useState({ isLocked: false });

  const [isInputActive, setIsInputActive] = useState(false);

  const [isRightSectionCollapsed, setIsRightSectionCollapsed] = useState(false);

  const [onMobileView, setOnMobileView] = useState({
    isMobile: false,
    panelLeft: true,
    chatExpand: false,
  });

  const [searchTermSession, setSearchTermSession] = useState({ type: '', key: '' });

  const [isEmojiPickerVisible, setIsEmojiPickerVisible] = useState(false);

  const [refreshLisingAfterMessageSend, setRefreshLisingAfterMessageSend] = useState(false);

  const [section, setSection] = useState({ value: 'New', key: 'new', count: '' });

  const [filterTypes, setFilterTypes] = useState({
    isFirstResponseOnly: false,
    isResponseDueOnly: false,
    isNoResponseDueOnly: false,
  });

  const [chatSessionsData, setChatSessionsData] = useState();

  const [chatSessions, setChatSessions] = useState({ data: [], included: [] });

  const [normalizedChatSessions, setNormalizedChatSessions] = useState();

  const [latesteMessageFromAgent, setLatesteMessageFromAgent] = useState({
    agentId: '',
    message: '',
    username: '',
    time: '',
    selectedSessionId: '',
    contactId: '',
  });

  const [agentsList, setAgentsList] = useState({
    data: {},
    meta: {},
  });

  const [agentDetails, setAgentDetails] = useState();

  const [isAggentAssigned, setIsAggentAssigned] = useState({
    sessionId: '',
    contactId: '',
    currentAgentId: '',
  });

  const [pusherSettings, setPusherSettings] = useState({
    pusher_key: '',
    pusher_cluster: '',
    pusher_channel: '',
    pusher_event: '',
  });

  const [dataFromPusher, setDataFromPusher] = useState();

  const [selectedSession, setSelectedSession] = useState({});

  const [attachedFilesDetails, setAttachedFilesDetails] = useState({
    files: [],
  });

  const [reopenConversationData, setReopenConversationData] = useState({
    isReopened: false,
    isVisible: false,
  });

  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const [assignedToData, setAssignedToData] = useState({
    isVisible: false,
    isAssiged: false,
    groupName: '',
    AgentType: '',
  });

  const [attachedImageDetails, setAttachedImageDetails] = useState({
    images: [],
    isSend: false,
  });

  const [chatEntries, setChatEntries] = useState([]);

  const [tempMessageStore, setTempMessageStore] = useState({
    agentId: '',
    message: '',
    username: '',
    time: '',
    typeId: '',
  });

  const [isResolveAndCreateTicket, setIsResolveAndCreateTicket] = useState({
    isLoading: false,
    type: '',
    isVisible: false,
    response: {},
  });

  const [selectedImageDetails, setSelectedImageDetails] = useState({ isVisible: false, url: '' });

  const [isTextFieldVisible, setIsTextFieldVisible] = useState(false);

  const [groupedMessages, setGroupedMessages] = useState([]);

  const [tempMsg, setTempMsg] = useState([]);
  const [messagesReceivedToday, setMessagesReceivedToday] = useState([]);

  const handleMultipleAttachments = (data, typeId) => {
    const tempUrls = [];

    if (attachedImageDetails?.images?.length > 1) {
      const uniqueId = generateUniqueId();
      attachedImageDetails?.images?.map((file, index) => {
        setChatEntries((prevArray) => [
          ...prevArray,
          {
            id: index,
            agentId: agentDetails?.id,
            message: null,
            username: null,
            time: moment(),
            typeId: file?.type,
            createdAt: moment(),
            mediaUrl: file?.localUrl,
            fileName: file?.name,
            fileType: file?.type,
            batchCode: uniqueId,
          },
        ]);

        return null;
      });
    }

    if (attachedFilesDetails?.files?.length > 1) {
      const uniqueId = generateUniqueId();
      attachedFilesDetails?.files?.map((file, index) => {
        setChatEntries((prevArray) => [
          ...prevArray,
          {
            id: index,
            agentId: agentDetails?.id,
            message: null,
            username: null,
            time: moment(),
            typeId: file?.type,
            createdAt: moment(),
            mediaUrl: file?.localUrl,
            fileName: file?.name,
            fileType: file?.type,
            batchCode: uniqueId,
          },
        ]);

        return null;
      });
    }

    setAttachedImageDetails({ images: [] });
    setAttachedFilesDetails({ files: [] });

    ReplyToWidgetWithMultipleAttachments(data)
      ?.then(() => {
        setLatesteMessageFromAgent({
          agentId: parseInt(agentDetails?.id, 10),
          message: tempMessageStore?.message,
          username: selectedSession?.attributes?.contact_id,
          time: moment(),
          selectedSessionId: parseInt(selectedSession?.id, 10),
          contactId: selectedSession?.attributes?.contact_id,
          mediaUrl: null,
          fileName: null,
          fileType: null,
          createdAt: moment(),
          typeId,
          multipleAttachmentsDataUrls: tempUrls,
        });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'something went wrong!',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'failed to send message!',
          });
        }
      });
  };

  const sendChat = (chatTypeDetails) => {
    setTempMessageStore({
      agentId: '',
      message: '',
      username: '',
      time: '',
    });

    const data = {
      type: 'chat_entries',
      attributes: {
        session_id: parseInt(selectedSession?.id, 10),
      },
    };

    if (attachedImageDetails?.images?.length === 0 && attachedFilesDetails?.files?.length === 0) {
      // Text chat
      if (tempMessageStore?.message.trim() !== '') {
        if (chatTypeDetails?.id) {
          data.attributes.message = tempMessageStore?.message;
          data.attributes.type_id = chatTypeDetails?.id;
        } else {
          data.attributes.message = tempMessageStore?.message;
          data.attributes.type_id = 1;
        }
      }
    } else if (attachedFilesDetails?.files?.length) {
      // Documents
      if (attachedFilesDetails?.files?.length === 1) {
        // Single Document
        data.attributes.filename = attachedFilesDetails?.files[0]?.url;
        data.attributes.type_id = 3;
      } else {
        // Multiple Documents
        data.attributes.type_id = 3;
        attachedFilesDetails?.files?.map((file) => {
          urls.push(file?.url);
          return null;
        });

        data.attributes.filenames = urls;
      }
    } else if (attachedImageDetails?.images?.length) {
      if (attachedImageDetails?.images?.length === 1) {
        // Single Image
        data.attributes.filename = attachedImageDetails?.images[0]?.url;
        data.attributes.type_id = 2;
      } else {
        // Multiple Images
        data.attributes.type_id = 2;
        attachedImageDetails?.images?.map((image) => {
          urls.push(image?.url);
          return null;
        });

        data.attributes.filenames = urls;
      }
    }

    if (data?.attributes?.type_id === 1 || data?.attributes?.type_id === 6) {
      // Text message from Agent
      if (data?.attributes?.message.trim() !== '') {
        const temp = {
          next: 111, // a randum value
          agentId: agentDetails?.id,
          message: data?.attributes?.message,
          username: null,
          typeId: data?.attributes?.type_id,
          createdAt: moment(),
          batchCode: null,
        };

        setAttachedImageDetails({ images: [] });
        setAttachedFilesDetails({ files: [] });
        setChatEntries([...chatEntries, temp]);

        ReplyToWidget(data)
          ?.then((response) => {
            setLatesteMessageFromAgent({
              agentId: parseInt(agentDetails?.id, 10),
              message: tempMessageStore?.message,
              username: selectedSession?.attributes?.contact_id,
              time: moment(),
              selectedSessionId: parseInt(selectedSession?.id, 10),
              contactId: selectedSession?.attributes?.contact_id,
              mediaUrl: response?.data?.attributes?.media_url,
              fileName: response?.data?.attributes?.file?.name,
              fileType: response?.data?.attributes?.file?.fileType,
              createdAt: response?.data?.attributes?.file?.created_at,
              typeId: response?.data?.attributes?.type_id,
            });
          })
          ?.catch((error) => {
            if (error?.response?.status === 500) {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: 'something went wrong!',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: error?.response?.data?.message
                  ? error?.response?.data?.message
                  : 'failed to send message!',
              });
            }
          });
      }
    } else {
      // Non-Text message from Agent

      if (data.attributes.filenames?.length > 0) {
        // Chat with Multiple Media files
        handleMultipleAttachments(data, data?.attributes?.type_id);
      } else if (data.attributes.filename) {
        // Chat with Single Media file
        const temp = {
          next: 111, // a randum value
          agentId: agentDetails?.id,
          message: data?.attributes?.message,
          username: null,
          typeId: data?.attributes?.type_id,
          mediaUrl:
            attachedImageDetails?.images[0]?.localUrl || attachedFilesDetails?.files[0]?.localUrl,
          fileName: attachedImageDetails?.images[0]?.name || attachedFilesDetails?.files[0]?.name,
          fileType: attachedImageDetails?.images[0]?.type || attachedFilesDetails?.files[0]?.type,
          createdAt: moment(),
          batchCode: null,
        };
        setAttachedImageDetails({ images: [] });
        setAttachedFilesDetails({ files: [] });

        setChatEntries([...chatEntries, temp]);

        ReplyToWidget(data)
          ?.then((response) => {
            setLatesteMessageFromAgent({
              agentId: parseInt(agentDetails?.id, 10),
              message: tempMessageStore?.message,
              username: selectedSession?.attributes?.contact_id,
              time: moment(),
              selectedSessionId: parseInt(selectedSession?.id, 10),
              contactId: selectedSession?.attributes?.contact_id,
              mediaUrl: response?.data?.attributes?.media_url,
              fileName: response?.data?.attributes?.file?.name,
              fileType: response?.data?.attributes?.file?.fileType,
              createdAt: response?.data?.attributes?.file?.created_at,
              typeId: response?.data?.attributes?.type_id,
            });
          })
          ?.catch((error) => {
            if (error?.response?.status === 500) {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: 'something went wrong!',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: error?.response?.data?.message
                  ? error?.response?.data?.message
                  : 'failed to send message!',
              });
            }
          });
      }
      return null;
    }
    return null;
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      setTempMessageStore({ ...tempMessageStore, message: `${tempMessageStore?.message} \n ` });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      sendChat();
    }
  };

  const getFileType = (type) => {
    if (type === 'Image') {
      return 2;
    }
    if (type === 'Document') {
      return 3;
    }
    if (type === 'Text') {
      return 1;
    }
    return null;
  };

  const [selectedEmoji, setSelectedEmoji] = useState('');

  // Handle emoji selection
  const handleEmojiClick = (emoji) => {
    setSelectedEmoji(emoji);
  };

  // Toggle EmojiPicker visibility
  const toggleEmojiPicker = () => {
    setIsEmojiPickerVisible((prevState) => !prevState);
  };

  const handleEscKeyPress = (event) => {
    if (event.key === 'Escape') {
      // User pressed the "Escape" key
      setIsEmojiPickerVisible(false);
    }
  };

  const handleStyle = useMemo(() => {
    if (onMobileView?.isMobile) {
      if (onMobileView?.chatExpand) {
        return {};
      }
      return { display: 'none' };
    }
    return {};
  }, [onMobileView]);
  //  Styling-using JQuery
  useEffect(() => {
    // collapse functionality

    $('#collapse-right').on('click', () => {
      $('#collapse-right').addClass('d-none');
      $('#expand-left').removeClass('d-none');
      $('#right-section').removeClass('d-lg-block');
      $('.telephony-right-section').removeClass('d-lg-block');
      $('#collapsed-sidebar').removeClass('d-none');
      $('#chat-expand').addClass('animation-expand');
      $('#chat-expand').toggleClass('col-lg-8 col-lg-11');
    });

    $('#expand-left').on('click', () => {
      $('#collapse-right').removeClass('d-none');
      $('#expand-left').addClass('d-none');
      $('#right-section').addClass('d-lg-block');
      $('.telephony-right-section').addClass('d-lg-block');
      $('#right-section').addClass('animation-expand');
      $('#chat-expand').removeClass('animation-expand');
      $('#collapsed-sidebar').addClass('d-none');
      $('#chat-expand').toggleClass('col-lg-11 col-lg-8');
      $('.gs-infowindow').addClass('animation');
    });

    // on mobile - click on inbox chat - show the chat section
    $('.card-list').on('click', () => {
      $('#chat-expand').removeClass('d-none');
      $('.panel-left').addClass('d-none d-lg-block');
    });

    $('#backBtn').on('click', () => {
      $('#chat-expand').addClass('d-none');
      $('.panel-left').removeClass('d-none');
    });

    // stored response page on mobile and web
    $('.stored-response').on('click', () => {
      $('#chat-expand').removeClass('d-none');
      $('.panel-left').addClass('d-none  d-lg-block');
      // $('.top-nav').addClass('d-none')
    });

    $('#backBtnStored').on('click', () => {
      $('#chat-expand').addClass('d-none');
      $('.panel-left').removeClass('d-none');
      // $('.top-nav').removeClass('d-none');
    });
  }, []);

  // Handle Emojipicker
  useEffect(() => {
    if (isEmojiPickerVisible) {
      const rootElement = document?.querySelector('#pickerContainer');
      const picker = createPicker({
        rootElement,
      });

      // The picker emits an event when an emoji is selected. Do with it as you will!
      picker.addEventListener('emoji:select', (event) => {
        handleEmojiClick(event.emoji);
      });
    }
  }, [isEmojiPickerVisible]);

  // Handle When Agent Select a Contact
  useEffect(() => {
    // remove the client from latest message list start
    if (selectedSession?.attributes?.contact_id) {
      const storedArrayJSON = localStorage.getItem('latestMessages');
      const storedArray = JSON.parse(storedArrayJSON) || [];
      const indexToRemove = storedArray.findIndex(
        (item) => item.contactId === selectedSession?.attributes?.contact_id
      );

      if (indexToRemove !== -1) {
        storedArray.splice(indexToRemove, 1);
        localStorage.setItem('latestMessages', JSON.stringify(storedArray));
      }
    }

    // end

    setAttachedImageDetails({
      images: [],
      isSend: false,
    });

    setAttachedFilesDetails({
      files: [],
    });

    setTempMessageStore({
      agentId: '',
      message: '',
      username: '',
      time: '',
      typeId: '',
    });

    if (selectedSession?.relationships?.chatEntries?.data?.length > 0) {
      setIsAggentAssigned();
      const chats = selectedSession?.relationships?.chatEntries?.data;

      chats?.map((chat, index) => {
        if (normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.batchCode) {
          chatsTemp.push({
            id: index,
            agentId: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.agentId,
            message: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.message,
            username: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.contactId,
            time: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.createdAt,
            typeId: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.typeId,
            createdAt: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.createdAt,
            mediaUrl: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.mediaUrl,
            fileName: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.file?.name,
            fileType: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.file?.type,
            batchCode: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.batchCode,
          });
        } else {
          chatsTemp.push({
            id: index,
            next: index + 1,
            agentId: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.agentId,
            message: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.message,
            username: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.contactId,
            time: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.createdAt,
            typeId: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.typeId,
            createdAt: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.createdAt,
            mediaUrl: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.mediaUrl,
            fileName: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.file?.name,
            fileType: normalizedChatSessions?.chatEntries[chat?.id]?.attributes?.file?.type,
            batchCode: null,
          });
        }

        setChatEntries(chatsTemp);
        return null;
      });
    } else {
      setChatEntries([]);
    }
  }, [selectedSession]);

  useEffect(() => {
    if (selectedSession?.attributes?.resolved_at === null) {
      setIsTextFieldVisible(true);
    } else {
      setIsTextFieldVisible(false);
    }
  }, [selectedSession?.attributes?.resolved_at]);

  // Handle Initial setup
  useEffect(() => {
    setTempMsg([]);
    setMessagesReceivedToday([]);

    setChatEntries([]);
    setGroupedMessages([]);

    GetUserProfile()?.then((response) => {
      setAgentDetails(response?.data);
    });

    ListAgents('chat')?.then((agents) => {
      setAgentsList({
        data: agents?.data,
        meta: agents?.meta,
      });
    });

    GetPusherSettings()?.then((response) => {
      setPusherSettings(response);
    });

    setOnMobileView({ ...onMobileView, isMobile: window.innerWidth <= 1180 });

    document.addEventListener('keydown', handleEscKeyPress);
    return () => {
      document.removeEventListener('keydown', handleEscKeyPress);
    };
  }, []);

  // Initiating the pusher
  useEffect(() => {
    if (pusherSettings) {
      const pusher = new Pusher(pusherSettings?.pusher_key, {
        cluster: pusherSettings?.pusher_cluster,
        enabledTransports: ['ws'],
        forceTLS: true,
      });
      const channel = pusher.subscribe(pusherSettings?.pusher_channel);

      channel.bind(pusherSettings?.pusher_event, (data) => {
        setDataFromPusher(data);
        setLatesteMessageFromAgent(null);
      });
    }
  }, [pusherSettings]);

  // Handle Data from pusher
  useEffect(() => {
    if (dataFromPusher) {
      if (parseInt(dataFromPusher?.session_id, 10) === parseInt(selectedSession?.id, 10)) {
        setChatEntries((prevChatEntries) => [
          ...prevChatEntries,
          {
            next: 222, // just a random number
            agentId: null,
            createdAt: dataFromPusher?.datetime,
            fileName: dataFromPusher?.file?.name,
            fileType: dataFromPusher?.file?.type,
            mediaUrl: dataFromPusher?.file?.url,
            message: dataFromPusher?.content,
            time: dataFromPusher?.datetime,
            typeId: getFileType(dataFromPusher?.type),
            username: dataFromPusher?.contact?.id,
            batchCode: dataFromPusher?.batch_code,
          },
        ]);
      }
    }
  }, [dataFromPusher]);

  useEffect(() => {
    ListChatSessions(section?.key, filterTypes)?.then((response) => {
      setRefreshLisingAfterMessageSend(!refreshLisingAfterMessageSend);
      setChatSessionsData(response);
    });

    // Need for the Dependency Array values :
    // 1. section?.key, filterTypes -> For filtering
    // 2. dataFromPusher :  Arrange the chats so that latest message from client stays at the top
    // 3. latesteMessageFromAgent : Arrange the chats so that latest message from Agent stays at top
  }, [section, filterTypes, dataFromPusher, latesteMessageFromAgent]);

  useEffect(() => {
    setTempMessageStore({
      ...tempMessageStore,
      message: `${tempMessageStore?.message}${selectedEmoji}`,
    });
    setSelectedEmoji('');
  }, [selectedEmoji]);

  const groupedData = {};

  useEffect(() => {
    chatEntries.forEach((item) => {
      const { batchCode } = item;
      if (batchCode) {
        if (!groupedData[batchCode]) {
          groupedData[batchCode] = [];
          groupedData[batchCode].type = 'multiple-attachments';
          groupedData[batchCode].userid = item.username;
        }
        groupedData[batchCode].push(item);
      }
    });
    setGroupedMessages(groupedData);
  }, [chatEntries]);

  useEffect(() => {
    chatEntries.map((item, index) => {
      const chatDay = moment(item?.createdAt);

      if (today.isSame(chatDay, 'day')) {
        if (
          item?.batchCode != null &&
          item?.batchCode !== chatEntries[index - 1]?.batchCode &&
          item?.typeId === 2
        ) {
          tempStorageToday.push(groupedMessages[item?.batchCode]);
        } else if (item?.batchCode != null && item?.typeId === 3) {
          // For documents
          tempStorageToday.push(item);
        } else if (item.batchCode === null && item?.next != null) {
          tempStorageToday.push(item);
        }
      } else {
        if (
          item?.batchCode != null &&
          item?.batchCode !== chatEntries[index - 1]?.batchCode &&
          item?.typeId === 2
        ) {
          tempStorage.push(groupedMessages[item?.batchCode]);
        } else if (item?.batchCode != null && item?.typeId === 3) {
          // For documents
          tempStorage.push(item);
        } else if (item.batchCode === null && item?.next != null) {
          tempStorage.push(item);
        }
        return null;
      }
      return null;
    });
    setTempMsg(tempStorage);
    setMessagesReceivedToday(tempStorageToday);
  }, [chatEntries, groupedMessages]);

  useEffect(() => {
    if (chatSessions?.data[0]) {
      if (oneTimeVariable?.isLocked === false) {
        setSelectedSession(chatSessions?.data[0]);
        setOneTimeVariable({ isLocked: true });
      }
    }
  }, [chatSessions?.data[0]]);

  useEffect(() => {
    if (dataFromPusher?.type) {
      const existingArray = JSON.parse(localStorage.getItem('latestMessages')) || [];

      const ifContactAlreadyExist = existingArray.some(
        (item) => item.contactId === dataFromPusher?.contact?.id
      );
      if (ifContactAlreadyExist === false) {
        existingArray?.push({ contactId: dataFromPusher?.contact?.id });
        setCustomDataToLS('latestMessages', existingArray);
      }
    }
  }, [dataFromPusher]);

  // Scroll to the bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [tempMsg]);

  return (
    <>
      <Layout title="comm support" headerTitle="Team Inbox" favIcon="/favicon.svg">
        <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px h-fit team-h">
          <LeftSectionInbox
            setToastAction={setToastAction}
            setSelectedSession={setSelectedSession}
            selectedSession={selectedSession}
            setChatSessions={setChatSessions}
            chatSessions={chatSessions}
            dataFromPusher={dataFromPusher}
            latesteMessageFromAgent={latesteMessageFromAgent}
            section={section}
            setSection={setSection}
            chatSessionsData={chatSessionsData}
            filterTypes={filterTypes}
            setFilterTypes={setFilterTypes}
            setSearchTerm={setSearchTermSession}
            searchTerm={searchTermSession}
            onMobileView={onMobileView}
            setOnMobileView={setOnMobileView}
            normalizedChatSessions={normalizedChatSessions}
            setNormalizedChatSessions={setNormalizedChatSessions}
          />

          {selectedSession?.id ? (
            <div className="col-lg-9">
              <div className="row h-100">
                <div className="col-12">
                  <div
                    className="row content-area pe-1"
                    style={selectedSession?.id ? {} : { display: 'none' }}
                  >
                    <div
                      id="chat-expand"
                      className={
                        isRightSectionCollapsed
                          ? 'd-lg-block animation-expand col-lg-11'
                          : 'd-lg-block col-lg-8'
                      }
                      // style={
                      //   onMobileView?.isMobile
                      //     ? onMobileView?.chatExpand
                      //       ? {}
                      //       : { display: 'none' }
                      //     : {}
                      // }
                      style={handleStyle}
                    >
                      <div className="panel-center shadow-1 bg-white rounded">
                        <ChatHeader
                          isAggentAssigned={isAggentAssigned}
                          isResolveAndCreateTicket={isResolveAndCreateTicket}
                          setAssignedToData={setAssignedToData}
                          setIsResolveAndCreateTicket={setIsResolveAndCreateTicket}
                          setReopenConversationData={setReopenConversationData}
                          selectedSession={selectedSession}
                          aggents={agentsList}
                          setIsRightSectionCollapsed={setIsRightSectionCollapsed}
                          isRightSectionCollapsed={isRightSectionCollapsed}
                          onMobileView={onMobileView}
                          setOnMobileView={setOnMobileView}
                        />

                        <div className="chat-wrapper p-3 bg-white-lilac mt-1">
                          <div
                            className="chat-section scroll-custom pt-3 px-3"
                            id="messages"
                            style={isTextFieldVisible ? {} : { height: 'calc(100vh - 180px)' }}
                            ref={chatContainerRef}
                          >
                            <div
                              className="chat-section-chat-area"
                              style={{ marginBottom: '40px' }}
                            >
                              {tempMsg?.length > 0 &&
                                tempMsg?.map((chat, index) => (
                                  <Chats
                                    chat={chat}
                                    index={index}
                                    key={index}
                                    isToday={false}
                                    setSelectedImageDetails={setSelectedImageDetails}
                                    contactId={selectedSession?.attributes?.contact_id}
                                  />
                                ))}

                              {messagesReceivedToday?.length > 0 &&
                                messagesReceivedToday?.map((chat, index) => (
                                  <Chats
                                    chat={chat}
                                    index={index}
                                    key={index}
                                    isToday
                                    setSelectedImageDetails={setSelectedImageDetails}
                                    contactId={selectedSession?.attributes?.contact_id}
                                  />
                                ))}

                              <NewTicketCreation
                                selectedSession={selectedSession}
                                agentDetails={agentDetails}
                              />
                              <TicketReopenMessage
                                selectedSession={selectedSession}
                                agentDetails={agentDetails}
                              />
                              <div
                                id="galleryChatArea"
                                className={
                                  latesteMessageFromAgent?.multipleAttachmentsDataUrls?.length > 0
                                    ? ''
                                    : 'd-none'
                                }
                              />
                            </div>
                          </div>

                          <ChatCalendar />

                          <ChatStoredResponse />

                          <FileAttachment
                            setAttachedFilesDetails={setAttachedFilesDetails}
                            attachedFilesDetails={attachedFilesDetails}
                            setToastAction={setToastAction}
                          />

                          <ShortcutKeysPopups
                            chatTextBoxRef={chatTextBoxRef}
                            isInputActive={isInputActive}
                            addMessage={(message) => {
                              setTempMessageStore({
                                agentId: agentDetails?.id,
                                message,
                                username: selectedSession?.attributes?.contact_id,
                                time: moment().format(),
                              });
                            }}
                          />
                          <div className="chat-control-box rounded-3 bg-white position-relative">
                            <AttachedImagesChatBox
                              attachedImageDetails={attachedImageDetails}
                              setAttachedImageDetails={setAttachedImageDetails}
                            />
                            <AttachedFilesChatBox
                              attachedFilesDetails={attachedFilesDetails}
                              setAttachedFilesDetails={setAttachedFilesDetails}
                            />

                            {isTextFieldVisible ? (
                              <>
                                <ChatTextBox
                                  attachedFilesDetails={attachedFilesDetails}
                                  attachedImageDetails={attachedImageDetails}
                                  tempMessageStore={tempMessageStore}
                                  setSelectedEmoji={setSelectedEmoji}
                                  handleKeyDown={handleKeyDown}
                                  addMessage={(message) => {
                                    setTempMessageStore({
                                      agentId: agentDetails?.id,
                                      message,
                                      username: selectedSession?.attributes?.contact_id,
                                      time: moment().format(),
                                    });
                                  }}
                                  handleIsInputActive={(state) => {
                                    setIsInputActive(state);
                                  }}
                                  chatTextBoxRef={chatTextBoxRef}
                                />

                                <ChatTextBoxActions
                                  attachedFilesDetails={attachedFilesDetails}
                                  attachedImageDetails={attachedImageDetails}
                                  setAttachedImageDetails={setAttachedImageDetails}
                                  setTempMessageStore={setTempMessageStore}
                                  handlesendChat={(type) => {
                                    sendChat(type);
                                    if (fileInputRef.current) {
                                      fileInputRef.current.value = null; // Clearing the value
                                    }
                                  }}
                                  toggleEmojiPicker={toggleEmojiPicker}
                                  setToastAction={setToastAction}
                                  fileInputRef={fileInputRef}
                                />
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </div>
                    <RightSection
                      selectedSession={selectedSession}
                      isRightSectionCollapsed={isRightSectionCollapsed}
                    />
                    <div
                      id="collapsed-sidebar"
                      className={`col-lg-1 ${isRightSectionCollapsed ? '' : 'd-none'}`}
                    >
                      <SideNavRight />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Waste />
          )}
        </div>
      </Layout>

      <AddLabelModel />

      <ResolveCanvas
        show={
          isResolveAndCreateTicket?.type === 'resolve_create_ticket' &&
          isResolveAndCreateTicket?.isVisible
        }
        setIsResolveAndCreateTicket={setIsResolveAndCreateTicket}
      />

      <CreateTicketCanvas />

      <ResolveModal
        show={isResolveAndCreateTicket?.type === 'resolve' && isResolveAndCreateTicket?.isVisible}
        setIsResolveAndCreateTicket={setIsResolveAndCreateTicket}
        setToastAction={setToastAction}
        isResolveAndCreateTicket={isResolveAndCreateTicket}
        setSelectedSession={setSelectedSession}
        selectedSession={selectedSession}
        setIsTextFieldVisible={setIsTextFieldVisible}
      />

      <ReopenModal
        setReopenConversationData={setReopenConversationData}
        reopenConversationData={reopenConversationData}
        show={reopenConversationData?.type === 'reopen' && reopenConversationData?.isVisible}
        setToastAction={setToastAction}
        setSelectedSession={setSelectedSession}
        selectedSession={selectedSession}
        setIsTextFieldVisible={setIsTextFieldVisible}
      />

      <Assignmodal
        setAssignedToData={setAssignedToData}
        assignedToData={assignedToData}
        setToastAction={setToastAction}
        agentsList={agentsList}
        selectedSession={selectedSession}
        setIsAggentAssigned={setIsAggentAssigned}
      />

      <ReAssign />

      <ReassignAgent />

      {isEmojiPickerVisible && (
        <div
          ref={emojiRef}
          className="pickerContainer"
          id="pickerContainer"
          style={
            onMobileView?.isMobile
              ? { opacity: '1', position: ' absolute', right: '5%', bottom: '15%' }
              : { opacity: '1', position: ' absolute', right: '25%', bottom: '25%' }
          }
        />
      )}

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

      <ImageExpanded
        selectedImageDetails={selectedImageDetails}
        setSelectedImageDetails={setSelectedImageDetails}
      />
    </>
  );
}

export default TeamInbox;
