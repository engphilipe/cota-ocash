document.addEventListener('DOMContentLoaded', () => {
    const favoritesContainer = document.getElementById('favorites-container');
    const addForm = document.getElementById('add-form');
    const currencyInput = document.getElementById('currency-input');
    const aliasInput = document.getElementById('alias-input');

    const modal = document.getElementById('quote-modal');
    const closeModalBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBuy = document.getElementById('modal-buy');
    const modalSell = document.getElementById('modal-sell');
    const modalVar = document.getElementById('modal-var');
    const modalDate = document.getElementById('modal-date');

    // Fetch and render favorites
    const loadFavorites = async () => {
        try {
            const res = await fetch('/api/favorites');
            const data = await res.json();
            renderFavorites(data);
        } catch (error) {
            console.error('Erro ao carregar favoritos', error);
        }
    };

    // Render favorites to the grid
    const renderFavorites = (favorites) => {
        favoritesContainer.innerHTML = '';
        if (favorites.length === 0) {
            favoritesContainer.innerHTML = '<p style="color: var(--text-secondary)">Nenhuma moeda favorita cadastrada.</p>';
            return;
        }

        favorites.forEach(fav => {
            const card = document.createElement('div');
            card.className = 'favorite-item card';
            card.innerHTML = `
                <div class="favorite-header">
                    <span class="favorite-alias">${fav.alias}</span>
                    <span class="currency-badge">${fav.currency}</span>
                </div>
                <div class="favorite-actions">
                    <button class="btn-action btn-quote" onclick="showQuote('${fav.currency}', '${fav.alias}')">Ver Cotação</button>
                    <button class="btn-action" onclick="editFavorite('${fav.id}', '${fav.alias}')">Editar</button>
                    <button class="btn-action btn-delete" onclick="deleteFavorite('${fav.id}')">Excluir</button>
                </div>
            `;
            favoritesContainer.appendChild(card);
        });
    };

    // Add new favorite
    addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const currency = currencyInput.value.trim().toUpperCase();
        const alias = aliasInput.value.trim();

        try {
            const res = await fetch('/api/favorites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currency, alias })
            });

            if (res.ok) {
                currencyInput.value = '';
                aliasInput.value = '';
                loadFavorites();
            } else {
                const data = await res.json();
                alert(data.error || 'Erro ao adicionar.');
            }
        } catch (error) {
            console.error(error);
        }
    });

    // Delete favorite
    window.deleteFavorite = async (id) => {
        if (!confirm('Deseja excluir este favorito?')) return;

        try {
            await fetch(`/api/favorites/${id}`, { method: 'DELETE' });
            loadFavorites();
        } catch (error) {
            console.error(error);
        }
    };

    // Edit favorite
    window.editFavorite = async (id, currentAlias) => {
        const newAlias = prompt('Digite o novo apelido:', currentAlias);
        if (!newAlias || newAlias === currentAlias) return;

        try {
            await fetch(`/api/favorites/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alias: newAlias })
            });
            loadFavorites();
        } catch (error) {
            console.error(error);
        }
    };

    // Show quote modal
    window.showQuote = async (currency, alias) => {
        try {
            modalTitle.textContent = `Carregando...`;
            modal.classList.remove('hidden');

            const res = await fetch(`/api/quote/${currency}`);
            if (!res.ok) throw new Error('Cotação não encontrada');

            const data = await res.json();

            modalTitle.textContent = `${alias} (${data.moedaOrigem})`;
            modalBuy.textContent = data.cotacaoCompra.toFixed(4);
            modalSell.textContent = data.cotacaoVenda.toFixed(4);
            modalVar.textContent = `${data.variacaoPercentual}%`;
            modalDate.textContent = data.dataConsulta;

            if (data.variacaoPercentual > 0) {
                modalVar.style.color = 'var(--success)';
            } else if (data.variacaoPercentual < 0) {
                modalVar.style.color = 'var(--danger)';
            } else {
                modalVar.style.color = 'var(--text-primary)';
            }

        } catch (error) {
            modalTitle.textContent = `Erro`;
            modalBuy.textContent = '-';
            modalSell.textContent = '-';
            modalVar.textContent = '-';
            alert('Não foi possível obter a cotação.');
            modal.classList.add('hidden');
        }
    };

    closeModalBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Initial load
    loadFavorites();
});
