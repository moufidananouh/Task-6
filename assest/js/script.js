// عناصر الفورم
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-bar");
const categorySelect = document.getElementById("category_filter");
const priceSortSelect = document.getElementById("Price_sort");

// السلايدرات
const sliders = [
    document.getElementById("Shirt-Slider"),
    document.getElementById("Dresses-Slider")
].filter(Boolean); // تجاهل أي سلايدر غير موجود

function filterAndSort() {
    const searchValue = (searchInput?.value || "").toLowerCase();
    const categoryValue = (categorySelect?.value || "").toLowerCase();
    const sortValue = (priceSortSelect?.value || "");

  // إظهار/إخفاء السلايدرات حسب الفئة
    sliders.forEach(slider => {
        const id = slider.id.toLowerCase(); // "shirt-slider" أو "dresses-slider"
        if (categoryValue === "shirts") {
        slider.style.display = id.includes("shirt") ? "block" : "none";
        } else if (categoryValue === "dresses") {
        slider.style.display = id.includes("dress") ? "block" : "none";
        } else {
        slider.style.display = "block";
        }
    });

  // فلترة حسب البحث على كل البطاقات
    document.querySelectorAll(".col-4").forEach(card => {
        const nameEl = card.querySelector("h5");
        const productName = nameEl ? nameEl.textContent.toLowerCase() : "";
        // نعرض/نخفي البطاقة حسب البحث
        card.style.display = productName.includes(searchValue) ? "" : "none";
    });

    // ترتيب حسب السعر داخل كل سلايدر وكل سلايد
    if (sortValue === "asc" || sortValue === "desc") {
        sliders.forEach(slider => {
        const inner = slider.querySelector(".carousel-inner");
        if (!inner) return; // حماية

        const items = inner.querySelectorAll(".carousel-item");
        if (!items || items.length === 0) return; // حماية

        items.forEach(item => {
            const rows = item.querySelectorAll(".row");
            rows.forEach(row => {
            const cards = Array.from(row.querySelectorAll(".col-4"));
            if (cards.length === 0) return;

            cards.sort((a, b) => {
                const priceA = Number(a.dataset.price || a.getAttribute("data-price") || 0);
                const priceB = Number(b.dataset.price  || b.getAttribute("data-price")  ||0);
                return sortValue === "asc" ? priceA - priceB : priceB - priceA;
            });

            // إعادة ترتيب العناصر داخل الصف
            cards.forEach(card => row.appendChild(card));
            });
        });
        });
    }
}

// استجابة على التغيير والكتابة
form.addEventListener("input", filterAndSort);
form.addEventListener("change", filterAndSort);

// تشغيل أولي
filterAndSort();

// عند تحميل الصفحة، عرض المنتجات المخزنة
document.addEventListener("DOMContentLoaded", displayProducts);

// عناصر النموذج
const Form = document.getElementById("addForm");
const nameInput = document.getElementById("Product_Name");
const priceInput = document.getElementById("Price");
const categoryInput = document.getElementById("PCategory");
const imageInput = document.getElementById("Product_Img");
const productList = document.getElementById("productlist");

// إضافة منتج جديد
Form.addEventListener("submit", function(e) {
    e.preventDefault();

    let products = JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
        name: nameInput.value,
        price: priceInput.value,
        category: categoryInput.value,
        image: imageInput.value
    };

    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

  // إعادة عرض المنتجات
    displayProducts();

  // تفريغ النموذج
    Form.reset();
    });

// عرض المنتجات في جدول
function displayProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    productList.innerHTML = "";
    if (products.length === 0) {
        productList.innerHTML = "<p>No products added yet.</p>";
        return;
    }
    const table = document.createElement("table");
    table.innerHTML = ` <thead>
        <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
        </tr>
        </thead>`;
    const tbody = document.createElement("tbody");
    products.forEach((p, index) => {
        const row = document.createElement("tr");
        row.innerHTML = ` <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.category}</td>
        <td><img src="${p.image}" alt="${p.name}" style="width:50px;height:auto"></td>
        <td>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        </td>`
        ;
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    productList.appendChild(table);
    }
    document.addEventListener("DOMContentLoaded",displayProducts);

    // حذف منتج
function deleteProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    }

// تعديل منتج
function editProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products[index];

  // عرض القيم بالنموذج
    nameInput.value = product.name;
    priceInput.value = product.price;
    categoryInput.value = product.category;
    imageInput.value = product.image;

  // عند الحفظ، تحديث المنتج
    form.onsubmit = function(e) {
        e.preventDefault();
        products[index] = {
        name: nameInput.value,
        price: priceInput.value,
        category: categoryInput.value,
        image: imageInput.value
    };
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    form.reset();

    // إعادة النموذج لوضع الإضافة
    form.onsubmit = function(e) {
        e.preventDefault();
        let products = JSON.parse(localStorage.getItem("products")) || [];
        products.push({
            name: nameInput.value,
            price: priceInput.value,
            category: categoryInput.value,
            image: imageInput.value
        });
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts();
        form.reset();
        };
    };
    }


