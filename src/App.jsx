import { useState } from 'react'
import './App.css'

const initialValues = {
  amount: '2500000',
  rate: '8.5',
  tenure: '20',
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function getErrors(values) {
  const amount = Number(values.amount)
  const rate = Number(values.rate)
  const tenure = Number(values.tenure)
  const errors = {}

  if (!values.amount || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Enter a loan amount greater than ₹0.'
  }
  if (values.rate === '' || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an interest rate between 0% and 100%.'
  }
  if (
    values.tenure === '' ||
    !Number.isInteger(tenure) ||
    tenure < 1 ||
    tenure > 100
  ) {
    errors.tenure = 'Choose a tenure from 1 to 100 years.'
  }

  return errors
}

function App() {
  const [values, setValues] = useState(initialValues)
  const errors = getErrors(values)
  const hasErrors = Object.keys(errors).length > 0

  let emi = 0
  let totalPayment = 0
  let totalInterest = 0
  let months = 0

  if (!hasErrors) {
    const principal = Number(values.amount)
    const monthlyRate = Number(values.rate) / 100 / 12
    months = Number(values.tenure) * 12
    emi =
      monthlyRate === 0
        ? principal / months
        : (principal *
            monthlyRate *
            (1 + monthlyRate) ** months) /
          ((1 + monthlyRate) ** months - 1)
    totalPayment = emi * months
    totalInterest = Math.max(0, totalPayment - principal)
  }

  const principalShare =
    totalPayment > 0 ? (Number(values.amount) / totalPayment) * 100 : 0

  function updateValue(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Credit Samadhan home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 23.5 13 7l5.2 10.1 3-5.7L27 23.5H5Z" />
              <path d="M10 23.5h17" />
            </svg>
          </span>
          <span>credit<span className="brand-light">samadhan</span></span>
        </a>
        <span className="topbar-note"><span className="secure-dot" /> Simple tools for smarter borrowing</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div className="eyebrow"><span /> LOAN PLANNER</div>
        <h1 id="page-title">Plan your loan.<br /><span>Own your next step.</span></h1>
        <p>Get a clear picture of your monthly payments before you make a decision.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div className="heading-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 19.5h16M6.5 16V9.5M12 16V5.5M17.5 16v-4" />
                <path d="M4 4.5h16v15H4z" />
              </svg>
            </div>
            <div>
              <h2>Loan details</h2>
              <p>Adjust the numbers to match your plan</p>
            </div>
          </div>

          <div className="fields">
            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className={`input-wrap${errors.amount ? ' has-error' : ''}`}>
                <span className="input-prefix" aria-hidden="true">₹</span>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="1"
                  step="1000"
                  inputMode="decimal"
                  value={values.amount}
                  onChange={updateValue}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'amount-error amount-hint' : 'amount-hint'}
                />
              </div>
              {errors.amount ? (
                <p className="field-error" id="amount-error">{errors.amount}</p>
              ) : (
                <p className="field-hint" id="amount-hint">Enter the amount you wish to borrow</p>
              )}
              {errors.amount && <span className="sr-only" id="amount-hint">Amount in Indian rupees</span>}
            </div>

            <div className="field">
              <label htmlFor="rate">Interest rate</label>
              <div className={`input-wrap${errors.rate ? ' has-error' : ''}`}>
                <input
                  id="rate"
                  name="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  inputMode="decimal"
                  value={values.rate}
                  onChange={updateValue}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? 'rate-error rate-hint' : 'rate-hint'}
                />
                <span className="input-suffix" aria-hidden="true">% <span>p.a.</span></span>
              </div>
              {errors.rate ? (
                <p className="field-error" id="rate-error">{errors.rate}</p>
              ) : (
                <p className="field-hint" id="rate-hint">Annual interest rate offered by lender</p>
              )}
              {errors.rate && <span className="sr-only" id="rate-hint">Annual percentage rate</span>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className={`input-wrap${errors.tenure ? ' has-error' : ''}`}>
                <input
                  id="tenure"
                  name="tenure"
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  inputMode="numeric"
                  value={values.tenure}
                  onChange={updateValue}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={errors.tenure ? 'tenure-error tenure-hint' : 'tenure-hint'}
                />
                <span className="input-suffix">Years</span>
              </div>
              {errors.tenure ? (
                <p className="field-error" id="tenure-error">{errors.tenure}</p>
              ) : (
                <p className="field-hint" id="tenure-hint">Choose a period between 1 and 30 years</p>
              )}
              {errors.tenure && <span className="sr-only" id="tenure-hint">Tenure in years</span>}
            </div>
          </div>

          <div className="calculation-note">
            <span className="info-icon" aria-hidden="true">i</span>
            <p>Your EMI is calculated monthly on a reducing balance basis.</p>
          </div>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-topline">
            <span className="result-label">YOUR MONTHLY EMI</span>
            <span className="result-spark" aria-hidden="true">✦</span>
          </div>
          {hasErrors ? (
            <div className="result-invalid">
              <span className="result-placeholder">₹ —</span>
              <p>Enter valid loan details to see your estimate.</p>
            </div>
          ) : (
            <>
              <p className="emi-amount">{currency.format(emi)}<span>/mo</span></p>
              <p className="payment-caption">for {months} monthly payments</p>
              <div className="result-divider" />
              <div className="result-row">
                <span>Total interest</span>
                <strong>{currency.format(totalInterest)}</strong>
              </div>
              <div className="result-row">
                <span>Total amount payable</span>
                <strong>{currency.format(totalPayment)}</strong>
              </div>
              <div className="breakdown">
                <div className="breakdown-bar" role="img" aria-label={`Principal ${principalShare.toFixed(0)} percent, interest ${(100 - principalShare).toFixed(0)} percent`}>
                  <span style={{ width: `${principalShare}%` }} />
                </div>
                <div className="breakdown-legend">
                  <span><i className="legend-principal" /> Principal</span>
                  <span><i className="legend-interest" /> Interest</span>
                </div>
              </div>
            </>
          )}
          <p className="disclaimer">This is an estimate. Your lender may apply different terms.</p>
        </div>
      </section>

      <footer className="page-footer">
        <span>Make informed decisions, one step at a time.</span>
        <span className="footer-tag"><span /> No sign-up needed</span>
      </footer>
    </main>
  )
}

export default App
