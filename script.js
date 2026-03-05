const searchInput = document.getElementById("search-input");
const addProductBtn = document.getElementById("add-product-btn");
const productList = document.getElementById("product-list");
const productModal = document.getElementById("product-modal");
const modalTitle = document.getElementById("modal-title");
const cancelBtn = document.getElementById("cancel-btn");
const productForm = document.getElementById("product-form");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const stockInput = document.getElementById("stock");
const categoryInput = document.getElementById("category");

class Product {
  #noProductsRow;
  constructor() {
    this.#noProductsRow = document.createElement("p");
    this.#noProductsRow.style.padding = "10px";
    this.#noProductsRow.innerHTML = `No products found. Add one!`;
    productList.append(this.#noProductsRow);
    this.editingRow = null;

    addProductBtn.addEventListener("click", () => this.openModal());
    cancelBtn.addEventListener("click", () => this.closeModal());
    productForm.addEventListener("submit", (e) => this.saveProduct(e));

    // Handle Edit & Delete using ONE listener
    productList.addEventListener("click", (e) => this.handleTableClick(e));

  }

  openModal() {
    modalTitle.textContent = "Add Product";
    productModal.classList.add("show");
    this.editingRow = null;
  }

  closeModal() {
    productModal.classList.remove("show");
    productForm.reset();
  }

  saveProduct(e) {
    this.#noProductsRow.remove();
    e.preventDefault();

    const name = nameInput.value;
    const price = priceInput.value;
    const stock = stockInput.value;
    const category = categoryInput.value;

    if (this.editingRow) {
      // EDIT MODE
      this.editingRow.cells[0].textContent = name;
      this.editingRow.cells[1].textContent = category;
      this.editingRow.cells[2].textContent = price;
      this.editingRow.cells[3].textContent = stock;
    } else {
      // ADD MODE
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${name}</td>
        <td>${category}</td>
        <td>${price}</td>
        <td>${stock}</td>
        <td>
          <button class="btn btn-edit">Edit</button>
          <button class="btn btn-delete">Delete</button>
        </td>
      `;
      productList.prepend(row);
    }

    this.closeModal();
  }

  handleTableClick(e) {
    const row = e.target.closest("tr");

    if (e.target.classList.contains("btn-edit")) {
      this.editProduct(row);
    }

    if (e.target.classList.contains("btn-delete")) {
      row.remove();
    }
  }

  editProduct(row) {
    this.editingRow = row;

    nameInput.value = row.cells[0].textContent;
    categoryInput.value = row.cells[1].textContent;
    priceInput.value = row.cells[2].textContent;
    stockInput.value = row.cells[3].textContent;

    modalTitle.textContent = "Edit Product";
    productModal.classList.add("show");
  }
}
new Product();