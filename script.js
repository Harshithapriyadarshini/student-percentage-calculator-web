function calculateResult() {

    let name = document.getElementById("name").value;
    let totalMarks = document.getElementById("totalMarks").value;
    let obtainedMarks = document.getElementById("obtainedMarks").value;

    let percentage = (obtainedMarks / totalMarks) * 100;

    let grade = "";

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 75) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
        `<h3>${name}</h3>
         <p>Percentage: ${percentage.toFixed(2)}%</p>
         <p>Grade: ${grade}</p>`;
}