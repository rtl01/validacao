const  username = document.getElementById('username');
        const password = document.getElementById('password');
        const botao = document.getElementById('botao');
        const errorMsg = document.getElementById('errorMsg');
    
        botao.addEventListener('click', () => {
            errorMsg.textContent = "";
    
          if (username.value ==="" || password.value ==="") {
            errorMsg.textContent = "Por favor, preencha todos os campos.";
            return;
          }
          if (password.value.length < 6) {
            errorMsg.textContent = "A senha deve ter pelo menos 6 caracteres.";
            return;
          }
    
          if (username.value != "vinicius@gmail.com" || password.value != "2009" ) {
            errorMsg.textContent = "Usuário ou senha inválidos.";
            return;
        }
            
          alert("Login bem-sucedido!");
        });
