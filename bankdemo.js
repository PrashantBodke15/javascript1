let accountBalance = 1000;

function withdraw(amount, callback) {
    console.log(`Attempting to withdraw ₹${amount}...`);

    setTimeout(() => {
        if (amount <= accountBalance) {
            accountBalance -= amount;

            callback(
                null,
                `Withdrawal of ₹${amount} successful! Remaining balance: ₹${accountBalance}`
            );
        } else {
            callback(
                `Insufficient funds! Current balance: ₹${accountBalance}`,
                null
            );
        }
    }, 2000);
}


withdraw(500, (error, message) => {
    if (error) {
        console.log("Transaction Failed:", error);
    } else {
        console.log("Transaction Successful:", message);
    }
});

