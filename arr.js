const smsRecords = [
    "Delivered",
    "Failed",
    "Delivered",
    "Pending",
    "Failed",
    "Delivered",
    "Failed",
    "Delivered"
];
let deliveredCount = 0;
let failedCount = 0;
for( let i = 0; i < smsRecords.length; i++) {
if(smsRecords[i]==="Delivered") {deliveredCount++;}
else if(smsRecords[i]==="Failed") {failedCount++;}
}
 const successRate = (deliveredCount/smsRecords.length) * 100;
 console.log(smsRecords.length);
 console.log(deliveredCount);
 console.log(failedCount);
 console.log(successRate);