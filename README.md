# Expense Tracker Web

A simple expense tracker built with HTML, CSS and JavaScript. Add your daily expenses, see the total and category-wise spending, and your data stays saved in the browser.

## What it does

You enter an expense with a title, amount, category and date. The expense appears in the list, the overall total and the category-wise totals update immediately, and everything is saved in `localStorage`, so your expenses are still there when you reopen the page.

## Features

- Add an expense with title, amount, category and date
- Categories: Food, Transport, Shopping, Bills, Entertainment, Education and Other
- List of all expenses, newest first
- Delete any expense
- Total spending and number of expenses
- Category-wise totals
- Data persists in the browser using `localStorage`
- Clean, responsive layout that works on mobile screens

## Tech used

- HTML5 for the page structure and form
- CSS3 for styling and layout
- Vanilla JavaScript for the logic and `localStorage`

## How to run

Download or clone this repository, then open `index.html` in any web browser. No server or installation is needed.

## Project structure

```
expense-tracker-web/
|-- index.html    # page structure and expense form
|-- style.css     # styling
|-- script.js     # add, delete, totals and localStorage logic
`-- README.md
```

## Future improvements

- Filter expenses by month or category
- Edit an existing expense
- Monthly budget with a warning when it is crossed
- Charts for category-wise spending
- Export expenses to CSV
