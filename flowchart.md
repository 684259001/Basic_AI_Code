# Electricity Bill Calculator Flowchart

## Main Program Flow

```mermaid
graph TD
    A[Start Program] --> B[Create Scanner Object]
    B --> C[Prompt User for Units]
    C --> D[Read Units Input]
    D --> E[Call calculateElectricityBill]
    E --> F[Display Bill Details]
    F --> G[Close Scanner]
    G --> H[End Program]
```

## Bill Calculation Logic Flow

```mermaid
graph TD
    A[Start calculateElectricityBill] --> B{Check if units <= 0}
    B -->|Yes| C[Return 0.0]
    B -->|No| D{Check units <= 150}
    D -->|Yes| E[Calculate: units × 3.50]
    D -->|No| F{Check units <= 400}
    F -->|Yes| G[Calculate: 150×3.50 + (units-150)×4.20]
    F -->|No| H[Calculate: 150×3.50 + 250×4.20 + (units-400)×5.00]
    E --> I[Add Service Fee: +50.0]
    G --> I
    H --> I
    C --> J[Return Total Cost]
    I --> J
```

## Detailed Decision Flow

```mermaid
graph LR
    A[Input Units] --> B{Units Validation}
    B -->|units <= 0| C[Zero Bill]
    B -->|units > 0| D[Unit Range Check]
    
    D --> E{units <= 150}
    E -->|True| F[Tier 1: 3.50/unit]
    E -->|False| G{units <= 400}
    
    G -->|True| H[Tier 2: 4.20/unit]
    G -->|False| I[Tier 3: 5.00/unit]
    
    F --> J[Add 50 THB Service Fee]
    H --> J
    I --> J
    C --> K[Output Result]
    J --> K
```

## Process Steps Breakdown

### 1. Input Processing
```mermaid
graph TB
    A[Scanner Initialization] --> B[Display Prompt]
    B --> C[User Input]
    C --> D[Data Validation]
    D --> E[Pass to Calculator]
```

### 2. Calculation Process
```mermaid
graph TB
    A[Receive Units] --> B[Validate Input]
    B --> C[Determine Rate Tier]
    C --> D[Apply Rate Calculation]
    D --> E[Add Service Fee]
    E --> F[Return Total]
```

### 3. Output Display
```mermaid
graph TB
    A[Receive Bill Amount] --> B[Format Output]
    B --> C[Display Usage Details]
    C --> D[Show Total Amount]
    D --> E[Formatted to 2 Decimals]
```

## Conditional Logic Tree

```mermaid
graph TD
    A[Electricity Units] --> B{Condition Check}
    B --> C[units ≤ 0]
    B --> D[units ≤ 150]
    B --> E[units ≤ 400]
    B --> F[units > 400]
    
    C --> G[Return 0.0 THB]
    D --> H[Rate: 3.50 THB/unit]
    E --> I[Rate: 4.20 THB/unit<br/>First 150: 3.50 THB/unit]
    F --> J[Rate: 5.00 THB/unit<br/>First 400: Mixed Rates]
    
    G --> K[Add 50 THB Service Fee]
    H --> K
    I --> K
    J --> K
    K --> L[Final Bill Amount]
```

## Program Execution Flow

```mermaid
sequenceDiagram
    participant User
    participant Main
    participant Calculator
    participant Output
    
    User->>Main: Run Program
    Main->>User: Prompt for Units
    User->>Main: Enter Units Value
    Main->>Calculator: Call calculateElectricityBill()
    Calculator->>Calculator: Validate Input
    Calculator->>Calculator: Determine Rate Tier
    Calculator->>Calculator: Calculate Cost
    Calculator->>Calculator: Add Service Fee
    Calculator->>Main: Return Total Amount
    Main->>Output: Format and Display Results
    Output->>User: Show Final Bill
```

This flowchart documentation shows the complete program flow from user input through calculation to final output display, illustrating both the main program structure and the detailed billing calculation logic.