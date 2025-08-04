# 🚀 Como Criar o Repositório no GitHub

## 📋 Pré-requisitos

### 1. Instalar o Git
- Baixe e instale o Git: https://git-scm.com/download/win
- Durante a instalação, mantenha as configurações padrão
- Reinicie o terminal/VS Code após a instalação

### 2. Configurar o Git (primeira vez)
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

## 🌐 Passos no GitHub

### 1. Criar Repositório no GitHub.com
1. Acesse [GitHub.com](https://github.com)
2. Faça login na sua conta
3. Clique no botão **"New"** (ou ícone +)
4. Preencha os campos:
   - **Repository name**: `sistema-login` (ou nome de sua escolha)
   - **Description**: `Sistema de Login com HTML, CSS e JavaScript`
   - **Public** ou **Private** (sua escolha)
   - ❌ **NÃO** marque "Add a README file"
   - ❌ **NÃO** adicione .gitignore (já temos um)
   - ❌ **NÃO** escolha uma licença por enquanto
5. Clique em **"Create repository"**

### 2. Copiar a URL do Repositório
Após criar, você verá uma página com comandos. Copie a URL que aparece em:
```
https://github.com/SEU_USUARIO/sistema-login.git
```

## 💻 Comandos no Terminal

### Opção 1: Usar o Script Automático
1. Execute o arquivo `criar-repositorio.bat`
2. Cole a URL do seu repositório quando solicitado

### Opção 2: Comandos Manuais
```bash
# 1. Inicializar repositório Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Fazer commit inicial
git commit -m "Projeto inicial: Sistema de Login com HTML, CSS e JavaScript"

# 4. Definir branch principal
git branch -M main

# 5. Conectar com repositório remoto (substitua pela sua URL)
git remote add origin https://github.com/SEU_USUARIO/sistema-login.git

# 6. Enviar para o GitHub
git push -u origin main
```

## 📁 Estrutura do Projeto no GitHub

Após o upload, seu repositório terá:
```
sistema-login/
├── .github/
│   └── copilot-instructions.md
├── .gitignore
├── index.html
├── styles.css
├── script.js
├── README.md
├── criar-repositorio.bat
└── INSTRUCOES-GITHUB.md
```

## 🔄 Comandos Úteis para Atualizações Futuras

```bash
# Verificar status
git status

# Adicionar mudanças
git add .

# Fazer commit
git commit -m "Descrição das mudanças"

# Enviar para GitHub
git push

# Baixar mudanças do GitHub
git pull
```

## 🛠️ Solução de Problemas

### Erro: "git não é reconhecido"
- Reinstale o Git
- Reinicie o terminal/VS Code
- Verifique se foi adicionado ao PATH

### Erro de autenticação
- Configure suas credenciais:
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

### Primeira vez enviando para GitHub
- O GitHub pode solicitar autenticação
- Use seu token de acesso pessoal em vez da senha

## 📞 Suporte
Se tiver dúvidas, consulte:
- [Documentação do Git](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com)
