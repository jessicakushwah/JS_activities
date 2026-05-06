document.getElementById("salaryForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let basicSalary = Number(document.getElementById("salary").value);
    let workingDays = Number(document.getElementById("days").value);
    let bonus = Number(document.getElementById("bonus").value);

    let totalDays = 30;

    let grossSalary = (basicSalary / totalDays) * workingDays + bonus;

    let tax;
    if (grossSalary <= 25000) {
        tax = grossSalary * 0.05;
    } else {
        tax = grossSalary * 0.10;
    }

    let netSalary = grossSalary - tax;

    // ✅ format to 2 decimal places
    grossSalary = grossSalary.toFixed(2);
    tax = tax.toFixed(2);
    netSalary = netSalary.toFixed(2);

    document.getElementById("output").innerHTML =
        "Employee Name: " + name + "<br>" +
        "Gross Salary: ₹" + grossSalary + "<br>" +
        "Tax: ₹" + tax + "<br>" +
        "Net Salary: ₹" + netSalary;

});