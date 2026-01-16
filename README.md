# Electricity Bill Calculator

## Overview
A Java program that calculates electricity bills based on usage units (kWh) with tiered pricing structure.

## Pricing Structure
- **0-150 units**: 3.50 THB/unit
- **151-400 units**: 4.20 THB/unit  
- **401+ units**: 5.00 THB/unit
- **Service fee**: 50 THB (fixed)

## Pseudocode

### English Version

```
START PROGRAM ElectricityBillCalculator

FUNCTION main()
    CREATE Scanner object for input
    DISPLAY "Enter electricity usage in kWh: "
    READ units from user input
    
    SET billAmount = calculateElectricityBill(units)
    
    DISPLAY "--- Electricity Bill Details ---"
    DISPLAY "Usage: " + units + " kWh"
    DISPLAY "Total Bill: " + FORMAT(billAmount, 2 decimal places) + " THB"
    
    CLOSE Scanner
END FUNCTION

FUNCTION calculateElectricityBill(units)
    INITIALIZE totalCost = 0.0
    
    IF units <= 0 THEN
        RETURN 0.0
    END IF
    
    IF units <= 150 THEN
        // First tier: 0-150 units at 3.50 THB/unit
        totalCost = units × 3.50
        
    ELSE IF units <= 400 THEN
        // First 150 units at 3.50 THB/unit
        totalCost = 150 × 3.50
        // Remaining units at 4.20 THB/unit
        totalCost = totalCost + (units - 150) × 4.20
        
    ELSE
        // First 150 units at 3.50 THB/unit
        totalCost = 150 × 3.50
        // Next 250 units (151-400) at 4.20 THB/unit
        totalCost = totalCost + 250 × 4.20
        // Remaining units at 5.00 THB/unit
        totalCost = totalCost + (units - 400) × 5.00
    END IF
    
    // Add fixed service fee
    totalCost = totalCost + 50.0
    
    RETURN totalCost
END FUNCTION

END PROGRAM
```

### Thai Version

```
เริ่มโปรแกรม ElectricityBillCalculator

ฟังก์ชัน main()
    สร้าง Scanner object สำหรับรับค่า input
    แสดงผล "กรุณากรอกจำนวนหน่วยการใช้งานไฟฟ้า (kWh): "
    อ่านค่า units จาก input ของผู้ใช้
    
    กำหนด billAmount = calculateElectricityBill(units)
    
    แสดงผล "--- รายละเอียดค่าไฟฟ้า ---"
    แสดงผล "จำนวนหน่วยที่ใช้: " + units + " kWh"
    แสดงผล "ค่าไฟฟ้ารวม: " + จัดรูปแบบ(billAmount, 2 ตำแหน่งทศนิยม) + " บาท"
    
    ปิด Scanner
จบฟังก์ชัน

ฟังก์ชัน calculateElectricityBill(units)
    เริ่มต้น totalCost = 0.0
    
    ถ้า units <= 0 แล้ว
        คืนค่า 0.0
    จบถ้า
    
    ถ้า units <= 150 แล้ว
        // ช่วงแรก: 0-150 หน่วย ราคา 3.50 บาท/หน่วย
        totalCost = units × 3.50
        
    แต่ถ้า units <= 400 แล้ว
        // 150 หน่วยแรก ราคา 3.50 บาท/หน่วย
        totalCost = 150 × 3.50
        // หน่วยที่เหลือ ราคา 4.20 บาท/หน่วย
        totalCost = totalCost + (units - 150) × 4.20
        
    ไม่งั้น
        // 150 หน่วยแรก ราคา 3.50 บาท/หน่วย
        totalCost = 150 × 3.50
        // 250 หน่วยถัดไป (151-400) ราคา 4.20 บาท/หน่วย
        totalCost = totalCost + 250 × 4.20
        // หน่วยที่เหลือ ราคา 5.00 บาท/หน่วย
        totalCost = totalCost + (units - 400) × 5.00
    จบถ้า
    
    // เพิ่มค่าบริการคงที่
    totalCost = totalCost + 50.0
    
    คืนค่า totalCost
จบฟังก์ชัน

จบโปรแกรม
```

## Example Calculations

### Case 1: 100 units
- Units: 100 kWh
- Calculation: 100 × 3.50 = 350 THB
- Total: 350 + 50 = 350 THB

### Case 2: 250 units
- Units: 250 kWh
- Calculation: (150 × 3.50) + (100 × 4.20) = 525 + 420 = 945 THB
- Total: 945 + 50 = 995 THB

### Case 3: 500 units
- Units: 500 kWh
- Calculation: (150 × 3.50) + (250 × 4.20) + (100 × 5.00) = 525 + 1050 + 500 = 2075 THB
- Total: 2075 + 50 = 2125 THB

## Features
- ✅ Tiered pricing calculation
- ✅ Input validation (negative/zero values)
- ✅ Fixed service fee addition
- ✅ Formatted output with 2 decimal places
- ✅ Clear user interface

## Usage
1. Compile: `javac ElectricityBillCalculator.java`
2. Run: `java ElectricityBillCalculator`
3. Enter electricity usage when prompted
4. View calculated bill amount