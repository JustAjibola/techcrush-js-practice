function gradeScore(score) {
    if (score >= 90 && score <= 100) return "A";
    else if (score >= 80 && score < 90) return "B";
    else if (score >= 70 && score < 80) return "C";
    else if (score >= 60 && score < 70) return "D";
    else return "F";
}

function summarizeStudent(students){
    return students.map(student => {
        return `${student.name} scored ${student.score} - Grade: ${gradeScore(student.score)}`;
    });
}

const students = [
    { name: "Amara", score: 88 },
    { name: "Bayo", score: 90 },
    { name: "Chidi", score: 65 },
    { name: "Dayo", score: 55 },
    { name: "Efe", score: 35 }
];

console.log(summarizeStudent(students));