let employees = [];

function addEmployee() {
    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let basic = parseFloat(document.getElementById("basic").value);
    let allowance = parseFloat(document.getElementById("allowance").value);
    let deduction = parseFloat(document.getElementById("deduction").value);

    if (!name || !id || !basic || allowance < 0 || deduction < 0) {
        alert("Please enter all fields correctly!");
        return;
    }

    let net = basic + allowance - deduction;

    employees.push({
        name,
        id,
        basic,
        allowance,
        deduction,
        net
    });

    display();
    clearFields();
}

function display() {
    let table = document.getElementById("employeeTable");
    table.innerHTML = "";

    employees.forEach((e, index) => {
        table.innerHTML += `
        <tr>
            <td>${e.name}</td>
            <td>${e.id}</td>
            <td>${e.basic}</td>
            <td>${e.allowance}</td>
            <td>${e.deduction}</td>
            <td>${e.net}</td>
            <td><button onclick="removeEmployee(${index})">Delete</button></td>
        </tr>`;
    });
}

function removeEmployee(index) {
    employees.splice(index, 1);
    display();
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("id").value = "";
    document.getElementById("basic").value = "";
    document.getElementById("allowance").value = "";
    document.getElementById("deduction").value = "";
}
