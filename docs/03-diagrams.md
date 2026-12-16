# Diagrams

## User flow

```mermaid
flowchart TD
    Start([Open the app]) --> Select[Select services]
    Select --> IsWeb{Web selected?}
    IsWeb -- Yes --> Configure[Set pages and languages]
    IsWeb -- No --> Total[See total and breakdown]
    Configure --> Total
    Total --> Form[Fill in client details]
    Form --> Valid{Valid details and at least one service?}
    Valid -- No --> Errors[Show errors]
    Errors --> Form
    Valid -- Yes --> Save[Save budget with unique ID]
    Save --> Detail[View budget detail]
    Detail --> Share[Share link]
    Detail --> Pdf[Export to PDF]
    Detail --> History[Budget history]
    Start --> History
    History --> Find[Search, filter or sort]
    Find --> Detail
```

## Data model

```mermaid
classDiagram
    class Budget {
        string id
        string createdAt
        number total
    }
    class Client {
        string fullName
        string phone
        string email
    }
    class BudgetLine {
        string serviceId
        number price
    }
    class WebOptions {
        number pages
        number languages
    }
    Budget "1" *-- "1" Client
    Budget "1" *-- "1..*" BudgetLine
    BudgetLine "1" *-- "0..1" WebOptions
```

Each budget line keeps the price at the time it was generated, so a later price change does not alter old budgets.

## Architecture

```mermaid
flowchart LR
    Config[JSON config: prices and texts] --> Logic[Pricing logic: pure functions]
    Config --> UI[Pages and components]
    UI --> Hooks[Custom hooks]
    Hooks --> Logic
    Hooks --> Service[Budget storage service]
    Service --> Storage[(localStorage)]
```
