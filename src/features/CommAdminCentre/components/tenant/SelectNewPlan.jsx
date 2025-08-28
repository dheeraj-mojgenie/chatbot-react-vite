import React, { useState } from 'react';
import SelectNewPlanItem from './SelectNewPlanItem';
import SelectBox from './Selectbox';

function SelectNewPlan({ setIsModalVisible, id }) {
  const [duration, setDuration] = useState('Monthly');
  return (
    <div className="" style={{ marginTop: '0px' }}>
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 mb-2">Select New Plan</h4>
        </div>
        <div style={{ maxWidth: '196px', width: '100%' }}>
          <div>
            <SelectBox
              options={[
                { id: 0, label: 'Monthly', values: 'Monthly' },
                { id: 1, label: 'Quarterly', values: 'Quarterly' },
                { id: 2, label: 'Yearly', values: 'Yearly' },
              ]}
              value={duration}
              onChange={(value) => setDuration(value)}
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="row anually-content">
          <div className="col-sm-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              id={id}
              price="₹ 2000"
              agentNumber="1"
              virtualNumber="1"
              freemin="2500 minutes free"
              current="true"
              heading="Essential"
              options={[
                'Buy Local Numbers ',
                'Buy Toll-free Numbers (international)',
                'Inbound Caller ID',
                'Desktop Notifications',
                'Call Notes',
                'Custom Greetings',
                ' Call Metrics',
              ]}
              setIsModalVisible={setIsModalVisible}
            />
          </div>
          <div className="col-sm-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              id={id}
              price="₹ 3800"
              agentNumber="4"
              plan="Essential Plan +"
              virtualNumber="2"
              freemin="4000 minutes free"
              heading="Growth"
              modalId="#changePlanModal"
              options={[
                'Number Porting',
                'Essential Call Queues',
                'Wait Queues',
                'Voicemail',
                'Warm Transfer',
                'Call Recording',
                'Pre-built Reports',
                'Parallel Calling',
                'Queue Transfer',
              ]}
              setIsModalVisible={setIsModalVisible}
            />
          </div>
          <div className="col-sm-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              id={id}
              price="₹ 5499"
              agentNumber="Unlimited"
              virtualNumber="Unlimited"
              freemin="5500 minutes free"
              loadMore="true"
              plan="Growth Plan +"
              modalId="#changePlanModal"
              heading="Business"
              options={[
                'Holiday Routing',
                'Advanced Call Metrics',
                'Call Barging',
                'Call Center Agent Statuses',
                'Call Recording Opt-out',
                'Agent Availability Report',
                ' Queue Callback (Virtual Hold)',
                'Routing Automation',
              ]}
              setIsModalVisible={setIsModalVisible}
            />
          </div>
          <div className="col-sm-6 col-lg-3 mb-lg-0 mb-4">
            <div className="px-30px py-25px rounded-3 plan-item h-100 position-relative">
              <h4 className="fs-16px fw-500 mt-4 mb-1 mt-sm-0" style={{ color: '#6777A0' }}>
                Enterprise
              </h4>
              <div style={{ minHeight: '186px' }}>
                <p className="fs-20px fw-bolder mt-0">Custom Pricing</p>
                <p className="mt-4 fs-13px fw-500 text-secondary mb-2">
                  Contact us to get a tailor-made plans best suited for your organization.
                </p>
                <p className="mt-4 fs-13px fw-500 text-secondary mb-2">
                  We will provides you the best option for you.
                </p>
              </div>
              <div className="my-3">
                <a
                  className="subscription-edit-billing-button color-blue-active rounded-2 px-1 py-12px fs-13px fw-500 d-block text-center"
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  CONTACT SUPPORT
                </a>
              </div>
              <hr className="mt-4 mb-26px" />
              <p className="mt-5 fs-13px fw-500 text-secondary m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla tincidunt pretium
                augue.
              </p>
              <div className="text-center mt-5">
                <img src="/sub-and-billing/best-price.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="row monthly-content d-none">
          <div className="col-md-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              price="₹ 2000"
              agentNumber="1"
              virtualNumber="1"
              freemin="2500 minutes free"
              current="true"
              heading="Essential"
              options={[
                'Buy Local Numbers ',
                'Buy Toll-free Numbers (international)',
                'Inbound Caller ID',
                'Desktop Notifications',
                'Call Notes',
                'Custom Greetings',
                ' Call Metrics',
              ]}
            />
          </div>
          <div className="col-md-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              price="₹ 3800"
              agentNumber="4"
              virtualNumber="2"
              freemin="4000 minutes free"
              heading="Growth"
              modalId="#upgradeModal"
              options={[
                'Number Porting',
                'Essential Call Queues',
                'Wait Queues',
                'Voicemail',
                'Warm Transfer',
                'Call Recording',
                'Pre-built Reports',
                'Parallel Calling',
                'Queue Transfer',
              ]}
            />
          </div>
          <div className="col-md-6 col-lg-3 mb-lg-0 mb-4">
            <SelectNewPlanItem
              price="₹ 5499"
              agentNumber="Unlimited"
              virtualNumber="Unlimited"
              freemin="5500 minutes free"
              modalId="#DowngradeModal"
              heading="Business"
              options={[
                'Holidaay Routing',
                'Advanced Call Metrics',
                'Call Barging',
                'Call Center Agent Statuses',
                'Call Recording Opt-out',
                'Agent Availability Report',
                ' Queue Callback (Virtual Hold)',
                'Routing Automation',
              ]}
            />
          </div>
          <div className="col-md-6 col-lg-3 mb-lg-0 mb-4">
            <div className="px-30px py-25px rounded-3 plan-item h-100 position-relative">
              <h4 className="fs-16px fw-500 mt-4 mb-1 mt-sm-0" style={{ color: '#6777A0' }}>
                Enterprise
              </h4>
              <p className="fs-20px fw-bolder mt-0 ">Custom Pricing</p>
              <p className="mt-4 fs-13px fw-500 text-secondary mb-2">
                Contact us to get best suited plan.
              </p>
              <div className="my-3">
                <a
                  className="subscription-edit-billing-button color-blue-active rounded-2 px-1 py-12px fs-13px fw-500 d-block text-center"
                  href="#/"
                >
                  CONTACT SALES
                </a>
              </div>
              <p className="mt-4 fs-13px fw-500 text-secondary m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla tincidunt pretium
                augue.
              </p>
              <div className="text-center mt-5">
                <img src="/sub-and-billing/best-price.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectNewPlan;
