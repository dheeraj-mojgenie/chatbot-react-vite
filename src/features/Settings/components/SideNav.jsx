import React from 'react';

function SideNav() {
  return (
    <>
      <aside className="left-nav w-lg-nav w-md-nav-md vh-100 position-fixed d-flex flex-column align-items-center flex-shrink-0 bg-dark-blue  d-none d-lg-block">
        <ul className="nav nav-pills nav-flush flex-column mb-auto text-center">
          <li className="nav-item mb-4 mt-3 ">
            <a
              id="switcher"
              href="/#"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasSwitcher"
              aria-controls="offcanvasSwitcher"
              className="d-block nav-link bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none overly-back"
            >
              <img src="/assets/switcher.svg" alt="" />
            </a>
          </li>

          <li className="nav-item mb-4 main-logo d-none" id="mainLogo">
            <a
              href="/#"
              className="nav-link bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none overly-back"
              aria-current="page"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Home"
            >
              <img src="/assets/g-logo.svg" alt="" />
            </a>
          </li>
          <li className="nav-item mb-4 support-logo  d-none" id="supportLogo">
            <a
              href="/#"
              className="nav-link bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none overly-back"
              aria-current="page"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Home"
            >
              <img src="/assets/support-widget-logo.svg" alt="" />
            </a>
          </li>
          <li className="nav-item mb-4 voice-logo d-none" id="voiceLogo">
            <a
              href="/#"
              className="nav-link bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none overly-back"
              aria-current="page"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Home"
            >
              <img src="/assets/comm-voice-logo.svg" alt="" />
            </a>
          </li>
          <li className="mb-4 mt-3">
            <div className="border border-border-blue w-6 m-auto" />
          </li>
          <li className="nav-item mb-4">
            <a
              href="/#"
              className="nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
              aria-current="page"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Home"
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 23 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.82812 10.0625C8.61442 10.0625 10.0625 8.61442 10.0625 6.82812C10.0625 5.04183 8.61442 3.59375 6.82812 3.59375C5.04183 3.59375 3.59375 5.04183 3.59375 6.82812C3.59375 8.61442 5.04183 10.0625 6.82812 10.0625Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.1719 10.0625C17.9582 10.0625 19.4062 8.61442 19.4062 6.82812C19.4062 5.04183 17.9582 3.59375 16.1719 3.59375C14.3856 3.59375 12.9375 5.04183 12.9375 6.82812C12.9375 8.61442 14.3856 10.0625 16.1719 10.0625Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.82812 19.4062C8.61442 19.4062 10.0625 17.9582 10.0625 16.1719C10.0625 14.3856 8.61442 12.9375 6.82812 12.9375C5.04183 12.9375 3.59375 14.3856 3.59375 16.1719C3.59375 17.9582 5.04183 19.4062 6.82812 19.4062Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.1719 19.4062C17.9582 19.4062 19.4062 17.9582 19.4062 16.1719C19.4062 14.3856 17.9582 12.9375 16.1719 12.9375C14.3856 12.9375 12.9375 14.3856 12.9375 16.1719C12.9375 17.9582 14.3856 19.4062 16.1719 19.4062Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>
          <li className="nav-item mb-4">
            <a
              href="/#"
              className="active nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Dashboard"
            >
              <svg
                width="19"
                height="18"
                viewBox="0 0 19 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.5 1.72383C18.5 0.771788 17.7282 0 16.7762 0H2.22383C1.27179 0 0.5 0.771788 0.5 1.72383V16.2762C0.5 17.2282 1.27179 18 2.22383 18H16.7762C17.7282 18 18.5 17.2282 18.5 16.2762L18.5 1.72383ZM2.24425 1.39683H16.8C16.9795 1.39683 17.1032 1.51854 17.1032 1.69804V9.89418H12.8839C12.4977 9.89418 12.1848 10.1938 12.1848 10.5799C12.1848 12.1027 10.9459 13.3349 9.42309 13.3349C7.93857 13.3349 6.72388 12.1543 6.66372 10.6843C6.66987 10.647 6.67305 10.6205 6.67305 10.5816C6.67305 10.1955 6.36002 9.89419 5.97388 9.89419H1.89683V1.69804C1.89683 1.51854 2.06476 1.39683 2.24425 1.39683ZM16.8 16.6032H2.24425C2.06476 16.6032 1.89683 16.4333 1.89683 16.2538V11.291H5.32183C5.6552 13.2487 7.36739 14.7519 9.42308 14.7519C11.4787 14.7519 13.1909 13.2487 13.5243 11.291H17.1032V16.2538C17.1032 16.4333 16.9795 16.6032 16.8 16.6032Z"
                  fill="white"
                />
                <path
                  d="M5.55463 4.6456H13.4552C13.8413 4.6456 14.1543 4.33334 14.1543 3.94719C14.1543 3.56104 13.8413 3.24878 13.4552 3.24878H5.55463C5.16848 3.24878 4.85547 3.56104 4.85547 3.94719C4.85547 4.33334 5.16848 4.6456 5.55463 4.6456Z"
                  fill="white"
                />
                <path
                  d="M5.55463 7.8624H13.4552C13.8413 7.8624 14.1543 7.55013 14.1543 7.16399C14.1543 6.77785 13.8413 6.46558 13.4552 6.46558H5.55463C5.16848 6.46558 4.85547 6.77785 4.85547 7.16399C4.85547 7.55013 5.16848 7.8624 5.55463 7.8624Z"
                  fill="white"
                />
              </svg>
            </a>
          </li>
          <li className="nav-item mb-4">
            <div data-bs-toggle="dropdown" aria-expanded="false">
              <a
                href="/#"
                className="agent-wrap nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
                data-bs-toggle="tooltip"
                data-bs-placement="right"
                data-bs-original-title="Agent"
              >
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 23 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.5 16.1719C13.4848 16.1719 15.0938 14.5629 15.0938 12.5781C15.0938 10.5934 13.4848 8.98438 11.5 8.98438C9.51523 8.98438 7.90625 10.5934 7.90625 12.5781C7.90625 14.5629 9.51523 16.1719 11.5 16.1719Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17.6094 10.4219C18.4465 10.4205 19.2723 10.6147 20.0211 10.9891C20.7698 11.3635 21.4207 11.9076 21.9219 12.5781"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M1.07812 12.5781C1.57927 11.9076 2.23017 11.3635 2.97891 10.9891C3.72765 10.6147 4.55351 10.4205 5.39062 10.4219"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.32422 19.4061C6.79754 18.4368 7.53359 17.6199 8.44853 17.0485C9.36346 16.477 10.4205 16.1741 11.4992 16.1741C12.5779 16.1741 13.635 16.477 14.5499 17.0485C15.4648 17.6199 16.2009 18.4368 16.6742 19.4061"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.39159 10.4219C4.84592 10.4224 4.31135 10.2677 3.85036 9.97571C3.38937 9.68374 3.02099 9.2666 2.78827 8.77305C2.55554 8.27949 2.46808 7.7299 2.5361 7.18848C2.60412 6.64706 2.82482 6.13619 3.17241 5.71554C3.51999 5.29489 3.98011 4.98185 4.499 4.81299C5.01789 4.64413 5.57412 4.62643 6.1027 4.76195C6.63127 4.89747 7.11037 5.18062 7.484 5.57831C7.85763 5.97601 8.11037 6.47182 8.21268 7.00781"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14.7891 7.00781C14.8914 6.47182 15.1441 5.97601 15.5177 5.57831C15.8914 5.18062 16.3705 4.89747 16.899 4.76195C17.4276 4.62643 17.9839 4.64413 18.5027 4.81299C19.0216 4.98185 19.4818 5.29489 19.8293 5.71554C20.1769 6.13619 20.3976 6.64706 20.4656 7.18848C20.5337 7.7299 20.4462 8.27949 20.2135 8.77305C19.9808 9.2666 19.6124 9.68374 19.1514 9.97571C18.6904 10.2677 18.1558 10.4224 17.6102 10.4219"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <img className="agent-contact" src="/assets/nav-dots.svg" alt="" />
              </a>
            </div>
            <ul className="dropdown-menu  ms-75px mt-n5" aria-labelledby="dropdownMenuLink">
              <li>
                <a
                  className="dropdown-item dropdown-item-hover py-3 px-4"
                  href="/comm-telephony-contact-group/"
                >
                  Contacts
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item dropdown-item-hover py-3 px-4"
                  href="/comm-telephony-contact-group/agents-groups/"
                >
                  Agents & Departments
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item mb-4">
            <a
              href="/#"
              className="nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Chat Widget"
            >
              <svg
                width="25"
                height="23"
                viewBox="0 0 25 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.4375 3.25H13.375V1.5625C13.375 1.41332 13.3157 1.27024 13.2102 1.16475C13.1048 1.05926 12.9617 1 12.8125 1C12.6633 1 12.5202 1.05926 12.4148 1.16475C12.3093 1.27024 12.25 1.41332 12.25 1.5625V3.25H7.1875C6.44179 3.25069 5.72682 3.54723 5.19952 4.07452C4.67223 4.60182 4.37569 5.31679 4.375 6.0625V16.1875C4.37569 16.9332 4.67223 17.6482 5.19952 18.1755C5.72682 18.7028 6.44179 18.9993 7.1875 19H10.2615L12.3445 22.1245C12.3959 22.2015 12.4655 22.2647 12.5471 22.3084C12.6287 22.3521 12.7199 22.3749 12.8125 22.3749C12.9051 22.3749 12.9963 22.3521 13.0779 22.3084C13.1595 22.2647 13.2291 22.2015 13.2805 22.1245L15.3635 19H18.4375C19.1832 18.9993 19.8982 18.7028 20.4255 18.1755C20.9528 17.6482 21.2493 16.9332 21.25 16.1875V6.0625C21.2493 5.31679 20.9528 4.60182 20.4255 4.07452C19.8982 3.54723 19.1832 3.25069 18.4375 3.25ZM20.125 16.1875C20.1245 16.6349 19.9466 17.0638 19.6302 17.3802C19.3138 17.6966 18.8849 17.8745 18.4375 17.875H15.0625C14.9699 17.8751 14.8788 17.8981 14.7972 17.9417C14.7156 17.9854 14.646 18.0485 14.5945 18.1255L12.8125 20.7985L11.0305 18.1255C10.979 18.0485 10.9094 17.9854 10.8278 17.9417C10.7462 17.8981 10.6551 17.8751 10.5625 17.875H7.1875C6.7401 17.8745 6.31116 17.6966 5.9948 17.3802C5.67843 17.0638 5.50049 16.6349 5.5 16.1875V14.5H20.125V16.1875ZM20.125 13.375H5.5V6.0625C5.50049 5.6151 5.67843 5.18616 5.9948 4.8698C6.31116 4.55343 6.7401 4.37549 7.1875 4.375H18.4375C18.8849 4.37549 19.3138 4.55343 19.6302 4.8698C19.9466 5.18616 20.1245 5.6151 20.125 6.0625V13.375ZM10.5625 9.4375C10.5625 9.66 10.4965 9.87751 10.3729 10.0625C10.2493 10.2475 10.0736 10.3917 9.86802 10.4769C9.66245 10.562 9.43625 10.5843 9.21802 10.5409C8.99979 10.4975 8.79934 10.3903 8.642 10.233C8.48467 10.0757 8.37752 9.87521 8.33412 9.65698C8.29071 9.43875 8.31299 9.21255 8.39814 9.00698C8.48328 8.80141 8.62748 8.62571 8.81248 8.5021C8.99749 8.37848 9.215 8.3125 9.4375 8.3125C9.73587 8.3125 10.022 8.43103 10.233 8.642C10.444 8.85298 10.5625 9.13913 10.5625 9.4375ZM17.3125 9.4375C17.3125 9.66 17.2465 9.87751 17.1229 10.0625C16.9993 10.2475 16.8236 10.3917 16.618 10.4769C16.4125 10.562 16.1863 10.5843 15.968 10.5409C15.7498 10.4975 15.5493 10.3903 15.392 10.233C15.2347 10.0757 15.1275 9.87521 15.0841 9.65698C15.0407 9.43875 15.063 9.21255 15.1481 9.00698C15.2333 8.80141 15.3775 8.62571 15.5625 8.5021C15.7475 8.37848 15.965 8.3125 16.1875 8.3125C16.4859 8.3125 16.772 8.43103 16.983 8.642C17.194 8.85298 17.3125 9.13913 17.3125 9.4375ZM2.125 7.1875V11.6875C2.125 11.8367 2.06574 11.9798 1.96025 12.0852C1.85476 12.1907 1.71168 12.25 1.5625 12.25C1.41332 12.25 1.27024 12.1907 1.16475 12.0852C1.05926 11.9798 1 11.8367 1 11.6875V7.1875C1 7.03832 1.05926 6.89524 1.16475 6.78975C1.27024 6.68426 1.41332 6.625 1.5625 6.625C1.71168 6.625 1.85476 6.68426 1.96025 6.78975C2.06574 6.89524 2.125 7.03832 2.125 7.1875ZM24.625 7.1875V11.6875C24.625 11.8367 24.5657 11.9798 24.4602 12.0852C24.3548 12.1907 24.2117 12.25 24.0625 12.25C23.9133 12.25 23.7702 12.1907 23.6648 12.0852C23.5593 11.9798 23.5 11.8367 23.5 11.6875V7.1875C23.5 7.03832 23.5593 6.89524 23.6648 6.78975C23.7702 6.68426 23.9133 6.625 24.0625 6.625C24.2117 6.625 24.3548 6.68426 24.4602 6.78975C24.5657 6.89524 24.625 7.03832 24.625 7.1875Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="0.3"
                />
              </svg>
            </a>
          </li>

          <li className="nav-item mb-4">
            <a
              href="/#"
              className="nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Users Settings"
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 23 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.70312 14.375C12.6803 14.375 15.0938 11.9615 15.0938 8.98438C15.0938 6.00722 12.6803 3.59375 9.70312 3.59375C6.72597 3.59375 4.3125 6.00722 4.3125 8.98438C4.3125 11.9615 6.72597 14.375 9.70312 14.375Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M1.99414 17.9688C2.93863 16.8431 4.1182 15.9379 5.44995 15.3169C6.78169 14.6959 8.2333 14.374 9.70273 14.374C11.1722 14.374 12.6238 14.6959 13.9555 15.3169C15.2873 15.9379 16.4668 16.8431 17.4113 17.9688"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19.7656 13.6562C20.5595 13.6562 21.2031 13.0127 21.2031 12.2188C21.2031 11.4248 20.5595 10.7812 19.7656 10.7812C18.9717 10.7812 18.3281 11.4248 18.3281 12.2188C18.3281 13.0127 18.9717 13.6562 19.7656 13.6562Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19.7656 10.7812V9.70312"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5172 11.5L17.5918 10.9609"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5172 12.9375L17.5918 13.4766"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19.7656 13.6562V14.7344"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.0137 12.9375L21.9391 13.4766"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.0137 11.5L21.9391 10.9609"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>

          <li className="nav-item mb-4">
            <a
              href="/support-widget/article-management/"
              className="nav-link nav-link-side bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0  h-6 w-6 text-decoration-none"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-title="Article Management"
            >
              <svg
                width="19"
                height="18"
                viewBox="0 0 19 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.125 2.8125H3.875C3.56434 2.8125 3.3125 3.06434 3.3125 3.375V14.625C3.3125 14.9357 3.56434 15.1875 3.875 15.1875H6.125C6.43566 15.1875 6.6875 14.9357 6.6875 14.625V3.375C6.6875 3.06434 6.43566 2.8125 6.125 2.8125Z"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.3125 5.625H6.6875"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 2.8125H7.25C6.93934 2.8125 6.6875 3.06434 6.6875 3.375V14.625C6.6875 14.9357 6.93934 15.1875 7.25 15.1875H9.5C9.81066 15.1875 10.0625 14.9357 10.0625 14.625V3.375C10.0625 3.06434 9.81066 2.8125 9.5 2.8125Z"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.6875 12.375H10.0625"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.8424 2.62843L10.6599 3.21343C10.3585 3.2942 10.1797 3.60396 10.2605 3.90531L13.1855 14.8178C13.2663 15.1191 13.576 15.298 13.8774 15.2172L16.0599 14.6322C16.3612 14.5514 16.54 14.2416 16.4593 13.9403L13.5343 3.02781C13.4535 2.72646 13.1437 2.54766 12.8424 2.62843Z"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.5376 12.6002L15.8001 11.7213"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.7939 6.075L14.0564 5.20312"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>
        </ul>
      </aside>
      <div
        className="offcanvas offcanvas-start offcanvas-switcher ms-0 border-0 shadow-7"
        tabIndex="-1"
        id="offcanvasSwitcher"
        aria-labelledby="offcanvasSwitcherLabel"
      >
        <div className="offcanvas-body p-0">
          <button
            type="button"
            className="p-3 btn-close float-end d-block d-lg-none"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />

          <button
            type="button"
            className="p-3 btn-close d-none d-lg-block switcher-close-web"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />

          <div className="bg-white-3 h-100 drop-show">
            <div className="d-flex gap-3 p-4">
              <div className="dropdown-profile-img">
                <img src="/assets/steven.svg" alt="" />
              </div>
              <div className="d-flex flex-column gap-0">
                <div className="fs-14px fw-bold text-primary d-flex gap-3">Steven Paul</div>
                <div className="fw-normal text-primary"> steven@example.com</div>
                <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 gap-md-4 mt-2">
                  <div className="rounded-3 fw-semibold text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-orange-back text-dark">
                    ORGANIZATION ADMIN
                  </div>

                  <div>
                    <a className="mt-2" href="/#">
                      Edit Profile
                    </a>
                  </div>
                </div>
              </div>
              <div className="ms-auto">
                <div
                  role="button"
                  data-bs-toggle="tooltip"
                  data-bs-title="Logout"
                  className=" logout h-5 w-5 d-flex rounded-circle align-items-center justify-content-center  bg-white me-1"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.5628 11.4375H12.4644C12.3894 11.4375 12.3191 11.4703 12.2722 11.5281C12.1628 11.661 12.0457 11.7891 11.9222 11.911C11.4174 12.4163 10.8194 12.8191 10.1613 13.0969C9.4795 13.3849 8.7467 13.5326 8.0066 13.5313C7.25816 13.5313 6.53316 13.3844 5.85191 13.0969C5.19383 12.8191 4.59583 12.4163 4.09097 11.911C3.58521 11.4073 3.18194 10.8104 2.90347 10.1531C2.61441 9.4719 2.4691 8.74846 2.4691 8.00002C2.4691 7.25159 2.61597 6.52815 2.90347 5.8469C3.1816 5.18909 3.5816 4.5969 4.09097 4.08909C4.60035 3.58127 5.19253 3.18127 5.85191 2.90315C6.53316 2.61565 7.25816 2.46877 8.0066 2.46877C8.75503 2.46877 9.48003 2.61409 10.1613 2.90315C10.8207 3.18127 11.4128 3.58127 11.9222 4.08909C12.0457 4.21252 12.1613 4.34065 12.2722 4.4719C12.3191 4.52971 12.391 4.56252 12.4644 4.56252H13.5628C13.6613 4.56252 13.7222 4.45315 13.6675 4.37034C12.4691 2.50784 10.3722 1.27502 7.98941 1.28127C4.24566 1.29065 1.2441 4.32971 1.2816 8.06878C1.3191 11.7485 4.31597 14.7188 8.0066 14.7188C10.3832 14.7188 12.4707 13.4875 13.6675 11.6297C13.7207 11.5469 13.6613 11.4375 13.5628 11.4375ZM14.9519 7.90159L12.7347 6.15159C12.6519 6.08596 12.5316 6.14534 12.5316 6.25002V7.43752H7.62535C7.5566 7.43752 7.50035 7.49377 7.50035 7.56252V8.43752C7.50035 8.50627 7.5566 8.56252 7.62535 8.56252H12.5316V9.75002C12.5316 9.85471 12.6535 9.91409 12.7347 9.84846L14.9519 8.09846C14.9668 8.08677 14.9789 8.07183 14.9872 8.05477C14.9956 8.03772 14.9999 8.019 14.9999 8.00002C14.9999 7.98105 14.9956 7.96233 14.9872 7.94527C14.9789 7.92822 14.9668 7.91328 14.9519 7.90159Z"
                      fill="#D21E1E"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3 pt-1 pb-4 px-5 bg-white border-border-gray-white border-bottom">
              <div className="dropdown-profile-img">
                <img src="/assets/Buildingsimg.svg" alt="" />
              </div>

              <div className="d-flex flex-column gap-1">
                <div className="text-primary fw-500">ABC International pvt. ltd.</div>
                <div className="text-secondary ">abcinternational.gsoftcomm.com</div>
              </div>
              <div className="ms-auto">
                <a data-bs-toggle="tooltip" data-bs-title="Manage organization" href="/#">
                  <img src="/assets/Gear-img.svg" alt="" />
                </a>
              </div>
            </div>

            <div />
            <div className="scroll-custom all-accounts">
              <div className="account-box border border-border-gray-white mx-4 mt-4 rounded">
                <div className="p-4 d-flex align-items-end gap-3 py-3">
                  <div className="d-flex flex-column">
                    <div className="text-secondary font-12">Account</div>

                    <a className="fw-500" href="/#">
                      abcinternational.comm.com
                    </a>
                  </div>
                  <div
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title=""
                    data-bs-original-title="info"
                    aria-label="Team inbox"
                  >
                    <img className="pointer" src="/assets/Info-sidebar.svg" alt="" />
                  </div>
                  <div className="position-relative">
                    <a href="/#" className="copy-button copy-switcher">
                      <img className="pointer" src="/assets/copy-sidebar.svg" alt="" />
                    </a>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/pink-chat.svg" alt="" />
                      <span className="ms-3">comm chat</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
              </div>
              <div className="account-box border border-border-gray-white mx-4 mt-4 rounded">
                <div className="p-4 d-flex align-items-end gap-3 py-3">
                  <div className="d-flex flex-column">
                    <div className="text-secondary font-12">Account</div>

                    <a className="fw-500" alt="" href="/#">
                      abcinternational.comm.com
                    </a>
                  </div>
                  <div
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title=""
                    data-bs-original-title="info"
                    aria-label="Team inbox"
                  >
                    <img className="pointer" src="/assets/Info-sidebar.svg" alt="" />
                  </div>
                  <div className="position-relative">
                    <a href="/#" className="copy-button copy-switcher">
                      <img className="pointer" src="/assets/copy-sidebar.svg" alt="" />
                    </a>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/pink-chat.svg" alt="" />
                      <span className="ms-3">comm chat</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
              </div>
              <div className="account-box border border-border-gray-white mx-4 mt-4 rounded">
                <div className="p-4 d-flex align-items-end gap-3 py-3">
                  <div className="d-flex flex-column">
                    <div className="text-secondary font-12">Account</div>

                    <a className="fw-500" href="/#">
                      abcinternational.comm.com
                    </a>
                  </div>
                  <div
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title=""
                    data-bs-original-title="info"
                    aria-label="Team inbox"
                  >
                    <img className="pointer" src="/assets/Info-sidebar.svg" alt="" />
                  </div>
                  <div className="position-relative">
                    <a href="/#" className="copy-button copy-switcher">
                      <img className="pointer" src="/assets/copy-sidebar.svg" alt="" />
                    </a>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/pink-chat.svg" alt="" />
                      <span className="ms-3">comm chat</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/com-voice.svg" alt="" />
                      <span className="ms-3">comm voice</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
              </div>

              <div className="account-box border border-border-gray-white mx-4 mt-4 rounded">
                <div className="p-4 d-flex align-items-end gap-3 py-3">
                  <div className="d-flex flex-column">
                    <div className="text-secondary font-12">Account</div>

                    <a className="fw-500" href="/#">
                      abcinternational.comm.com
                    </a>
                  </div>
                  <div
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title=""
                    data-bs-original-title="info"
                    aria-label="Team inbox"
                  >
                    <img className="pointer" src="/assets/Info-sidebar.svg" alt="" />
                  </div>
                  <div className="position-relative">
                    <a href="/#" className="copy-button copy-switcher">
                      <img className="pointer" src="/assets/copy-sidebar.svg" alt="" />
                    </a>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/pink-chat.svg" alt="" />
                      <span className="ms-3">comm chat</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
                <div className="d-flex gap-3 px-4 mb-3 gap-4 align-items-center">
                  <div>
                    <a href="/#" className="text-primary hover">
                      <img src="/assets/com-voice.svg" alt="" />
                      <span className="ms-3">comm voice</span>
                    </a>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="card-circle-org h-1 w-1 bg-s-green float-end d-block rounded-circle" />
                    <span className="text-s-green ms-2">Active</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-aqua-haze p-4 mt-4 all-apps">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  {' '}
                  <h5 className="text-primary fw-500 w-100 flex-wrap fs-13px mb-0">
                    Experience other products6
                  </h5>
                </div>

                <div>
                  <a href="/#">All apps</a>
                </div>
              </div>

              <div className="row align-items-center justify-content-between mt-3 ">
                <div className="col-lg-3 col-sm-3 col-6 chat-img rounded">
                  <div className="">
                    <a href="/#" className="text-primary text-hover">
                      <div className="d-flex flex-column gap-2 align-items-center justify-content-center p-2 rounded">
                        <img width="30" src="/assets/comm-chat.svg" alt="" />
                        <span className="text-center">
                          Comm <br /> Chat
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="col-lg-3 col-sm-3 col-6 chat-img rounded">
                  <div className="">
                    <a href="/#" className="text-primary text-hover">
                      <div className="d-flex flex-column align-items-center justify-content-center gap-2 p-2 rounded">
                        <img width="30" src="/assets/comm-voice.svg" alt="" />
                        <span className="text-center">
                          Comm <br /> Voice
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="col-lg-3 col-sm-3 col-6 chat-img rounded">
                  <div className="">
                    <a href="/#" className="text-primary text-hover">
                      <div className="d-flex flex-column align-items-center justify-content-center gap-2 p-2 rounded">
                        <img width="30" src="/assets/comm-support.svg" alt="" />
                        <span className="text-center">
                          Comm <br /> Support
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="col-lg-3 col-sm-3 col-6 chat-img rounded">
                  <div className="">
                    <a href="/#" className="text-primary text-hover">
                      <div className="d-flex  flex-column align-items-center justify-content-center gap-2 p-2 rounded">
                        <img width="30" src="/assets/comm-omni.svg" alt="" />
                        <span className="text-center">
                          Comm <br /> Omnichannel
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-4 pb-0">
                <a href="/#">
                  <span className="pe-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 10H13C13.1326 10 13.2598 9.94732 13.3536 9.85355C13.4473 9.75979 13.5 9.63261 13.5 9.5V3C13.5 2.86739 13.4473 2.74021 13.3536 2.64645C13.2598 2.55268 13.1326 2.5 13 2.5H6C5.86739 2.5 5.74021 2.55268 5.64645 2.64645C5.55268 2.74021 5.5 2.86739 5.5 3V3.5"
                        stroke="#645DF6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M6.5 8.5L5 10L6.5 11.5" fill="#645DF6" />
                      <path
                        d="M6.5 8.5L5 10L6.5 11.5"
                        stroke="#645DF6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11 6H3C2.86739 6 2.74021 6.05268 2.64645 6.14645C2.55268 6.24021 2.5 6.36739 2.5 6.5V13C2.5 13.1326 2.55268 13.2598 2.64645 13.3536C2.74021 13.4473 2.86739 13.5 3 13.5H10C10.1326 13.5 10.2598 13.4473 10.3536 13.3536C10.4473 13.2598 10.5 13.1326 10.5 13V12.5"
                        stroke="#645DF6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.5 7.5L11 6L9.5 4.5"
                        stroke="#645DF6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  Comm Migrate
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SideNav;
