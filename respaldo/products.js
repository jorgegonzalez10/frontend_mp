console.log("conectado")
const productList = document.getElementById("products")

fetch("http://127.0.0.1:3000/api/v1/products")
  .then(response => response.json())
  .then((infoRecibida) => {
    console.log(infoRecibida.data)
    const products = infoRecibida.data
    products.forEach((element) => {
      const title = element.attributes.title
      const price = element.attributes.price
      const published = element.attributes.published

      console.log(title, price, published)
      productList.insertAdjacentHTML("beforeend",
      `<li> ${title}  ${price}  ${published} </li>`
    )
    });
  })
