
let currUser = localStorage.getItem('currUser');

if (currUser) {

    let colors = ["red", "black", "blue", "green", "white"];
    let sizes = ["xs", "sm", "md", "lg", "xl"];

    let products = [];
    let selectedCategory = "all";

    let message = document.getElementById("message");

    // Fetch products or get products from localStorage
    if (localStorage.getItem("products")) {

        products = JSON.parse(localStorage.getItem("products"));

        console.log(products);

        displayProducts(products);

    } else {

        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {

                console.log("dataaa", data);

                let newData = data.map((item) => {

                    item.colors = colors.slice(
                        Math.floor(Math.random() * 4)
                    );

                    item.sizes = sizes.slice(
                        Math.floor(Math.random() * 4)
                    );

                    return item;

                });

                console.log("new Dataaa", newData);

                products = newData;

                localStorage.setItem("products", JSON.stringify(newData));

                displayProducts(products);

            })
            .catch((err) => {

                console.log(err);

                message.textContent = "Something went wrong while fetching products!";

            });

    }

    // Display products
    function displayProducts(data) {

        let menItems = document.getElementById("men-items");
        let womenItems = document.getElementById("women-items");
        let jeweleryItems = document.getElementById("jewelery-items");
        let electronicsItems = document.getElementById("electronics-items");

        menItems.innerHTML = "";
        womenItems.innerHTML = "";
        jeweleryItems.innerHTML = "";
        electronicsItems.innerHTML = "";

        data.forEach((item) => {

            let colorsHTML = item.colors.map((color) => {

                return `<div class="circle" style="background-color:${color}"></div>`;

            }).join("");

            let sizesHTML = item.sizes.map((size) => {

                return size.toUpperCase();

            }).join(", ");

            let rating = Math.round(item.rating.rate);

            let stars = "★".repeat(rating) + "☆".repeat(5 - rating);

            let productHTML = `
                <div class="item">

                    <img src="${item.image}" alt="${item.title}">

                    <div class="info">

                        <div class="row">
                            <div class="price">$${item.price}</div>
                            <div class="sized">${sizesHTML}</div>
                        </div>

                        <h4>${item.title}</h4>

                        <div class="colors">
                            Colors:
                            <div class="row-circles">
                                ${colorsHTML}
                            </div>
                        </div>

                        <div class="row">
                            Rating: ${stars} (${item.rating.rate})
                        </div>

                    </div>

                    <button class="addBtn" data-id="${item.id}">
                        Add To Cart
                    </button>

                </div>
            `;

            if (item.category === "men's clothing") {

                menItems.innerHTML += productHTML;

            } else if (item.category === "women's clothing") {

                womenItems.innerHTML += productHTML;

            } else if (item.category === "jewelery") {

                jeweleryItems.innerHTML += productHTML;

            } else if (item.category === "electronics") {

                electronicsItems.innerHTML += productHTML;

            }

        });

        // Category visibility
        document.querySelectorAll(".category-section").forEach((section) => {

            section.style.display = "none";

        });

        if (selectedCategory === "all") {

            document.querySelectorAll(".category-section").forEach((section) => {

                section.style.display = "block";

            });

        } else {

            let sectionId = {
                "men's clothing": "men-section",
                "women's clothing": "women-section",
                "jewelery": "jewelery-section",
                "electronics": "electronics-section"
            };

            document.getElementById(sectionId[selectedCategory]).style.display = "block";

        }

        // Add to cart
        document.querySelectorAll(".addBtn").forEach((btn) => {

            btn.addEventListener("click", () => {

                let productId = Number(btn.dataset.id);

                let cart = JSON.parse(localStorage.getItem("cart") ?? "[]");

                let existingProduct = cart.find((item) => item.id === productId);

                if (existingProduct) {

                    existingProduct.quantity += 1;

                } else {

                    let product = products.find((item) => item.id === productId);

                    cart.push({
                        ...product,
                        quantity: 1
                    });

                }

                localStorage.setItem("cart", JSON.stringify(cart));

                btn.textContent = "Added To Cart";

            });

        });

    }

    // Category filters
    let filters = document.querySelectorAll(".filter");

    filters.forEach((filter) => {

        filter.addEventListener("click", () => {

            filters.forEach((item) => item.classList.remove("active"));

            filter.classList.add("active");

            selectedCategory = filter.dataset.category;

            displayProducts(products);

        });

    });

    // Search products
    document.getElementById("search").addEventListener("input", (e) => {

        let searchValue = e.target.value.toLowerCase();

        let filteredProducts = products.filter((item) => {

            return item.title.toLowerCase().includes(searchValue);

        });

        displayProducts(filteredProducts);

    });

    // Apply filters
    document.getElementById("apply-filter").addEventListener("click", () => {

        let selectedColors = Array.from(
            document.querySelectorAll('input[name="color"]:checked')
        ).map((item) => item.id);

        let selectedSizes = Array.from(
            document.querySelectorAll('input[name="size"]:checked')
        ).map((item) => item.id);

        let selectedPrices = Array.from(
            document.querySelectorAll('input[name="prange"]:checked')
        ).map((item) => item.id);

        let selectedRating = Number(document.getElementById("range").value);

        let filteredProducts = products.filter((item) => {

            let colorMatch =
                selectedColors.length === 0 ||
                selectedColors.some((color) => item.colors.includes(color));

            let sizeMap = {
                s: "sm",
                m: "md",
                l: "lg",
                xl: "xl"
            };

            let sizeMatch =
                selectedSizes.length === 0 ||
                selectedSizes.some((size) => item.sizes.includes(sizeMap[size]));

            let ratingMatch = item.rating.rate >= selectedRating;

            let priceMatch =
                selectedPrices.length === 0 ||
                selectedPrices.some((range) => {

                    if (range === "0-25") {
                        return item.price >= 0 && item.price <= 25;
                    }

                    if (range === "25-50") {
                        return item.price > 25 && item.price <= 50;
                    }

                    if (range === "50-100") {
                        return item.price > 50 && item.price <= 100;
                    }

                    if (range === "100on") {
                        return item.price > 100;
                    }

                });

            return colorMatch && sizeMatch && ratingMatch && priceMatch;

        });

        if (selectedCategory !== "all") {

            filteredProducts = filteredProducts.filter((item) => {

                return item.category === selectedCategory;

            });

        }

        displayProducts(filteredProducts);

        if (filteredProducts.length === 0) {

            message.textContent = "No products found!";

        } else {

            message.textContent = `${filteredProducts.length} products found`;

        }

    });

} else {

    // User is not logged in
    window.location.href = "../login/login.html";

}


let logout = document.getElementById("logout");

logout.addEventListener("click", function (event) {
    event.preventDefault();

    // Remove logged-in user
    localStorage.removeItem("currUser");

    // Redirect to login page
    window.location.href = "../login/login.html";
});
