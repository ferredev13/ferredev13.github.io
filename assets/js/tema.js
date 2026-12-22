// Botão que alterna entre o modo claro e o escuro e guarda a escolha.
(function() {

	var raiz = document.documentElement,
		botao = document.getElementById('tema');

	function rotular() {
		var outro = raiz.getAttribute('data-tema') == 'claro' ? 'escuro' : 'claro';
		botao.setAttribute('aria-label', 'Mudar para o modo ' + outro);
		botao.title = 'Mudar para o modo ' + outro;
	}

	botao.addEventListener('click', function(event) {

		// Sem isto, o clique também fecharia a seção aberta (ver main.js).
		event.stopPropagation();

		var tema = raiz.getAttribute('data-tema') == 'claro' ? 'escuro' : 'claro';
		raiz.setAttribute('data-tema', tema);
		try { localStorage.setItem('tema', tema); } catch (e) {}
		rotular();

	});

	rotular();

})();
