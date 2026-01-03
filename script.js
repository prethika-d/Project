let currentSemesterGPA = 0;

function calculateSemesterGPA() {
    let credits = document.getElementsByClassName("credits");
    let grades = document.getElementsByClassName("grade");

    let totalCredits = 0;
    let totalPoints = 0;

    for (let i = 0; i < credits.length; i++) {
        let c = parseFloat(credits[i].value);
        let g = parseFloat(grades[i].value);

        if (!isNaN(c) && !isNaN(g)) {
            totalCredits += c;
            totalPoints += c * g;
        }
    }

    if (totalCredits === 0) {
        document.getElementById("gpaResult").innerText =
            "Please select credits and grades";
        return;
    }

    currentSemesterGPA = totalPoints / totalCredits;

    document.getElementById("gpaResult").innerText =
        "Current Semester GPA: " + currentSemesterGPA.toFixed(2);
}

function calculateFinalCGPA() {
    let prevCGPA = parseFloat(document.getElementById("prevCGPA").value);
    let prevCredits = parseFloat(document.getElementById("prevCredits").value);
    let currentCredits = parseFloat(document.getElementById("currentCredits").value);

    if (
        isNaN(prevCGPA) ||
        isNaN(prevCredits) ||
        isNaN(currentCredits)
    ) {
        document.getElementById("finalResult").innerText =
            "Please enter all previous details";
        return;
    }

    let finalCGPA =
        (prevCGPA * prevCredits + currentSemesterGPA * currentCredits) /
        (prevCredits + currentCredits);

    document.getElementById("finalResult").innerText =
        "Final CGPA after this semester: " + finalCGPA.toFixed(2);
}

