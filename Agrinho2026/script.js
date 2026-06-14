/**
 * ==========================================================================
 * 1. CONTROLE E EXIBIÇÃO DO MENU MOBILE (HAMBÚRGUER)
 * ==========================================================================
 */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('toggle-active');
});

// Fecha o menu lateral automaticamente ao clicar em qualquer item
document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

/**
 * ==========================================================================
 * 2. LÓGICA DO PERFIL DE USUÁRIO (LOGIN / CADASTRO SIMULADO MUTÁVEL)
 * ==========================================================================
 */
const authModal = document.getElementById('auth-modal');
const authNavTrigger = document.getElementById('auth-nav-trigger');
const profileBoxPlaceholder = document.getElementById('profile-box-placeholder');

let userProfileData = null;

function openAuthModal() {
    authModal.classList.add('active');
}

function closeAuthModal() {
    authModal.classList.remove('active');
}

function toggleAuthAction() {
    if (!userProfileData) {
        openAuthModal();
    } else {
        if(confirm("Deseja realmente desconectar a conta deste produtor rural?")) {
            userProfileData = null;
            authNavTrigger.textContent = "Login";
            authNavTrigger.classList.add('profile-nav-btn');
            authNavTrigger.removeAttribute('style');
            
            // Restaura o estado original de visitante do painel
            profileBoxPlaceholder.innerHTML = `
                <p style="font-size: 0.9rem; color: var(--muted-text); margin-bottom: 15px;">Você está visualizando a plataforma no modo visitante.</p>
                <button class="btn btn-primary" style="width: 100%;" onclick="openAuthModal()">Cadastrar minha Propriedade</button>
            `;
        }
    }
}

function handleRegistration(event) {
    event.preventDefault();
    
    // Captura dos inputs do formulário
    const fullName = document.getElementById('full-name').value;
    const cpf = document.getElementById('cpf-input').value;
    const email = document.getElementById('email-input').value;
    const phone = document.getElementById('phone-input').value;

    // Persistência em memória da sessão simulada
    userProfileData = { fullName, cpf, email, phone };

    // Fecha o modal com transição suave
    closeAuthModal();

    // Mutação visual do botão de Login na Navbar para Modo Perfil Ativo
    authNavTrigger.textContent = "Ver Perfil";
    authNavTrigger.classList.remove('profile-nav-btn');
    authNavTrigger.style.background = 'rgba(255,255,255,0.1)';
    authNavTrigger.style.color = '#ffffff';
    authNavTrigger.style.borderRadius = '4px';
    authNavTrigger.style.padding = '8px 12px';

    // Injeção de componentes e renderização dinâmica do perfil do agricultor na barra lateral
    profileBoxPlaceholder.innerHTML = `
        <div class="profile-card">
            <div class="profile-header-info">
                <div class="profile-avatar">${fullName.charAt(0).toUpperCase()}</div>
                <div>
                    <h4 style="color:#1b4d3e; font-weight:700;">${fullName}</h4>
                    <p style="font-size:0.8rem; color:var(--muted-text);">Produtor Autenticado</p>
                </div>
            </div>
            <div class="profile-data-item">
                <span class="profile-data-label">CPF:</span>
                <span class="profile-data-value">${cpf}</span>
            </div>
            <div class="profile-data-item">
                <span class="profile-data-label">E-mail:</span>
                <span class="profile-data-value" style="font-size:0.85rem; word-break: break-all;">${email}</span>
            </div>
            <div class="profile-data-item">
                <span class="profile-data-label">Contato:</span>
                <span class="profile-data-value">${phone}</span>
            </div>
            <div class="profile-data-item">
                <span class="profile-data-label">Região:</span>
                <span class="profile-data-value">Paraná - BR</span>
            </div>
            <button class="btn" style="background:transparent; color:#c62828; border:1px solid #c62828; padding:8px; font-size:0.85rem; margin-top:10px; border-radius:4px;" onclick="toggleAuthAction()">Sair da Conta</button>
        </div>
    `;
}

/**
 * ==========================================================================
 * 3. RASTREADOR DE ROLAGEM DE PÁGINA (SCROLL SPY)
 * ==========================================================================
 */
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-item');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 120)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.querySelector('a').getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});