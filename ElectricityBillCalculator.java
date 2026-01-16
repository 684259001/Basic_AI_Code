import java.util.Scanner;

public class ElectricityBillCalculator {
    
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.print("กรุณากรอกจำนวนหน่วยการใช้งานไฟฟ้า (kWh): ");
        double units = scanner.nextDouble();
        
        double billAmount = calculateElectricityBill(units);
        
        System.out.println("\n--- รายละเอียดค่าไฟฟ้า ---");
        System.out.println("จำนวนหน่วยที่ใช้: " + units + " kWh");
        System.out.printf("ค่าไฟฟ้ารวม: %.2f บาท%n", billAmount);
        
        scanner.close();
    }
    
    /**
     * คำนวณค่าไฟฟ้าตามจำนวนหน่วยที่ใช้งาน
     * @param units จำนวนหน่วยการใช้งานไฟฟ้า (kWh)
     * @return ค่าไฟฟ้ารวม (บาท)
     */
    public static double calculateElectricityBill(double units) {
        double totalCost = 0.0;
        
        if (units <= 0) {
            return 0.0;
        }
        
        // คำนวณค่าไฟฟ้าตามช่วงต่างๆ
        if (units <= 150) {
            // 0-150 หน่วย: 3.50 บาท/หน่วย
            totalCost = units * 3.50;
        } else if (units <= 400) {
            // 0-150 หน่วยแรก: 3.50 บาท/หน่วย
            totalCost = 150 * 3.50;
            // 151-400 หน่วย: 4.20 บาท/หน่วย
            totalCost += (units - 150) * 4.20;
        } else {
            // 0-150 หน่วยแรก: 3.50 บาท/หน่วย
            totalCost = 150 * 3.50;
            // 151-400 หน่วย: 4.20 บาท/หน่วย
            totalCost += (400 - 150) * 4.20;
            // 401 หน่วยขึ้นไป: 5.00 บาท/หน่วย
            totalCost += (units - 400) * 5.00;
        }
        
        // เพิ่มค่าบริการ 50 บาท (คงที่)
        totalCost += 50.0;
        
        return totalCost;
    }
}