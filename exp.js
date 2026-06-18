document.getElementById('calc-btn').addEventListener('click', function() {
    const dobInput = document.getElementById('dob').value;
    const resultDisplay = document.getElementById('result');

    if (!dobInput) {
        resultDisplay.innerText = "Please enter your date of birth.";
        return;
    }

    const birthDate = new Date(dobInput);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust if days are negative
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // Adjust if months are negative
    if (months < 0) {
        years--;
        months += 12;
    }

    resultDisplay.innerText = `You are ${years} years, ${months} months, and ${days} days old.`;
});