function orderplace(callback) {
    console.log("Order placed successfully.");
    setTimeout(() => {
        callback();
    }, 2000);
}

function payment(callback) {
    console.log("Payment done successfully.");
    setTimeout(() => {
        callback();
    }, 2000);
}



function orderpacked(callback) {
    console.log("Order packed successfully.");
    setTimeout(() => {
        callback();
    }, 2000);
}



function ordershipped(callback) {
    console.log("Order shipped successfully.");
    setTimeout(() => {
        callback();
    }, 2000);
}



function orderprocesscomplete(callback) {
    console.log("Order completed successfully.");
    setTimeout(() => {
        callback();
    }, 2000);
}

orderplace(() =>payment(() => orderpacked(() => ordershipped(() => orderprocesscomplete(() => {
    console.log("All order processes completed successfully.");
})))));