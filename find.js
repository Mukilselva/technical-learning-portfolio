const customers = [
    { id: 101, name: "Vodafone", service: "Voice AI" },
    { id: 102, name: "Sainsbury's", service: "CPaaS" },
    { id: 103, name: "Tesco", service: "CCaaS" }
];
const selectedCustomer = customers.find(customer => customer.id === 99);
if ( customer) {
    console.log("customer.name");
}
else {
    console.log("customer not found");
}
