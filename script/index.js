console.log(document);

function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

const cartbtns = document.getElementsByClassName("cart-btn");
console.log(cartbtns);

for (let cartButton of cartbtns) {
  cartButton.addEventListener("click", function () {
    const productImg =
      cartButton.parentNode.parentNode.children[0].children[0].src;

    const productTitle =
      cartButton.parentNode.parentNode.children[1].children[0].innerText;

    const productPrice =
      cartButton.parentNode.parentNode.children[1].children[2].children[0]
        .innerText;

    const totalPrice = getElement("total-price").innerText;

    const currentTotal = Number(productPrice) + Number(totalPrice);
    getElement("total-price").innerText = currentTotal;

    const cartContainer = getElement("cart-container");

    const newCart = document.createElement("div");
    newCart.innerHTML = `<div class=" bg-gray-200 rounded-xl flex justify-between p-4">
        <img src = "${productImg}" alt="" class="w-10 ">
        <div class="">
          <h2 class="font-bold">${productTitle}</h2>
          <h2 class="font-bold">${productPrice}</h2>
       </div>
      </div>`;

    cartContainer.append(newCart);

    const quantity = getElement("total-quantity").innerHTML;
    console.log(quantity);

    const currentQuantity = Number(quantity) + 1;
    getElement("total-quantity").innerHTML = currentQuantity;
  });
}

document.getElementById("btn-clear").addEventListener("click", function () {
  const cartContainer = getElement("cart-container");
  cartContainer.innerHTML = "";
  getElement("total-quantity").innerText = 0;
  getElement("total-price").innerText = 0;
});
