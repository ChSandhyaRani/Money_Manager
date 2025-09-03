import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

import './index.css'

const transactionTypeOptions = [
  {optionId: 'INCOME', displayText: 'Income'},
  {optionId: 'EXPENSES', displayText: 'Expenses'},
]

class MoneyManager extends Component {
  state = {
    titleInput: '',
    amountInput: '',
    typeInput: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {titleInput, amountInput, typeInput} = this.state
    const amount = parseInt(amountInput)

    const newTransaction = {
      id: uuidv4(),
      title: titleInput,
      amount,
      type: typeInput,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      titleInput: '',
      amountInput: '',
      typeInput: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    this.setState(prevState => ({
      transactionsList: prevState.transactionsList.filter(
        transaction => transaction.id !== id,
      ),
    }))
  }

  getAmounts = () => {
    const {transactionsList} = this.state
    let income = 0
    let expenses = 0

    transactionsList.forEach(each => {
      if (each.type === 'INCOME') {
        income += each.amount
      } else {
        expenses += each.amount
      }
    })

    return {
      income,
      expenses,
      balance: income - expenses,
    }
  }

  render() {
    const {titleInput, amountInput, typeInput, transactionsList} = this.state
    const {income, expenses, balance} = this.getAmounts()

    return (
      <div className="money-manager-container">
        <div className="header">
          <h1>Hi, Richard</h1>
          <p>
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <MoneyDetails
          incomeAmount={income}
          expensesAmount={expenses}
          balanceAmount={balance}
        />

        <div className="bottom-container">
          <form className="transaction-form" onSubmit={this.onAddTransaction}>
            <h1>Add Transaction</h1>
            <label htmlFor="title">TITLE</label>
            <input
              type="text"
              id="title"
              value={titleInput}
              onChange={e => this.setState({titleInput: e.target.value})}
              placeholder="TITLE"
            />

            <label htmlFor="amount">AMOUNT</label>
            <input
              type="text"
              id="amount"
              value={amountInput}
              onChange={e => this.setState({amountInput: e.target.value})}
              placeholder="AMOUNT"
            />

            <label htmlFor="type">TYPE</label>
            <select
              id="type"
              value={typeInput}
              onChange={e => this.setState({typeInput: e.target.value})}
            >
              {transactionTypeOptions.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </select>
            <button type="submit">Add</button>
          </form>

          <div className="transaction-history">
            <h1>History</h1>
            <ul>
              <li className="history-header">
                <p>Title</p>
                <p>Amount</p>
                <p>Type</p>
              </li>
              {transactionsList.map(each => (
                <TransactionItem
                  key={each.id}
                  transaction={each}
                  onDelete={this.deleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
