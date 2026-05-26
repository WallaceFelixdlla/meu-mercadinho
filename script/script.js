const listaProdutosBase = [
            { nome: "Chiclete", imagem: "chiclete.png", preco: 1.25 },
            { nome: "Bala", imagem: "bala.png", preco: 0.55 },
            { nome: "Pirulito", imagem: "pirulito.png", preco: 1.75 },
            { nome: "Chocolate", imagem: "chocolate.png", preco: 4.50 },
            { nome: "Biscoito", imagem: "biscoito.png", preco: 3.25 },
            { nome: "Suco", imagem: "suco.png", preco: 2.85 },
            { nome: "Salgadinho", imagem: "salgadinho.png", preco: 5.90 },
            { nome: "Pipoca", imagem: "pipoca.png", preco: 3.40 },
            { nome: "Gelatina", imagem: "gelatina.png", preco: 2.15 },
            { nome: "Sorvete", imagem: "sorvete.png", preco: 6.50 }
        ];

        const somMoedaUnica = new Audio("som/moeda.mp3");
        const somVariasMoedas = new Audio("som/caixa.mp3");

        let produtosNaEsteira = [];
        let totalCompra = 0;
        let faturamentoSessao = 0; 

        function novaVenda() {
            totalCompra = 0;
            document.getElementById("total-caixa").innerText = "Total: R$ 0.00";
            document.getElementById("mensagem-caixa").innerText = "Passe o primeiro item!";
            document.getElementById("valor-item").value = ""; 
            
            document.getElementById("btn-proximo").style.display = "none";
            document.getElementById("painel-controles").style.display = "block";
            
            produtosNaEsteira = [];
            let produtosDisponiveis = [...listaProdutosBase];
            const quantidadeProdutos = Math.floor(Math.random() * 5) + 1;
            
            for (let i = 0; i < quantidadeProdutos; i++) {
                const indiceAleatorio = Math.floor(Math.random() * produtosDisponiveis.length);
                const produtoSorteado = produtosDisponiveis[indiceAleatorio];
                produtosNaEsteira.push(produtoSorteado);
                produtosDisponiveis.splice(indiceAleatorio, 1);
            }

            desenharEsteira();
        }

        function desenharEsteira() {
            const esteiraHTML = document.getElementById("esteira-produtos");
            esteiraHTML.innerHTML = "";

            produtosNaEsteira.forEach((produto, index) => {
                esteiraHTML.innerHTML += `
                    <div class="produto-card" id="produto-${index}">
                        <img src="img/${produto.imagem}" alt="${produto.nome}">
                        <p>${produto.nome}</p> 
                        <p style="color: #e91e63;">R$ ${produto.preco.toFixed(2)}</p>
                    </div>
                `;
            });
        }

        function passarItem() {
            const valorDigitado = parseFloat(document.getElementById("valor-item").value);
            const visorMensagem = document.getElementById("mensagem-caixa");
            const visorTotal = document.getElementById("total-caixa");

            if (isNaN(valorDigitado) || valorDigitado <= 0) {
                visorMensagem.innerText = "Digite um valor válido!";
                return;
            }

            const indexEncontrado = produtosNaEsteira.findIndex(
                produto => produto.preco.toFixed(2) === valorDigitado.toFixed(2)
            );

            if (indexEncontrado !== -1) {
                const produtoComprado = produtosNaEsteira[indexEncontrado];

                somMoedaUnica.currentTime = 0; 
                somMoedaUnica.play();

                totalCompra += produtoComprado.preco;
                visorTotal.innerText = `Total: R$ ${totalCompra.toFixed(2)}`;
                visorMensagem.innerText = `+ ${produtoComprado.nome.toUpperCase()}!`;
                document.getElementById("valor-item").value = "";

                const cardProdutoHTML = document.getElementById(`produto-${indexEncontrado}`);
                cardProdutoHTML.classList.add("produto-sumir");

                setTimeout(() => {
                    produtosNaEsteira.splice(indexEncontrado, 1);
                    desenharEsteira();

                    if (produtosNaEsteira.length === 0) {
                        somVariasMoedas.play();

                        const formasPagamento = ["Cartão 💳", "Pix 📱", "Dinheiro 💵"];
                        const formaSorteada = formasPagamento[Math.floor(Math.random() * formasPagamento.length)];
                        
                        visorMensagem.innerHTML = `Venda concluída!<br>Pago no ${formaSorteada} 🎉`;

                        faturamentoSessao += totalCompra;
                        document.getElementById("faturamento-total").innerText = `Total Ganho: R$ ${faturamentoSessao.toFixed(2)}`;

                        adicionarMoedasGraficas();

                        document.getElementById("painel-controles").style.display = "none";
                        document.getElementById("btn-proximo").style.display = "inline-block";
                    }
                }, 600);

            } else {
                visorMensagem.innerText = "Preço errado! Olhe bem.";
            }
        }

        function adicionarMoedasGraficas() {
            const saco = document.getElementById("imagem-saco");
            saco.classList.remove("efeito-pulo");
            void saco.offsetWidth; 
            saco.classList.add("efeito-pulo");
        }

        function digitarNumero(caractere) {
            const campoValor = document.getElementById("valor-item");
            if (caractere === '.' && campoValor.value.includes('.')) return; 
            if (campoValor.value.length >= 6) return;
            campoValor.value += caractere;
        }

        function limparTeclado() {
            document.getElementById("valor-item").value = "";
        }

        novaVenda();