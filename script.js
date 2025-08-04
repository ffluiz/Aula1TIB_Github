// Classe para gerenciar o sistema de login
class LoginSystem {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.loadCurrentUser();
        this.initializeEventListeners();
        this.checkLoginStatus();
    }

    // Carregar usuários do localStorage
    loadUsers() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    }

    // Salvar usuários no localStorage
    saveUsers() {
        localStorage.setItem('users', JSON.stringify(this.users));
    }

    // Carregar usuário atual do localStorage
    loadCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    // Salvar usuário atual no localStorage
    saveCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    // Remover usuário atual do localStorage
    removeCurrentUser() {
        localStorage.removeItem('currentUser');
    }

    // Inicializar event listeners
    initializeEventListeners() {
        // Form de login
        const loginForm = document.getElementById('loginFormElement');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Form de cadastro
        const registerForm = document.getElementById('registerFormElement');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }
    }

    // Verificar status do login
    checkLoginStatus() {
        if (this.currentUser) {
            this.showDashboard();
        } else {
            this.showLogin();
        }
    }

    // Manipular login
    handleLogin(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        // Validação básica
        if (!username || !password) {
            this.showMessage('loginMessage', 'Por favor, preencha todos os campos.', 'error');
            return;
        }

        // Verificar credenciais
        const user = this.users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Login bem-sucedido
            const loginData = {
                username: user.username,
                loginTime: new Date().toLocaleString('pt-BR')
            };
            
            this.currentUser = loginData;
            this.saveCurrentUser(loginData);
            this.showMessage('loginMessage', 'Login realizado com sucesso!', 'success');
            
            setTimeout(() => {
                this.showDashboard();
            }, 1500);
        } else {
            this.showMessage('loginMessage', 'Usuário ou senha incorretos.', 'error');
        }
    }

    // Manipular cadastro
    handleRegister(event) {
        event.preventDefault();
        
        const username = document.getElementById('newUsername').value.trim();
        const password = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validações
        if (!username || !password || !confirmPassword) {
            this.showMessage('registerMessage', 'Por favor, preencha todos os campos.', 'error');
            return;
        }

        if (username.length < 3) {
            this.showMessage('registerMessage', 'O usuário deve ter pelo menos 3 caracteres.', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('registerMessage', 'A senha deve ter pelo menos 6 caracteres.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showMessage('registerMessage', 'As senhas não coincidem.', 'error');
            return;
        }

        // Verificar se usuário já existe
        if (this.users.find(u => u.username === username)) {
            this.showMessage('registerMessage', 'Este usuário já existe.', 'error');
            return;
        }

        // Criar novo usuário
        const newUser = {
            username: username,
            password: password,
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        this.saveUsers();
        
        this.showMessage('registerMessage', 'Usuário cadastrado com sucesso!', 'success');
        
        // Limpar formulário
        document.getElementById('registerFormElement').reset();
        
        setTimeout(() => {
            this.showLogin();
        }, 2000);
    }

    // Fazer logout
    logout() {
        this.currentUser = null;
        this.removeCurrentUser();
        this.showLogin();
        
        // Limpar formulários
        document.getElementById('loginFormElement').reset();
        document.getElementById('registerFormElement').reset();
        
        this.showMessage('loginMessage', 'Logout realizado com sucesso!', 'success');
    }

    // Mostrar mensagem
    showMessage(elementId, message, type) {
        const messageElement = document.getElementById(elementId);
        if (messageElement) {
            messageElement.textContent = message;
            messageElement.className = `message ${type}`;
            
            // Limpar mensagem após 5 segundos
            setTimeout(() => {
                messageElement.textContent = '';
                messageElement.className = 'message';
            }, 5000);
        }
    }

    // Mostrar formulário de login
    showLogin() {
        this.hideAllForms();
        
        setTimeout(() => {
            const loginForm = document.getElementById('loginForm');
            loginForm.style.display = 'block';
            loginForm.classList.add('show');
        }, 100);
        
        // Limpar mensagens
        this.clearMessages();
    }

    // Mostrar formulário de cadastro
    showRegister() {
        this.hideAllForms();
        
        setTimeout(() => {
            const registerForm = document.getElementById('registerForm');
            registerForm.style.display = 'block';
            registerForm.classList.add('show');
        }, 100);
        
        // Limpar mensagens
        this.clearMessages();
    }

    // Mostrar dashboard
    showDashboard() {
        this.hideAllForms();
        
        setTimeout(() => {
            const dashboard = document.getElementById('dashboard');
            dashboard.style.display = 'block';
            dashboard.classList.add('show');
            
            // Atualizar informações do usuário
            if (this.currentUser) {
                document.getElementById('loggedUser').textContent = this.currentUser.username;
                document.getElementById('loginTime').textContent = this.currentUser.loginTime;
            }
        }, 100);
        
        // Limpar mensagens
        this.clearMessages();
    }

    // Esconder todos os formulários
    hideAllForms() {
        const forms = ['loginForm', 'registerForm', 'dashboard'];
        forms.forEach(formId => {
            const form = document.getElementById(formId);
            form.classList.remove('show');
            form.style.display = 'none';
        });
    }

    // Limpar mensagens
    clearMessages() {
        const messages = document.querySelectorAll('.message');
        messages.forEach(msg => {
            msg.textContent = '';
            msg.className = 'message';
        });
    }

    // Obter estatísticas (método adicional)
    getStats() {
        return {
            totalUsers: this.users.length,
            currentUser: this.currentUser,
            isLoggedIn: !!this.currentUser
        };
    }
}

// Instanciar o sistema de login quando a página carregar
let loginSystem;

document.addEventListener('DOMContentLoaded', function() {
    loginSystem = new LoginSystem();
    
    // Criar usuário admin padrão se não existir
    if (loginSystem.users.length === 0) {
        loginSystem.users.push({
            username: 'admin',
            password: '123456',
            createdAt: new Date().toISOString()
        });
        loginSystem.saveUsers();
    }

    // Adicionar evento de clique no robô
    const robotIcon = document.querySelector('.robot-icon');
    if (robotIcon) {
        robotIcon.addEventListener('click', function() {
            // Fazer o robô "falar"
            robotGreeting();
        });
    }
});

// Função para o robô cumprimentar
function robotGreeting() {
    const messages = [
        'Olá! Seja bem-vindo ao sistema!',
        'Robô aqui! Pronto para ajudar!',
        'Beep beep! Sistema funcionando!',
        'Oi! Faça seu login para continuar!',
        'Sistema seguro ativado! 🤖'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Criar elemento de mensagem temporária
    const messageElement = document.createElement('div');
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(102, 126, 234, 0.9);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 14px;
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    messageElement.textContent = randomMessage;
    
    document.body.appendChild(messageElement);
    
    // Remover mensagem após 3 segundos
    setTimeout(() => {
        messageElement.style.animation = 'slideOutRight 0.5s ease-in forwards';
        setTimeout(() => {
            document.body.removeChild(messageElement);
        }, 500);
    }, 3000);
}

// Funções globais para os botões HTML
function showLogin() {
    if (loginSystem) {
        loginSystem.showLogin();
    }
}

function showRegister() {
    if (loginSystem) {
        loginSystem.showRegister();
    }
}

function logout() {
    if (loginSystem) {
        loginSystem.logout();
    }
}

// Detectar tecla Enter nos formulários
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        
        // Se estiver no formulário de login
        if (activeElement.closest('#loginFormElement')) {
            event.preventDefault();
            loginSystem.handleLogin(event);
        }
        
        // Se estiver no formulário de cadastro
        if (activeElement.closest('#registerFormElement')) {
            event.preventDefault();
            loginSystem.handleRegister(event);
        }
    }
});

// Função para demonstração (remover em produção)
function showUsers() {
    console.log('Usuários cadastrados:', loginSystem.users);
    console.log('Usuário atual:', loginSystem.currentUser);
    console.log('Estatísticas:', loginSystem.getStats());
}
