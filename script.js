function guessAge() {
    let dob = document.getElementById("dob").value;
    let result = document.getElementById("result");

    if (!dob) {
        result.style.color = "red";
        result.innerHTML = "⚠️ Please select your date of birth!";
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += 30;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    let type = "";
    let emoji = "";

    if (years < 13) {
        type = "Child";
        emoji = "🧒";
    } else if (years < 20) {
        type = "Teenager";
        emoji = "😎";
    } else if (years < 50) {
        type = "Adult";
        emoji = "💼";
    } else {
        type = "Senior";
        emoji = "👑";
    }

    result.style.color = "#333";
    result.innerHTML = `
        <strong>${emoji} Age Calculated!</strong><br><br>
        🎉 <b>${years}</b> Years, <b>${months}</b> Months, <b>${days}</b> Days<br>
        📌 Category: <b>${type}</b>
    `;
}