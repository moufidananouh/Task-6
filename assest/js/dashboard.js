document.addEventListener("DOMContentLoaded", displayProducts);

const addForm = document.getElementById("addForm");
const name_Input = document.getElementById("Product_Name");
const price_Input = document.getElementById("Price");
const category_Input = document.getElementById("PCategory");
const image_Input = document.getElementById("Product_Img"); 
const tb_body = document.getElementById("productsTableBody");

if (!addForm || !tb_body) {
    console.error("Form or table body not found.");
}

// إضافة منتج جديد
    addForm.addEventListener("submit", function (e) {
        e.preventDefault();
    const products = JSON.parse(localStorage.getItem("products")) || []; 
    const newProduct = {
        name: name_Input.value.trim(),
        price: price_Input.value.trim(),
        category: category_Input.value,
        image: image_Input.value.trim()
    };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    addForm.reset();
});

// عرض المنتجات في الجدول
function displayProducts() {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    tb_body.innerHTML = "";

    products.forEach((p, index) => {
    const row = document.createElement("tr");
    row.innerHTML = ` <td>${p.name || "-"}</td>
        <td>${p.price || "-"}</td>
        <td>${p.category || "-"}</td>
        <td><img src="${p.image}" alt="${p.name}" style= "width:100px">
        </td>
        <td>
            <button type="button" onclick="editProduct(${index})">Edit</button>
            <button type="button" onclick="deleteProduct(${index})">Delete</button>
        </td>
        `;
    tb_body.appendChild(row);
});
}

// حذف منتج
function deleteProduct(index) {
    const products = JSON.parse(localStorage.getItem("products")) || []; 
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}

// تعديل منتج 
function editProduct(index) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products[index];

  // تعبئة النموذج
    name_Input.value = product.name || "";
    price_Input.value = product.price || "";
    category_Input.value = product.category || "";
    image_Input.value = product.image || "";

    const submitBtn = addForm.querySelector('button[type="submit"]') || addForm.querySelector('button.add-product');
    if (submitBtn) submitBtn.textContent = "Update Product";

    addForm.dataset.mode = "edit";
    addForm.dataset.index = String(index);

    addForm.addEventListener("submit", handleSubmitOnce, { once: true });
}

function handleSubmitOnce(e) {
    e.preventDefault();
    const mode = addForm.dataset.mode;
    const idx = Number(addForm.dataset.index);
    const products = JSON.parse(localStorage.getItem("products")) || [];

    if (mode === "edit" && !Number.isNaN(idx)) {
        products[idx] = {
        name: name_Input.value.trim(),
        price: price_Input.value.trim(),
        category: category_Input.value,
        image: image_Input.value.trim()
        };
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts();
        addForm.reset();
        addForm.dataset.mode = "add";
        addForm.dataset.index = "";
        const submitBtn = addForm.querySelector('button[type="submit"]') || addForm.querySelector('button.add-product');
        if (submitBtn) submitBtn.textContent = "Add Product";
    }
}