console.log("JavaScript is running");
const services = [
    { name: "Voice AI", status: "Active" },
    { name: "CPaaS", status: "Failed" },
    { name: "CCaaS", status: "Active" },
    { name: "Chatbot", status: "Failed" },
    { name: "SMS API", status: "Pending" }
];

const failedServices = services.filter(service => service.status === "Pending");
console.log(failedServices);