function buscarMusica() {

    let texto = pesquisar.value.trim().toLowerCase();

    if (texto === "") {
        resultados.style.display = "none";
        resultados.innerHTML = "";
        return;
    }

    resultados.style.display = "block";
    resultados.innerHTML = "";

    let favoritos = JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

    // Filtrar músicas pelo título
    let musicasEncontradas = favoritos.filter(m =>
        m.titulo.toLowerCase().includes(texto)
    );

    let titulo = document.createElement("h2");

    titulo.textContent = "Resultados para: " + texto;

    resultados.append(titulo);

    if (musicasEncontradas.length === 0) {

        let aviso = document.createElement("p");

        aviso.textContent = "Nenhuma música favorita encontrada.";

        resultados.append(aviso);

        return;
    }

    musicasEncontradas.forEach(musica => {

        let item = document.createElement("div");

        item.classList.add("resultado-item");

        let icone = document.createElement("i");

        icone.classList.add("fa-solid", "fa-music");

        let conteudo = document.createElement("div");

        let nome = document.createElement("h3");

        nome.textContent = musica.titulo;

        let descricao = document.createElement("p");

        descricao.textContent = "Sua música favorita ❤️";

        // Criar player
        let player = document.createElement("audio");

        player.controls = true;

        player.preload = "none";

        let caminhoArquivo = musica.arquivo
            .split("/")
            .map(parte => encodeURIComponent(parte))
            .join("/");

        player.src =
            `https://archive.org/download/${encodeURIComponent(musica.identificador)}/${caminhoArquivo}`;

        conteudo.append(nome);
        conteudo.append(descricao);
        conteudo.append(player);

        item.append(icone);
        item.append(conteudo);

        resultados.append(item);

    });

}