console.log("Start");
setTimeout(() => {
    console.log('Printed after 3 seconds');
}, 3000);

let count=0;
const timeIntervalId = setInterval(() => {
    count++;
    console.log(`Count: ${count}`);
    if(count>=5)
        clearInterval(timeIntervalId);
}, 1000);

console.log('End');