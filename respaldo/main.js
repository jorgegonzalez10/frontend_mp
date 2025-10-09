console.log("conectado")

const form = document.getElementById('form')


form.addEventListener('submit', (e) => {
  e.preventDefault()
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  // console.log(email, password)

  if (!sessionStorage.getItem("token")) {
    fetch("http://127.0.0.1:3000/api/v1/tokens", {
    method: "POST",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify({'user': {
      email: email,
      password: password
    }})
    })
    .then(response => response.json())
    .then((data) => {
      console.log(data)
      sessionStorage.setItem("token", data.token)
    })
  }
  else{
    const message = document.getElementById('message')
    const mensaje = document.createElement('p')
    mensaje.innerHTML = 'Usuario loggeado'
    mensaje.style.color = "red"
    message.appendChild(mensaje)
  }
  })


//   const login = document.getElementById('login')
// const logout = document.getElementById('logout')
// const search = document.getElementById('search')
// const form = document.querySelector('#form')


// if (sessionStorage.getItem("token")) {
//   login.style.display = 'none'
//   logout.style.display = 'block'
// } else {
//   login.style.display = 'block';
//   logout.style.display = 'none';
// }

// form.addEventListener('submit', (e) => {
//   e.preventDefault()
//   fetch(`http://127.0.0.1:3000/api/v1/search?query=${search.value}`)
//   .then(response => response.json())
//   .then((data) => {
//     console.log(data)
//   })

// })



// const login = document.getElementById('login')
// const logout = document.getElementById('logout')
// const search = document.getElementById('search')
// const form = document.querySelector('#form')


// if (sessionStorage.getItem("token")) {
//   login.style.display = 'none'
//   logout.style.display = 'block'
// } else {
//   login.style.display = 'block';
//   logout.style.display = 'none';
// }

// form.addEventListener('submit', (e) => {
//   e.preventDefault()
//   fetch(`http://127.0.0.1:3000/api/v1/search?query=${search.value}`)
//   .then(response => response.json())
//   .then((data) => {
//     console.log(data)
//   })

// })
