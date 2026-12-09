const serviceData = {
    customer: "Sainsbury's",
    service: "CPaaS SMS",
    totalMessages: 1000,
    deliveredMessages: 940,
    failedMessages: 60
};
function monitorService(deliveredMessages , totalMessages) {
return(deliveredMessages/totalMessages) * 100;
}
const successRate = monitorService(859,1000);
console.log(successRate);

    if(successRate >= 98) {
        console.log(`${successRate}% Healthy- Continue monitoring`);
    }
    else if(successRate < 95) {
        console.log(`${successRate}% critical - Escalate to service support`);
    }
    else {
        console.log(`${successRate}% Warning - Notify technical team`);
    }