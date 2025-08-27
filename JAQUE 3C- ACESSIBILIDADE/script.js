// Função para alternar entre o modo claro e escuro
function toggleAccessibility() {
    const body = document.body;
    body.classList.toggle('accessible');
}

// Adiciona a classe 'accessible' para alterar o contraste
document.addEventListener('DOMContentLoaded', () => {
    const styles = document.createElement('style');
    styles.innerHTML = `
        .accessible {
            background-color: #212121;
            color: #f5f5f5;
        }

        .accessible header {
            background-color: #3700b3;
        }

        .accessible .game {
            background-color: #424242;
            color: #f5f5f5;
        }

        .accessible #accessibility-btn {
            background-color: #3f51b5;
        }
    `;
    document.head.appendChild(styles);
});
