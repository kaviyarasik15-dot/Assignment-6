//Five subject inputs//
const Tamil = Number(prompt("Enter Tamil Marks",));
const English = Number(prompt("Enter English Marks"));
const Maths = Number(prompt("Enter Maths Marks"));
const Science = Number(prompt("Enter Science Marks"));
const Social = Number(prompt("Enter Social  Marks"));
//Total calculation//
const TotalMarks= Tamil+English+Maths+Science+Social;
console.log("Total Marks:" + TotalMarks);
//Average calculation//
const avgScore = TotalMarks/5;
console.log("Average:" + avgScore);
//grade calucator//
if(avgScore >=90){
    grade = "A+";
} else if(avgScore >=80 && avgScore <=89){
    grade = "A";
}else if(avgScore>=70 && avgScore <=79){
    grade = "B";
}else if(avgScore>= 60 && avgScore <=69){
    grade = "C";
}else if(avgScore >=50 && avgScore <=59){
    grade = "D";
}else {
    grade = "F";
}
console.log("Grade:" + grade);
//displaying results using alert()//
alert("Total Marks = " + TotalMarks);
alert("Average = " + avgScore);
alert("Grade = " + grade);








