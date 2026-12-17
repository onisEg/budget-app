# User stories

Priority: **Must** (level 1), **Should** (level 2), **Could** (level 3 and improvements).

## Epic 1: Custom budget creation

### US-01 Select services (Must)

As a potential client, I want to select one or more services so that I only pay for what I need.

- SEO, Ads and Web are shown with a title, description and price.
- Each service can be selected and deselected with a checkbox.
- A selected service is visually highlighted, and not by color alone.

### US-02 See the total instantly (Must)

As a potential client, I want to see the price update as I choose so that I understand the cost.

- The total starts at 0 €.
- The total updates on every change without reloading the page.
- A breakdown shows the cost of each selected service.
- Screen readers announce the new total.

### US-03 Configure the Web service (Must)

As a potential client, I want to set the number of pages and languages so that the price fits my project.

- The options appear only when Web is selected.
- Both values are whole numbers with a minimum of 1.
- Values can be changed with the − and + buttons or by typing.
- The Web price is 500 € + (pages + languages) × 30 €.

### US-04 Get help with the options (Could)

As a potential client, I want an explanation of each option so that I know what I am paying for.

- A help button opens a dialog with the explanation and cost.
- The dialog closes with a button or the Escape key, and focus returns to the help button.

## Epic 2: Budget generation

### US-05 Request a budget (Must)

As a potential client, I want to enter my details so that I receive a personalized budget.

- Full name, phone and email are required.
- Invalid fields show a clear message next to the field.
- A budget cannot be requested with no service selected.

### US-06 View the generated budget (Must)

As a potential client, I want to see the full budget in one view so that I can review it.

- The view shows the date, client details, services, cost breakdown and total.
- Each budget has a unique ID and its own URL.
- An unknown ID shows a "budget not found" message with a link home.

## Epic 3: Budget history

### US-07 Keep and list budgets (Should)

As a sales team member, I want a list of generated budgets so that I can follow them up.

- Budgets are still there after reloading the page.
- Each item shows client details, date, services, total and a link to the detail.
- An empty list shows a helpful message.

### US-08 Search budgets (Should)

As a sales team member, I want to search by client name so that I can find a budget quickly.

- The search ignores upper case and accents.
- A search with no results shows a message.

### US-09 Sort and filter budgets (Should)

As a sales team member, I want to sort and filter the list so that I can focus on what matters.

- Budgets can be sorted by date, amount or name, in both directions.
- Budgets can be filtered by service.
- Search, filter and sorting work together.

## Epic 4: Budget sharing

### US-10 Share a budget by URL (Could)

As a potential client, I want to share my budget with a link so that others can review it.

- A button copies the link and confirms that it was copied.
- The link shows the full budget on another device.
- An invalid or incomplete link shows an error message.

### US-11 Export to PDF (Could)

As a potential client, I want to save the budget as a PDF so that I can keep or send it.

- The PDF contains the full budget, without buttons or navigation.
