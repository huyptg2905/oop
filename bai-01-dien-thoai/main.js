// Bài 1 – Lớp Phone: lớp, đối tượng, thuộc tính, phương thức
const CALL_COST = 5;   // mỗi cuộc gọi tốn 5% pin
class Phone {
    constructor(brand, model, battery) {
        this.brand = brand;
        this.model = model;
        this.battery = battery;   // phần trăm pin
    }
    call(number) {
        if (this.battery < CALL_COST) {
            return "Pin yếu (" + this.battery + "%), không thể gọi!";
        }
        this.battery -= CALL_COST;
        return this.model + " đang gọi " + number;
    }
    charge() {
        this.battery = 100;
        return this.model + " đã sạc đầy";
    }
    getInfo() {
        return this.brand + " " + this.model + " – pin " + this.battery + "%";
    }
}
const brandInput = document.getElementById("brand");
const modelInput = document.getElementById("model");
const batteryInput = document.getElementById("battery");
const numberInput = document.getElementById("number");
const createButton = document.getElementById("btn-create");
const callButton = document.getElementById("btn-call");
const chargeButton = document.getElementById("btn-charge");
const detailButton = document.getElementById("btn-detail");
const resultElement = document.getElementById("result");
let phone = null;   // đối tượng Phone đang dùng (chưa có)
function showMessage(message) {
    resultElement.textContent = message + "\n" + phone.getInfo();
}
createButton.addEventListener("click", function () {
    const brand = brandInput.value.trim();
    const model = modelInput.value.trim();
    const battery = Number(batteryInput.value);
    if (brand === "" || model === "") {
        resultElement.textContent = "Vui lòng nhập hãng và mẫu máy.";
    } else if (batteryInput.value === "" || !Number.isInteger(battery) || battery < 0 || battery > 100) {
        resultElement.textContent = "Pin phải là số nguyên từ 0 đến 100.";
    } else {
        phone = new Phone(brand, model, battery);
        showMessage("Đã tạo điện thoại mới.");
    }
});
callButton.addEventListener("click", function () {
    const number = numberInput.value.trim();
    if (phone === null) {
        resultElement.textContent = "Hãy tạo điện thoại trước.";
    } else if (number === "") {
        showMessage("Vui lòng nhập số cần gọi.");
    } else {
        showMessage(phone.call(number));
    }
});
chargeButton.addEventListener("click", function () {
    if (phone === null) {
        resultElement.textContent = "Hãy tạo điện thoại trước.";
    } else {
        showMessage(phone.charge());
    }
});
detailButton.addEventListener("click", function () {
    if (phone === null) {
        resultElement.textContent = "Hãy tạo điện thoại trước.";
    } else {
        let text = "Các thuộc tính của đối tượng phone:";
        for (const key in phone) {
            text += "\n  " + key + " = " + phone[key];
        }
        text += "\nĐọc bằng dấu chấm: phone.model = " + phone.model;
        text += "\nĐọc bằng ngoặc vuông: phone[\"battery\"] = " + phone["battery"];
        resultElement.textContent = text;
    }
});     