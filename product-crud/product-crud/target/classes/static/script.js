const baseUrl = "http://localhost:8090/products";

function fetchProducts() {
    fetch(baseUrl)
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById("productTable");
            table.innerHTML = "";
            data.forEach(p => {
                table.innerHTML += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.name}</td>
                        <td>${p.price}</td>
                    </tr>
                `;
            });
        });
}
fetchProducts();

function addProduct() {
    const product = {
        name: document.getElementById("name").value,
        price: document.getElementById("price").value
    };

    fetch(baseUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(product)
    }).then(() => {
        alert("Product Added!");
        fetchProducts();
    });
}

function updateProduct() {
    const id = document.getElementById("updateId").value;
    const product = {
        name: document.getElementById("name").value,
        price: document.getElementById("price").value
    };

    fetch(`${baseUrl}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(product)
    }).then(() => {
        alert("Product Updated!");
        fetchProducts();
    });
}

function deleteProduct() {
    const id = document.getElementById("updateId").value;

    fetch(`${baseUrl}/${id}`, {
        method: "DELETE"
    }).then(() => {
        alert("Product Deleted!");
        fetchProducts();
    });
}
