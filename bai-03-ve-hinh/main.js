// Bài 3 – Vẽ hình bằng đối tượng: kế thừa, đa hình và Canvas
const MIN_SIZE = 5;
const MAX_SIZE = 150;
// Lớp cha: những gì mọi hình đều có
class Shape {
    constructor(x, y, size, color) {
        this.x = x;          // toạ độ tâm
        this.y = y;
        this.size = size;    // hình tròn: bán kính; hình vuông: cạnh
        this.color = color;
    }
    getName() {
        return "Hình";
    }
    getArea() {
        return 0;
    }
    draw(ctx) {
        // lớp con sẽ tự vẽ
    }
    describe() {
        return this.getName() + " tại (" + this.x + ", " + this.y + "), kích thước " +
            this.size + ", diện tích " + this.getArea().toFixed(2);
    }
}
// Lớp con: kế thừa constructor và describe() từ Shape
class Circle extends Shape {
    getName() {
        return "Hình tròn";
    }
    getArea() {
        return Math.PI * this.size * this.size;
    }
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}
class Square extends Shape {
    getName() {
        return "Hình vuông";
    }
    getArea() {
        return this.size * this.size;
    }
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    }
}
const shapeSelect = document.getElementById("shape");
const xInput = document.getElementById("x");
const yInput = document.getElementById("y");
const sizeInput = document.getElementById("size");
const colorInput = document.getElementById("color");
const addButton = document.getElementById("btn-add");
const undoButton = document.getElementById("btn-undo");
const clearButton = document.getElementById("btn-clear");
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const resultElement = document.getElementById("result");
const shapes = [];   // mảng các đối tượng hình
function drawAll() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);   // xoá trắng canvas
    for (let i = 0; i < shapes.length; i++) {
        shapes[i].draw(ctx);                               // đa hình: mỗi hình tự vẽ
        ctx.fillStyle = "#FFFFFF";                         // số thứ tự màu trắng
        ctx.font = "14px Arial";
        ctx.fillText(String(i + 1), shapes[i].x - 4, shapes[i].y + 5);
    }
}
function showReport(message) {
    let text = message + "\nSố hình: " + shapes.length;
    let totalArea = 0;
    let circleCount = 0;
    for (let i = 0; i < shapes.length; i++) {
        text += "\n  " + (i + 1) + ". " + shapes[i].describe();
        totalArea += shapes[i].getArea();
        if (shapes[i].getName() === "Hình tròn") {
            circleCount++;
        }
    }
    text += "\nHình tròn: " + circleCount + " – Hình vuông: " + (shapes.length - circleCount);
    text += "\nTổng diện tích: " + totalArea.toFixed(2);
    resultElement.textContent = text;
}
addButton.addEventListener("click", function () {
    const x = Number(xInput.value);
    const y = Number(yInput.value);
    const size = Number(sizeInput.value);
    const isInside = x >= 0 && x <= canvas.width && y >= 0 && y <= canvas.height;
    if (xInput.value === "" || yInput.value === "" || !isInside) {
        showReport("Toạ độ phải nằm trong canvas: x từ 0 đến " + canvas.width + ", y từ 0 đến " + canvas.height + ".");
    } else if (sizeInput.value === "" || size < MIN_SIZE || size > MAX_SIZE) {
        showReport("Kích thước phải từ " + MIN_SIZE + " đến " + MAX_SIZE + ".");
    } else {
        let shape;
        if (shapeSelect.value === "circle") {
            shape = new Circle(x, y, size, colorInput.value);
        } else {
            shape = new Square(x, y, size, colorInput.value);
        }
        shapes.push(shape);
        drawAll();
        showReport("Đã thêm " + shape.getName().toLowerCase() + ".");
    }
});
undoButton.addEventListener("click", function () {
    if (shapes.length === 0) {
        showReport("Chưa có hình nào để xoá.");
    } else {
        const removed = shapes.pop();
        drawAll();
        showReport("Đã xoá " + removed.getName().toLowerCase() + " cuối cùng.");
    }
});
clearButton.addEventListener("click", function () {
    while (shapes.length > 0) {
        shapes.pop();
    }
    drawAll();
    showReport("Đã xoá tất cả.");
});
showReport("Chọn loại hình, nhập toạ độ tâm, kích thước, màu rồi bấm Thêm hình.");