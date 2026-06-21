// 1. LOAD DATA: Gets saved data from browser memory or sets to empty list
let inventory = JSON.parse(localStorage.getItem("personalWarehouseStock")) || [];

// 2. DISPLAY DATA: Refreshes the web table
function displayInventory() {
    const tableBody = document.getElementById("stockTableBody");
    tableBody.innerHTML = ""; 

    if (inventory.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" class="no-stock">Your warehouse is currently empty.</td></tr>`;
        return;
    }

    inventory.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.qty} pcs</td>
            <td>${item.location ? item.location : '<em>Not Assigned</em>'}</td>
            <td>
                <button class="btn-delete" onclick="deleteItem(${item.id})">Remove</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// 3. ADD ITEM: Grabs selection dropdown, quantity, and location
function addItem() {
    const nameSelect = document.getElementById("itemName");
    const qtyInput = document.getElementById("itemQty");
    const locationInput = document.getElementById("itemLocation");

    // Don't add if quantity box is blank
    if (qtyInput.value === "") {
        alert("Please enter a quantity count.");
        return;
    }

    const newItem = {
        id: Date.now(), 
        name: nameSelect.value, // Grabs chosen value from dropdown menu
        qty: parseInt(qtyInput.value),
        location: locationInput.value.trim()
    };

    inventory.push(newItem);
    saveToStorage();
    displayInventory();

    // Reset input fields (keep drop-down on first choice)
    qtyInput.value = "";
    locationInput.value = "";
}

// 4. DELETE ITEM: Drops item from memory list using its unique ID
function deleteItem(id) {
    if (confirm("Are you sure you want to remove this item?")) {
        inventory = inventory.filter(item => item.id !== id);
        saveToStorage();
        displayInventory();
    }
}

// 5. HELPER FUNCTION: Saves data into browser's local storage
function saveToStorage() {
    localStorage.setItem("personalWarehouseStock", JSON.stringify(inventory));
}

// Run automatically on page startup
displayInventory();
