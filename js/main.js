const login = document.getElementById('login')
const logout = document.getElementById('logout')
const search = document.getElementById('search')
const form = document.querySelector('#form')


if (sessionStorage.getItem("token")) {
  login.style.display = 'none'
  logout.style.display = 'block'
} else {
  login.style.display = 'block';
  logout.style.display = 'none';
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  fetch(`http://127.0.0.1:3000/api/v1/search?query=${search.value}`)
  .then(response => response.json())
  .then((data) => {
    console.log(data)
  })

})
