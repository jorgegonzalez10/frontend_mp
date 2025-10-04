console.log('conectado')
const form = document.getElementById('form')

fetch("http://127.0.0.1:3000/api/v1/categories")
  .then(response => response.json())
  .then((categories) => {
    categories.data.forEach(category => {
      const option = document.createElement("option")
      const select = document.getElementById('category_id')
      const categoryId = (category.attributes.id)
      const categoryName = (category.attributes.name)

      option.value = categoryId
      option.textContent = categoryName
      select.appendChild(option)
    })


  })

form.addEventListener('submit', (e) => {
  e.preventDefault()

  const title = document.getElementById("title").value
  const price = document.getElementById("price").value
  const category_id = document.getElementById("category").value
  const published = document.querySelector('input[name=radio]:checked').value

  console.log(title, price, category, published)

  const productJson = {"product": {
     title,
     price,
     category_id,
     published
  }}

    console.log(JSON.stringify(productJson))

  fetch("http://127.0.0.1:3000/api/v1/products",
  {
    method: "POST",
    headers: { "Content-Type": "application/json",
      "Authorization": `bearer ${sessionStorage.getItem("token")}`
    },
    body: JSON.stringify(productJson)
  })
  .then( response => {
    if (response.status === 201) {
      const creado = document.createElement('h1')
      creado.innerHTML = "Producto creado exitosamente"
      creado.style.color = "green"
      form.appendChild(creado)
    }
  })
  })
