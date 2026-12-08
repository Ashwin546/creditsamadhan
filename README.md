# Credit Samadhan Loan EMI Calculator

A responsive React calculator for estimating monthly loan repayments. Enter a
loan amount, annual interest rate, and tenure to see the estimated monthly EMI,
total interest, and total amount payable.

## Requirements

- Node.js and npm

## Getting started

From this directory, install dependencies and start the development server:

```sh
cd creditsamadhan
npm install
npm run dev
```

Vite prints the local URL when the server is ready.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Calculator behavior

- Loan amount must be greater than ₹0.
- Annual interest rate must be between 0% and 100%, inclusive.
- Tenure must be a whole number from 1 to 30 years.
- EMI is calculated with the standard reducing-balance formula using monthly
  payments. A 0% interest rate is handled as principal divided by the number of
  monthly payments.

Results are estimates and may differ from a lender's final offer or repayment
schedule.
