function student (name, subject, score) {


let grade = '';
let status = '';

if (score >= 90) {
    grade = 'A';
    status = 'Excelent 🔥';
} 
else if (score < 90 && score >= 75) {
    grade = 'B';
    status = 'Very Good';
}
else if (score < 75 && score >= 60) {
    grade = 'C';
    status = 'Good 🙂';
}
else {
    grade = 'F';
    status = 'Needs Improvement 😞';
}

return `
Student Report 📘:
Name: ${name}
Subject: ${subject}
Score: ${score}
Grade: ${grade}
Status: ${status}



`
;


}


console.log(student('Khaled', 'Mathematics', 92));