

function makePayment(amount) {
    return new Promise((resolve, reject) => {

        console.log(`Processing payment of ₹${amount}...`);

        setTimeout(() => {

          
            const paymentSuccessful = Math.random() > 0.2;

            if (paymentSuccessful) {
                resolve(`Payment of ₹${amount} successful!`);
            } else {
                reject(`Payment of ₹${amount} failed!`);
            }

        }, 2000);
    });
}


makePayment(500)
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("Waiting for payment confirmation...");