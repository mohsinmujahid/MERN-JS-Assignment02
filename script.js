// SHOPPING CART SYSTEM

function shoppingCart() {

    var productName = prompt("Enter product name");

    var productPrice = Number(prompt("Enter product price"));

    var quantity = Number(prompt("Enter quantity"));

    var totalBill = productPrice * quantity;

    alert(
        "Product: " + productName +
        "\nPrice: " + productPrice +
        "\nQuantity: " + quantity +
        "\nTotal Bill: " + totalBill
    );
}

// STUDENT RESULT SYSTEM

function studentResult() {

    var studentName = prompt("Enter student name");

    var englishMarks = Number(prompt("Enter English marks"));

    var mathMarks = Number(prompt("Enter Math marks"));

    var scienceMarks = Number(prompt("Enter Science marks"));

    var totalMarks = englishMarks + mathMarks + scienceMarks;

    var percentage = (totalMarks / 300) * 100;

    var grade;

    if (percentage >= 80) {
        grade = "A+";
    }
    else if (percentage >= 70) {
        grade = "A";
    }
    else if (percentage >= 60) {
        grade = "B";
    }
    else if (percentage >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    alert(
        "Student Name: " + studentName +
        "\nTotal Marks: " + totalMarks +
        "\nPercentage: " + percentage + "%" +
        "\nGrade: " + grade
    );
}

// CITY SEARCH SYSTEM

function citySearch() {

    var cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];

    var userCity = prompt("Enter city name");

    var cityFound = false;

    for (var i = 0; i < cities.length; i++) {

        if (userCity.toLowerCase() === cities[i].toLowerCase()) {

            cityFound = true;
        }
    }

    if (cityFound === true) {
        alert("City Found");
    }
    else {
        alert("City Not Found");
    }
}

// ARRAY OPERATION SYSTEM

function arrayOperations() {

    var fruits = ["Apple", "Banana", "Orange"];

    alert("Current Array: " + fruits);

    var newFruit = prompt("Enter a fruit to add");

    fruits.push(newFruit);

    alert("Updated Array: " + fruits);

    fruits.pop();

    alert("After Pop Operation: " + fruits);
}

// PRODUCT SEARCH SYSTEM

function productSearch() {

    var products = ["Mobile", "Laptop", "Keyboard", "Mouse", "Charger"];

    var userProduct = prompt("Enter product name");

    var productIndex = products.indexOf(userProduct);

    if (productIndex !== -1) {

        alert(
            "Product Found" +
            "\nIndex Number: " + productIndex
        );
    }
    else {
        alert("Product Not Found");
    }
}