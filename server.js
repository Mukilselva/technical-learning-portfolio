const express = require("express");

const app = express();
app.use(express.json());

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
app.post("/employees", (req, res) => {

    const newEmployee = req.body;

    if (!newEmployee.emp_id || !newEmployee.empname) {
        return res.status(400).json({
            message: "Employee ID and name are required"
        });
    }

    const existingEmployee = employees.find(
        (emp) => emp.emp_id === Number(newEmployee.emp_id)
    );

    if (existingEmployee) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    employees.push({
        emp_id: Number(newEmployee.emp_id),
        empname: newEmployee.empname,
        empaddress: newEmployee.empaddress,
        salary: newEmployee.salary
    });

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });

});
app.put("/employees/:id", (req, res) => {

    const employeeId = Number(req.params.id);

    const employee = employees.find(
        (emp) => emp.emp_id === employeeId
    );

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employee.empname = req.body.empname;
    employee.empaddress = req.body.empaddress;
    employee.salary = req.body.salary;

    res.status(200).json({
        message: "Employee updated successfully",
        employee: employee
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});