const express = require("express");

const app = express();

const PORT = 3001;
const employees = [
    {
        emp_id: 101,
        empname: "Mukil",
        empaddress: "London",
        salary: 35000
    },
    {
        emp_id: 102,
        empname: "John",
        empaddress: "Manchester",
        salary: 40000
    },
    {
        emp_id: 103,
        empname: "Sarah",
        empaddress: "Birmingham",
        salary: 45000
    }
];

app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});
app.get("/employees/:id", (req, res) => {

    const employeeId = Number(req.params.id);

    const employee = employees.find(
        (emp) => emp.emp_id === employeeId
    );

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);

});
app.get("/", (req, res) => {
    res.send("Employee Management API is running!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});