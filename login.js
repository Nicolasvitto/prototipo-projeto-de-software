// ao clicar em "Entrar", redireciona pra Home
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  // validação simples
  const user = this.querySelector('input[type="text"]').value.trim();
  const pass = this.querySelector('input[type="password"]').value.trim();

  if (!user || !pass) {
    alert("Preencha usuário e senha!");
    return;
  }

  // se quiser validar no backend depois, é só substituir aqui
  alert("Login realizado com sucesso!");
  window.location.href = "index.html"; // redireciona pra Home
});
