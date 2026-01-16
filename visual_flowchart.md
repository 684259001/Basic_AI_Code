# Visual Flowchart for Electricity Bill Calculator

## 🔄 Main Program Flow Diagram

```
┌─────────────────┐
│   START         │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Create Scanner  │
│    Object       │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Prompt User for │
│    Units        │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Read Units      │
│    Input        │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Call            │
│ calculate-      │
│ ElectricityBill │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Display Bill    │
│   Details       │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Close Scanner   │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│     END         │
└─────────────────┘
```

## 💰 Bill Calculation Logic Flow

```
                    ┌─────────────────────┐
                    │ Start Calculation   │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │ Is units ≤ 0 ?      │
                    └─────┬─────────┬─────┘
                          │ YES     │ NO
                          ▼         ▼
              ┌─────────────────┐   │
              │ Return 0.0      │   │
              └─────────────────┘   │
                                    ▼
                    ┌─────────────────────┐
                    │ Is units ≤ 150 ?    │
                    └─────┬─────────┬─────┘
                          │ YES     │ NO
                          ▼         ▼
              ┌─────────────────┐   │
              │ units × 3.50    │   │
              └─────────────────┘   │
                                    ▼
                    ┌─────────────────────┐
                    │ Is units ≤ 400 ?    │
                    └─────┬─────────┬─────┘
                          │ YES     │ NO
                          ▼         ▼
        ┌─────────────────────────┐ │
        │ 150×3.50 +              │ │
        │ (units-150)×4.20        │ │
        └─────────────────────────┘ │
                                    ▼
                  ┌─────────────────────────┐
                  │ 150×3.50 + 250×4.20 +   │
                  │ (units-400)×5.00        │
                  └─────────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────┐
                    │ Add Service Fee     │
                    │      (+50.0)        │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Return Total Cost   │
                    └─────────────────────┘
```

## 🔍 Detailed Decision Tree

```
                    ┌─────────────────────┐
                    │   Input Units       │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │   Validate Input    │
                    │   units ≤ 0 ?       │
                    └─────┬─────────┬─────┘
                          │         │
                     YES  │         │  NO
                          ▼         ▼
              ┌─────────────────┐   │
              │   Zero Bill     │   │
              │   (0.0 THB)     │   │
              └─────────┬───────┘   │
                        │           │
                        ▼           ▼
              ┌───────────────────────────┐
              │      Check Unit Range     │
              └────────────┬──────────────┘
                           │
                ┌──────────┼──────────┐
                │          │          │
                ▼          ▼          ▼
        ┌────────────┐ ┌─────────┐ ┌─────────────┐
        │≤150 units  │ │≤400 units│ │>400 units   │
        │3.50 THB/unit│ │Mixed rates│ │Mixed rates  │
        └──────┬─────┘ └────┬────┘ └──────┬──────┘
               │            │             │
               ▼            ▼             ▼
        ┌────────────┐ ┌─────────┐ ┌─────────────┐
        │ Add 50 THB │ │ Add 50  │ │ Add 50 THB  │
        │ Service Fee│ │ THB Fee │ │ Service Fee │
        └──────┬─────┘ └────┬────┘ └──────┬──────┘
               │            │             │
               └────────────┼─────────────┘
                            ▼
                   ┌─────────────────┐
                   │  Output Result  │
                   └─────────────────┘
```

## ⚙️ Process Steps Visualization

### 1. Input Processing Pipeline
```
[Scanner Init] → [Display Prompt] → [User Input] → [Validation] → [Calculator]
```

### 2. Calculation Engine
```
[Receive Units] 
      ↓
[Validate Input] 
      ↓
[Determine Rate Tier] 
      ↓
[Apply Calculation] 
      ↓
[Add Service Fee] 
      ↓
[Return Total]
```

### 3. Output Generation
```
[Bill Amount] 
      ↓
[Format Output] 
      ↓
[Display Details] 
      ↓
[Show Total] 
      ↓
[2 Decimal Places]
```

## 📊 Rate Tier Decision Matrix

```
Electricity Usage (kWh)      Rate Applied              Calculation Formula
═══════════════════════      ══════════════            ═════════════════════

       0 units               Free                      Return 0.0 THB
       ↓
    1-150 units              3.50 THB/unit            units × 3.50
       ↓
   151-400 units             Mixed rates              150×3.50 + (units-150)×4.20
       ↓
   401+ units                Mixed rates              150×3.50 + 250×4.20 + (units-400)×5.00
       ↓
   [All tiers]               + Service Fee            + 50.0 THB (fixed)
       ↓
                         Final Bill Amount
```

## 🎯 Program Execution Sequence

```
USER          MAIN          CALCULATOR        OUTPUT
  │             │               │               │
  ▼             │               │               │
Run Program ────▶               │               │
  │             │               │               │
  ◀──────────── Prompt for Units                │
  │             │               │               │
Enter Value ───▶               │               │
  │             │               │               │
  │             ────▶ Validate Input            │
  │             │               │               │
  │             │     Determine Rate Tier       │
  │             │               │               │
  │             │     Apply Calculation         │
  │             │               │               │
  │             │     Add Service Fee           │
  │             │               │               │
  │             ◀────────────── Return Total    │
  │             │               │               │
  │             ───────────────────────────────▶ Format & Display
  │             │               │               │
  ◀────────────────────────────────────────────── Show Final Bill
```

This visual representation uses boxes, arrows, and clear hierarchical layouts to show the program flow, making it easier to understand the logic and execution sequence of the Electricity Bill Calculator.