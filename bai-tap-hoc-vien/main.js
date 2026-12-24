const Max_Student = 8;
class Student {
    #scores = []

    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    addScore(score) {
        if (!Number.isFinite(score) || score > 10 || score < 0)
            return false;

        this.#scores.push(score);
        return true;
    }

    getScores() {
        return this.#scores.slice();
    }

    getAverage() {
        let sum = 0;

        if (this.#scores.length === 0)
            return 0;

        for (let i = 0; i < this.#scores.length; i++) {
            sum += this.#scores[i]
        }
        return sum / this.#scores.length;
    }

    getRank() {
        if (this.#scores.length === 0)
            return "Chưa có điểm";

        let average = this.getAverage();

        if (average >= 8)
            return "Giỏi";
        else if (average < 8 && average >= 6.5)
            return "Khá";
        else if (average < 6.5 && average >= 5)
            return "Trung bình";
        else
            return "Yếu";
    }

    draw(ctx, index) {
        const average = this.getAverage();
        const height = average * 18;
        const x = 20 + index * 60;
        const y = 220 - height;

        if (average >= 5) {
            ctx.fillStyle = "#2B2A84";
        } else {
            ctx.fillStyle = "#F26B2A";
        }

        ctx.fillRect(x, y, 40, height);
        ctx.fillStyle = "#000000";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText(average.toFixed(2), x + 20, y - 5);
        ctx.fillText(this.name, x + 20, 240);
    }
}

const students = [];

function findStudent(id) {
    const studentId = id.trim().toUpperCase();
    const student = students.find(s => s.id === studentId);
    return student ?? null;
}

function addStudent(id, name) {
    id = id.trim().toUpperCase();
    name = name.trim();

    if (id === "" || name === "") {
        return "Vui lòng nhập đầy đủ thông tin";
    }

    if (findStudent(id) !== null) {
        return "Mã học viên đã tồn tại";
    }

    if (students.length >= Max_Student) {
        return "Đã đủ 8 học viên";
    }
    const student = new Student(id, name);
    students.push(student);
    return "Thêm học viên thành công";
}

function addStudentScore(id, score) {
    const student = findStudent(id);

    if (student === null) {
        return "Không tìm thấy học viên";
    }
    if (score === null || score === undefined || String(score).trim() === "") {
        return "Vui lòng nhập điểm";
    }
    const numberScore = Number(score);
    if (!student.addScore(numberScore)) {
        return "Điểm phải là số từ 0 đến 10";
    }
    return "Thêm điểm thành công";
}

const btnAddStudent = document.getElementById("btnAddStudent");
const studentIdInput = document.getElementById("studentId");
const nameInput = document.getElementById("studentName");
const scoreStudentIdInput = document.getElementById("scoreStudentId");
const scoreInput = document.getElementById("studentScore");
const btnAddScore = document.getElementById("btnAddScore");
const result = document.getElementById("message");
const studentList = document.getElementById("studentList");
const canvas = document.getElementById("scoreChart");
const ctx = canvas.getContext("2d");

btnAddStudent.addEventListener("click", function () {
    const studentId = studentIdInput.value;
    const studentName = nameInput.value;

    const message = addStudent(studentId, studentName);
    result.textContent = message;

    renderStudents();
    renderChart();
});

btnAddScore.addEventListener("click", function () {
    const scoreStudentId = scoreStudentIdInput.value;
    const score = scoreInput.value;

    const message = addStudentScore(scoreStudentId, score);
    result.textContent = message;

    renderStudents();
    renderChart();
});

function renderStudents() {
    let output = "";

    for (const student of students) {
        const scores = student.getScores();
        const average = student.getAverage().toFixed(2);
        const rank = student.getRank();

        const scoreText = scores.length === 0
            ? "Chưa có điểm"
            : scores.join(", ");

        output += `${student.id} | ${student.name} | Điểm: ${scoreText} | TB: ${average} | ${rank}\n`;
    }

    studentList.textContent = output;
}

function renderChart() {
    ctx.clearRect(0, 0, 500, 260);
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 220);
    ctx.lineTo(500, 220);
    ctx.stroke();
    students.forEach((student, index) => {
        student.draw(ctx, index);
    });
}