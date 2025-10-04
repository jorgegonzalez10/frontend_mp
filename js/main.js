

const login = document.getElementById('login')
const logout = document.getElementById('logout')


if (sessionStorage.getItem("token")) {
  login.style.display = 'none'
  logout.style.display = 'block'
} else {
  login.style.display = 'block';
  logout.style.display = 'none';
}
