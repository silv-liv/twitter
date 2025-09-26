document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de interatividade: Botão de Post
    const postButtons = document.querySelectorAll('.post-button-mobile, .post-button-header');
    
    postButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Aqui você adicionaria a lógica real de envio de um post.
            // Por enquanto, apenas um alerta para feedback visual:
            console.log('Botão de Post Clicado!');
            // alert('Postagem simulada!');
        });
    });

    // Exemplo de interatividade: Mudar de aba "For you" / "Following"
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' de todos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adiciona 'active' ao botão clicado
            button.classList.add('active');
            
            // Aqui você carregaria o conteúdo da aba correspondente
            console.log(`Aba ${button.textContent} selecionada.`);
        });
    });

});