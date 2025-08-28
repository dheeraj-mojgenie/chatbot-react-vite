import React, { useState } from 'react';
import ChartOfAccountsAsset from './ChartOfAccountsAsset';
import ChartOfAccountsLiability from './ChartOfAccountsLiability';
import ChartOfAccountsIncome from './ChartOfAccountsIncome';
import ChartOfAccountsExpense from './ChartOfAccountsExpense';
import ChartOfAccountsOther from './ChartOfAccountsOther';

function ChartOfAccountsTab() {
  const [asset, setAsset] = useState(true);
  const [liability, setLiability] = useState(false);
  const [income, setIncome] = useState(false);
  const [expense, setExpense] = useState(false);
  const [other, setOther] = useState(false);

  const AssetClickHandler = () => {
    setAsset(true);
    setLiability(false);
    setIncome(false);
    setExpense(false);
    setOther(false);
  };

  const LiabilityClickHandler = () => {
    setAsset(false);
    setLiability(true);
    setIncome(false);
    setExpense(false);
    setOther(false);
  };

  const IncomeClickHandler = () => {
    setAsset(false);
    setLiability(false);
    setIncome(true);
    setExpense(false);
    setOther(false);
  };

  const ExpenseClickHandler = () => {
    setAsset(false);
    setLiability(false);
    setIncome(false);
    setExpense(true);
    setOther(false);
  };

  const OtherClickHandler = () => {
    setAsset(false);
    setLiability(false);
    setIncome(false);
    setExpense(false);
    setOther(true);
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-2 flex-wrap">
        <button
          type="button"
          className={`tab-button ${asset === true && 'active'}`}
          onClick={AssetClickHandler}
        >
          Asset
        </button>
        <button
          type="button"
          className={`tab-button ${liability === true && 'active'}`}
          onClick={LiabilityClickHandler}
        >
          Liability
        </button>
        <button
          type="button"
          className={`tab-button ${income === true && 'active'}`}
          onClick={IncomeClickHandler}
        >
          Income
        </button>
        <button
          type="button"
          className={`tab-button ${expense === true && 'active'}`}
          onClick={ExpenseClickHandler}
        >
          Expense
        </button>
        <button
          type="button"
          className={`tab-button ${other === true && 'active'}`}
          onClick={OtherClickHandler}
        >
          Other
        </button>
      </div>
      <div className="mt-3">
        {asset === true && (
          <div>
            {' '}
            <ChartOfAccountsAsset />
          </div>
        )}
        {liability === true && (
          <div>
            <ChartOfAccountsLiability />
          </div>
        )}
        {income === true && (
          <div>
            <ChartOfAccountsIncome />
          </div>
        )}
        {expense === true && (
          <div>
            <ChartOfAccountsExpense />
          </div>
        )}
        {other === true && (
          <div>
            <ChartOfAccountsOther />
          </div>
        )}
      </div>
    </div>
  );
}

export default ChartOfAccountsTab;
