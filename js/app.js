document.addEventListener("DOMContentLoaded", () => {

    // ==========================================================================
    // 1. MENU MOBILE
    // ==========================================================================
    const btnMenuMobile = document.querySelector(".btn-menu-mobile");
    const navWrapper = document.querySelector(".nav-links-wrapper");
    const navLinks = document.querySelectorAll(".nav-link");

    btnMenuMobile.addEventListener("click", () => {
        const isOpen = navWrapper.classList.toggle("open");
        btnMenuMobile.setAttribute("aria-expanded", isOpen);
        btnMenuMobile.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navWrapper.classList.contains("open")) {
                navWrapper.classList.remove("open");
                btnMenuMobile.setAttribute("aria-expanded", "false");
                btnMenuMobile.innerHTML = "&#9776;";
            }
        });
    });

    // ==========================================================================
    // 2. FILTRO DE UBS POR BAIRRO
    // ==========================================================================
    const bairroSelect = document.getElementById("bairro-select");
    const ubsCards = document.querySelectorAll(".ubs-card");

    if (bairroSelect) {
        bairroSelect.addEventListener("change", (e) => {
            const bairroSelecionado = e.target.value;

            ubsCards.forEach(card => {
                if (bairroSelecionado === "todos" || card.getAttribute("data-bairro") === bairroSelecionado) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    }

    // ==========================================================================
    // 3. CONTROLE DE ABAS (CURSOS & CAMPANHAS)
    // ==========================================================================
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove classe ativa de todos os botões
            tabButtons.forEach(btn => btn.classList.remove("active"));
            // Oculta todos os painéis
            tabPanels.forEach(panel => panel.classList.remove("active"));

            // Ativa o botão clicado
            button.classList.add("active");
            
            // Ativa o painel correspondente ao atributo data-tab
            const targetTab = button.getAttribute("data-tab");
            const targetPanel = document.getElementById(`tab-${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add("active");
            }
        });
    });

    // ==========================================================================
    // 4. MODAL ACESSÍVEL (LAZER)
    // ==========================================================================
    const modal = document.getElementById("gallery-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalBairro = document.getElementById("modal-bairro");
    const modalDesc = document.getElementById("modal-desc");
    const modalBanner = document.getElementById("modal-banner");
    const btnCloseModal = document.querySelector(".btn-modal-close");
    const openButtons = document.querySelectorAll(".btn-gallery-open");
    
    let lastActiveElement;

    openButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            lastActiveElement = document.activeElement;
            
            const title = btn.getAttribute("data-title");
            const bairro = btn.getAttribute("data-bairro");
            const desc = btn.getAttribute("data-desc");
            const theme = btn.getAttribute("data-theme");

            modalTitle.innerText = title;
            modalBairro.innerText = bairro;
            modalDesc.innerText = desc;
            modalBanner.className = "modal-view-banner " + theme;

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            
            setTimeout(() => btnCloseModal.focus(), 50);
        });
    });

    const closeModal = () => {
        if (modal && modal.classList.contains("open")) {
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
            if (lastActiveElement) lastActiveElement.focus();
        }
    };

    if (btnCloseModal) {
        btnCloseModal.addEventListener("click", closeModal);
    }
    
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" || e.key === "Esc") {
            closeModal();
        }
    });
});