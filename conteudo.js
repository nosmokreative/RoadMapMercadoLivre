/* conteudo.js — Roadmap Afiliado ML v13. Trilha, lições, missões, glossário e núcleo do app (estado, render, lições). */
/* Roadmap Afiliado ML v4 — CONTEÚDO DA TRILHA
 Fontes: roadmap_de_estudos.md (temas) + Base de Conhecimento (regras oficiais, out/2026).
 Onde o .md diverge dos termos oficiais, vale o oficial (ver lição "O que circula por aí").

 Cartões:  ["t",título,texto]  ["ex",[títA,txtA,resA],[títB,txtB,resB],moral]  ["k",síntese]  ["q",pergunta,[opções],certa,porquê]
 Texto: **negrito**, linhas "• " viram lista, [[termo]] ou [[termo|rótulo]] abre glossário.
 Missão: {m,n,why,steps,app:[[nome,url]],input:{k,label,ph,multi},needs:"aprovado"}
*/
var GLOSS={
 afiliado:["Afiliado","Pessoa que indica produtos de uma loja com um link próprio e ganha uma parte de cada venda feita por esse link."],
 link:["Link de afiliado","Link gerado no painel do programa. Carrega o seu código de rastreio — é ele que diz ao Mercado Livre que a venda veio de você."],
 comissao:["Comissão","Parte do valor do produto que você recebe por venda. No Mercado Livre vai de 0% (alimentos) a 16% (beleza, moda, esportes)."],
 cpa:["CPA","Custo por ação. Você só ganha quando acontece a ação final — a compra concluída. Clique sozinho não paga."],
 ticket:["Ticket médio","Preço médio dos produtos que você vende. Ticket alto = mais dinheiro por venda."],
 conversao:["Conversão","De cada 100 pessoas que clicam, quantas compram. 2 em 100 = 2%."],
 epc:["EPC","Ganho por clique: comissão total ÷ número de cliques. Compara canais de tamanhos diferentes."],
 nicho:["Nicho","Tema único do seu canal, com público claro. Ex.: “cozinha prática para apê pequeno”."],
 gancho:["Gancho","O que aparece nos primeiros 3 segundos do vídeo para a pessoa parar de rolar."],
 cta:["CTA","Chamada para ação: a instrução final, como “link na bio”."],
 full:["Full","Produtos guardados nos centros do Mercado Livre, com entrega mais rápida."],
 descoberta:["Canal de descoberta","Onde gente nova encontra você: TikTok, Reels, Shorts, busca."],
 retencao:["Canal de retenção","Onde quem já conhece você recebe ofertas: grupo, comunidade ou canal de WhatsApp/Telegram. No programa é zona cinzenta: só vale se declarado e aprovado."],
 mp:["Mercado Pago","Conta digital do Mercado Livre, onde as comissões caem."],
 painel:["Painel de afiliado","Central de Afiliados e Criadores, liberada após aprovação: gerador de links, etiquetas, métricas, ganhos e treinamentos."],
 falso:["Falso desconto","Preço sobe antes da promoção e “cai” para o valor de sempre."],
 ab:["Teste A/B","Mudar uma coisa só e comparar o resultado com a versão anterior."],
 mei:["MEI","Microempreendedor Individual. Não serve para afiliado: marketing de afiliado não é atividade permitida no MEI."],
 janela:["Janela de 24h","Prazo depois do clique em que a compra conta para você. Comprou depois de 24h corridas, sem comissão."],
 indireta:["Venda indireta","A pessoa clica no seu link e compra produto de outra categoria. Paga metade da taxa."],
 etiqueta:["Etiqueta","Marcador que você cria por canal ou campanha (ex.: ig-reels). Separa cliques e vendas no painel."],
 provasocial:["Prova social","Sinais de que outras pessoas já compraram e aprovaram: nota, número de vendas, avaliações."],
 roas:["ROAS","Retorno sobre anúncio. Dois jeitos: ROAS de GMV = GMV ÷ Ad Spent (o que o relatório mostra) e ROAS de comissão = comissão ÷ Ad Spent (o que entra no seu bolso)."],
 roi:["ROI","Retorno sobre o investimento total: (comissão líquida − investimento) ÷ investimento. Conta anúncio, ferramentas, mensagens e impostos, não só mídia."],
 adspent:["Ad Spent","Quanto foi gasto só em mídia (anúncios). Investimento é maior: soma ferramentas, mensagens, criativos e tributos."],
 cac:["CAC","Custo de aquisição: quanto custa trazer 1 membro ou lead. Gasto de captação ÷ novos membros."],
 ltv:["LTV","Valor do membro no tempo: comissão líquida que ele gera por mês × quantos meses fica (≈ 1 ÷ churn mensal)."],
 payback:["Payback","Tempo até o dinheiro investido voltar. No afiliado, some os 3–4 meses até a comissão cair."],
 deeplink:["Deep link","Link que abre direto dentro do app (do Mercado Livre, por exemplo) em vez do navegador."],
 rotador:["Rotador de links","Um link fixo de convite que manda cada pessoa para o grupo que ainda tem vaga."],
 ctwa:["Click-to-WhatsApp","Anúncio da Meta cujo botão abre uma conversa no WhatsApp com você."],
 template:["Template (HSM)","Mensagem modelo aprovada pela Meta, obrigatória na API oficial para falar com quem não escreveu nas últimas 24h."],
 gmv:["GMV","Valor total vendido pelos seus links, antes da comissão."],
 cpc:["CPC","Custo por clique pago em anúncio."],
 ctr:["CTR","Taxa de clique: de quem viu, quantos clicaram. Em grupo: cliques ÷ membros."],
 churn:["Churn","Taxa de saída: quantos membros saíram em relação ao total do início do período."],
 optin:["Opt-in","Consentimento explícito da pessoa para receber suas mensagens. Base da LGPD."],
 brand:["Brand bidding","Comprar anúncio usando a marca de outra empresa como palavra-chave. Com a marca Mercado Livre, é proibido."],
 broll:["B-roll","Imagens de apoio: mãos usando o produto, detalhes, embalagem. Permite vídeo sem mostrar o rosto."],
 ancora:["Ancoragem","Mostrar o preço de referência (De) antes do preço atual (Por). Só vale se o De for real."],
 hub:["Hub de links","Página única com seus links (Linktree, Beacons). Resolve o “link só na bio”."]
};

/* ---------- CRIAÇÃO DO PERSONAGEM ---------- */
var AVATARS=["🦊","🐼","🦉","🐯","🐸","🦄","🐙","🐺","🦁","🐧","🐨","🤖"];
var SETUP=[
 {k:"ml",ic:"🛒",n:"Conta no Mercado Livre",app:[["Mercado Livre","https://www.mercadolivre.com.br"]],
  why:"Sua identidade no programa. Precisa ser **conta de comprador**: vendedor ativo no Mercado Livre não pode ser afiliado.",
  steps:["Entre ou crie a conta com seu CPF (18+)","Confirme que não tem anúncios ativos como vendedor","Ative a verificação em duas etapas"]},
 {k:"mp",ic:"💳",n:"Mercado Pago validado",app:[["Mercado Pago","https://www.mercadopago.com.br"]],
  why:"É onde as comissões caem. Tem que estar no **mesmo CPF** da conta Mercado Livre. Sem validar em 30 dias, as vendas são canceladas.",
  steps:["Abra o app Mercado Pago com o mesmo login","Envie documento e selfie","Espere o aviso de identidade validada"]}
];

/* ---------- TRILHA ---------- */
var CH=[
{id:"c1",n:"Como o dinheiro entra",ic:"💡",when:"Dias 1–2",build:"sua meta do mês 1",items:[
 {l:"c1a",n:"Você indica, o Mercado Livre entrega",cards:[
  ["t","Três papéis, uma venda","Toda venda por afiliado tem três partes:\n• **Vendedor** — tem o estoque e despacha.\n• **Mercado Livre** — site, pagamento, entrega e atendimento.\n• **Você** — leva o comprador até o produto.\nVocê não compra, não guarda e não entrega nada."],
  ["t","O link carrega o seu código","O [[link]] gerado no painel tem parâmetros de rastreio (como **matt_word** e **matt_tool**). Eles dizem que o comprador veio de você.\nLink copiado da barra do navegador não tem esse código. Link editado ou encurtado é proibido."],
  ["t","24 horas para comprar","A compra precisa acontecer em até **24h corridas** depois do clique — a [[janela]]. Muito material na internet fala em 7 dias: no Mercado Livre, a regra oficial é 24h."],
  ["t","Só a compra paga","O modelo é [[cpa|CPA]]: clique, curtida e seguidor valem R$ 0. Só a compra concluída — e que não volta — gera [[comissao|comissão]]."],
  ["ex",["Ana","Gera o link no painel e posta. Um seguidor compra um tênis de R$ 400 no mesmo dia e fica com ele.","Recebe R$ 64 (16%)."],["Bruno","Copia o link da barra do navegador. Tem 300 cliques e 5 compras.","Recebe R$ 0."],"Alcance não paga. Paga a venda concluída e rastreada."],
  ["k","Você ganha quando uma pessoa real compra em até 24h por um link com o seu código."],
  ["q","Um seguidor comprou um fone pelo seu link. Quem entrega?",["Você","O vendedor, pelo Mercado Livre","Ninguém"],1,"Sua parte termina na indicação."],
  ["q","Clicou hoje às 10h e comprou amanhã às 11h. Comissão?",["Sim","Não, passou de 24h"],1,"Janela de 24h corridas."],
  ["q","O que faria o Bruno começar a ganhar?",["Postar o mesmo link mais vezes","Gerar o link no painel","Pedir curtidas"],1,"Sem o código, a venda não é dele."]]},
 {l:"c1b",n:"Quanto vale cada venda",cards:[
  ["t","A % muda por categoria","• **16%** — beleza, moda, calçados, esportes\n• **12%** — casa, ferramentas, bebês, brinquedos, games, livros, veículos\n• **5%** — eletrônicos, celulares, informática, eletrodomésticos\n• **0%** — alimentos e bebidas"],
  ["t","Sobre o que é calculado","A base é a venda **líquida de tarifas** — o frete fica fora. Percentuais mudam sem aviso: confira no painel antes de escolher o nicho."],
  ["t","Direta, indireta e listas","• **Direta**: comprou o produto divulgado ou outro da mesma categoria — taxa cheia.\n• **[[indireta|Indireta]]**: comprou de outra categoria — paga metade.\n• **Listas**: cada item paga a taxa da própria categoria."],
  ["t","Existe teto?","A tabela oficial não publica teto de comissão por venda (out/2026). Número de “teto” que circula por aí não está na documentação pública: na dúvida, vale o painel."],
  ["t","Ganhos extras","• **Cupom personalizado**: 3% na maioria, 5% em moda, calçados e esportes.\n• **Ganho extra de vendedor**: campanhas no painel que pagam por cima da tabela.\n• Quem vende mais de R$ 50 mil/mês recebe tabela própria."],
  ["ex",["Notebook","R$ 3.000 a 5%.","R$ 150 em 1 venda."],["Batom","R$ 40 a 16%.","R$ 6,40 — precisa de 24 vendas para igualar."],"Porcentagem maior não garante ganho maior. Olhe o valor em reais."],
  ["k","Ganho por venda = preço × % da categoria. Ticket alto costuma pesar mais que % alta."],
  ["q","Produto de R$ 100 + R$ 20 de frete, a 12%. Quanto você ganha?",["R$ 14,40","R$ 12","R$ 2,40"],1,"12% de R$ 100 — frete fica fora."],
  ["q","Clicou num tênis (16%) e comprou uma panela (12%). Quanto paga?",["12%","6%","16%"],1,"Outra categoria = indireta = metade da taxa da panela."],
  ["q","Qual rende mais por venda?",["R$ 50 a 16%","R$ 400 a 5%"],1,"R$ 8 contra R$ 20."]]},
 {l:"c1c",n:"Quando o dinheiro cai",cards:[
  ["t","Os status da comissão","No painel cada venda passa por:\n• **Em revisão** → esperando validação\n• **Aprovada** → vai ser paga\n• **Recusada** ou **Cancelada** → não paga"],
  ["t","O caminho até o bolso","Vendas de um mês são validadas até o **fim do mês seguinte**. Depois, até **60 dias** para cair no [[mp|Mercado Pago]]. Total: cerca de 3 a 4 meses."],
  ["t","Mínimo para receber","Precisa de **R$ 30** acumulados **e** compras de **3 pessoas diferentes**. Abaixo disso, o saldo fica guardado."],
  ["t","Do saldo ao banco","Liberado, o dinheiro fica no [[mp|Mercado Pago]]. Dali, transfira para conta **no seu nome**. Tarifas e limites de saque mudam: confira no app antes de contar com o dinheiro."],
  ["t","O que pode voltar","Cancelamento ou devolução em até 60 dias tira a comissão. Planeje com uma margem: se 10% costuma voltar, conte só 90%."],
  ["ex",["Venda que fica","Cliente compra em novembro e fica com o produto.","Validada até fim de dezembro; cai até fevereiro."],["Venda que volta","Cliente compra dia 1 e devolve dia 5.","Some do saldo previsto."],"Conte o dinheiro no dia da liberação, não no dia da venda."],
  ["k","Venda só vira dinheiro depois de validada e fora do prazo de devolução. Antes disso é saldo previsto."],
  ["q","R$ 45 de comissão, tudo de 2 compradores. Recebe?",["Sim","Ainda não: precisa de 3+ compradores"],1,"R$ 30 e 3 pessoas — as duas condições."],
  ["q","Painel mostra R$ 200 previstos; 10% costumam voltar. Quanto planejar?",["R$ 200","Cerca de R$ 180"],1,"Desconte cancelamentos."]]},
 {m:"c1m",n:"Defina sua meta do mês 1",why:"Meta realista protege a motivação. O 1º marco é liberar o 1º pagamento: **R$ 30 e 3 compradores** no mês.",
  q:false,steps:["{go:sim|Abra o Simulador →}","Mantenha 50 cliques/dia e 2% de conversão (já vêm assim)","Ajuste **Ticket médio** e **Comissão** para os do seu nicho","Copie **Vendas/mês** e **Comissão / mês** para o campo abaixo"],
  input:{k:"meta",label:"Minha meta para 30 dias",ph:"Ex.: 27 vendas e R$ 486 de comissão"}}
],treino:[["📋","Revisar a tabela de %","Anote 3 categorias"],["🧮","Calcular 3 comissões","Produtos que você usa"],["🗣️","Explicar o modelo","Em 1 frase, para alguém"],["🎛️","Testar 1 cenário","No simulador"],["⏳","Revisar prazos","Validação + 60 dias"]]},

{id:"c2",n:"Regras do jogo",ic:"🛡️",when:"Dia 2",build:"suas regras do canal",items:[
 {l:"c2a",n:"Vendas que não pagam",cards:[
  ["t","Autocompra e contas ligadas","Comprar pelo próprio link é proibido. A plataforma liga contas por **celular, rede, endereço e histórico** — inclui parentes e amigos próximos."],
  ["t","Links que não contam","Só página de **produto** vale. Home, busca, categoria e páginas genéricas não geram comissão. Produto **usado ou seminovo** também não."],
  ["t","Canal não declarado","Venda vinda de um canal que você não declarou no cadastro não paga. Abriu canal novo? Atualize o cadastro antes de postar."],
  ["t","Cadastro em dia","Mercado Livre, Mercado Pago e programa no **mesmo titular (CPF)**. Se pedirem revalidação de dados, responda logo: cadastro pendente ou divergente pode **reter o saldo**."],
  ["k","Comissão válida = comprador de verdade + link de produto + canal declarado + compra em 24h que não volta."],
  ["q","Sua mãe compra pelo seu link, no mesmo Wi-Fi. Conta?",["Conta","Pode ser barrada como conta vinculada"],1,"Mesma rede e endereço ligam as contas."],
  ["q","Você posta o link da busca “air fryer”. Comissão?",["Sim","Não, só link de produto"],1,"Busca não é página de produto."]]},
 {l:"c2b",n:"Proibido e obrigatório",cards:[
  ["t","Mexer no link","Encurtar, editar ou esconder o link é proibido (item 1.8 dos termos). Também: [[cloaking|cloaking]], redirecionamento forçado, pop-under e *cookie stuffing* (colocar seu código sem a pessoa clicar)."],
  ["t","Anúncios proibidos","• Google Ads, Shopping, Bing e YouTube Ads — em qualquer formato\n• [[brand|Brand bidding]]: palavra “Mercado Livre” em qualquer anúncio\n• Usar logo ou se passar por canal oficial\nMeta, TikTok e Pinterest Ads são permitidos pela conta cadastrada."],
  ["t","Outros bloqueios","• Sorteio ou prêmio por compra\n• Publicidade comparativa e promessas além do anúncio\n• Extensão de navegador que distribui links\n• Pedir para salvar o link nos favoritos\n• Recall, medicamentos, itens proibidos\n• Duas contas de afiliado"],
  ["t","Obrigatório","• Sinalizar publicidade: **#publi** (CDC e CONAR)\n• Validar o Mercado Pago em até 30 dias\n• Avisar com 30 dias se for sair do programa"],
  ["ex",["Carla","Review no TikTok com #publi e link do produto na bio.","Vende e recebe."],["Diego","Anuncia no Google com “mercado livre promoção” e link encurtado.","Comissões zeradas e conta suspensa."],"O mesmo link vira lucro ou bloqueio dependendo de onde e como é usado."],
  ["k","Use o link como ele vem, só nos canais declarados, sempre com #publi."],
  ["q","Qual anúncio é permitido?",["Google Ads com o link","Meta Ads pela conta cadastrada, sem a marca ML"],1,"Google é proibido em qualquer formato."],
  ["q","Encurtar o link no bit.ly para ficar bonito:",["Pode","Proibido"],1,"Item 1.8: não encurtar nem esconder."]]},
 {l:"c2c",n:"O que circula por aí",cards:[
  ["t","Nem todo curso está certo","Muito conteúdo sobre afiliados mistura regras de outros programas. Quatro erros comuns sobre o Mercado Livre:"],
  ["t","“A janela é de 7 dias”","**Falso aqui.** No Mercado Livre são 24h corridas depois do clique."],
  ["t","“Faça Google Ads com página pre-sell”","**Proibido aqui.** Google Ads, Shopping, PMax e YouTube Ads não contam e podem suspender a conta — mesmo passando por página intermediária."],
  ["t","“Precisa de muitos seguidores”","**Falso.** Não há mínimo para entrar. Só as campanhas pagas por visualização de vídeo pedem 10 mil+ seguidores."],
  ["t","“WhatsApp está liberado” e “abre MEI”","WhatsApp é **zona cinzenta**: só se declarado e aprovado — confirme com o suporte. E MEI **não serve** para afiliado."],
  ["k","Na dúvida, vale o que está nos termos oficiais e no seu painel."],
  ["q","Um curso diz que a venda conta até 7 dias depois. Você:",["Confia no curso","Segue as 24h dos termos oficiais"],1,"Regras mudam por programa."],
  ["q","Página pre-sell + Google PMax é seguro?",["Sim, a página protege","Não, Google segue proibido"],1,"O canal de tráfego continua sendo Google."]]},
 {m:"c2m",n:"Leia os termos oficiais",why:"Você vai consultar isso sempre que tiver dúvida. Melhor conhecer agora.",
  app:[["Termos","https://www.mercadolivre.com.br/ajuda/30228"],["Suspensão","https://www.mercadolivre.com.br/ajuda/40039"]],
  steps:["Abra **Termos** (botão acima) e leia o item 1.8","Abra **Suspensão** e leia os motivos","Ache o prazo de pagamento e anote abaixo","Salve os dois links nos favoritos"],
  input:{k:"regras",label:"Prazo de pagamento + 3 regras do seu canal",ph:"Prazo: ...\nRegras: sempre #publi; só link de produto; nada de Google Ads",multi:true}}
],treino:[["🚫","Revisar 6 vendas que não pagam","De memória"],["🏷️","Conferir #publi","Nos posts da semana"],["🔍","Achar 1 mito","Em vídeo de afiliado, compare com os termos"],["📖","Reler o item 1.8","Termos oficiais"]]},

{id:"c3",n:"Nicho, perfil e inscrição",ic:"🎯",when:"Semana 1",build:"nicho, promessa, perfil e inscrição",items:[
 {l:"c3a",n:"Por que ter um nicho",cards:[
  ["t","Um tema só","[[nicho|Nicho]] é o tema único do canal. Quem chega entende em 2 segundos do que se trata."],
  ["t","Para quem","Nicho bom tem público claro: quem é, como vive, que problema tem. “Mães de primeira viagem” é público; “todo mundo” não."],
  ["t","Por que funciona","Algoritmo entrega para quem gostou de conteúdo parecido. Tema fixo = público fixo = mais gente que compra."],
  ["ex",["@achadosdacozinha","“Cozinha prática pra apê · testado · até R$ 200”","Quem vê sabe na hora se é pra ela."],["@promocoesdetudo","Pneu, batom, ração e celular no mesmo dia.","Ninguém lembra, ninguém confia."],"Quanto mais específico, mais fácil ser lembrado."],
  ["k","Nicho é foco: um tema, um público. Clareza gera confiança, e confiança gera venda."],
  ["q","Qual é nicho?",["Coisas legais","Ferramentas para quem reforma a casa sozinho"],1,"Tema e público claros."],
  ["q","Canal de cozinha recebe proposta de pneu a 15%. O que fazer?",["Postar, paga bem","Recusar, foge do público"],1,"Seguidor de cozinha não compra pneu."]]},
 {l:"c3b",n:"Três forças: dinheiro, mercado e você",cards:[
  ["t","Dinheiro","Prefira categorias de **16% ou 12%** e um [[ticket]] que valha o esforço. Eletrônico paga 5%: só compensa com ticket alto."],
  ["t","Mercado","Gente procura? Três termômetros grátis:\n• **Mais vendidos** do Mercado Livre por categoria\n• **Google Trends** (busca dos últimos 12 meses)\n• **Busca do TikTok**: quantos vídeos e views o tema tem"],
  ["t","Você","Afinidade (você entende e gosta?) e facilidade de mostrar em vídeo. Nicho que você não aguenta em 3 semanas morre."],
  ["t","Matriz de decisão","Dê nota de 1 a 5 em: comissão, ticket, demanda, afinidade e facilidade de conteúdo. Maior soma = nicho inicial. Está no Kit."],
  ["ex",["Só dinheiro","Escolhe peças automotivas pelo ticket, mas não entende nada.","Desiste na semana 3."],["Só paixão","Ama selos raros, mas quase ninguém procura.","Posta muito, vende pouco."],"Falta de qualquer força derruba o canal."],
  ["k","Bom nicho equilibra dinheiro, mercado e você."],
  ["q","Onde ver se o tema tem demanda?",["Mais vendidos e Google Trends","Na sua intuição"],0,"Dados de busca e venda."],
  ["q","Nicho com 16%, ótima demanda, mas você odeia o tema. Nota de afinidade:",["5","1"],1,"Seja honesto — você vai produzir todo dia."]]},
 {m:"c3m1",n:"Pontue 3 nichos",why:"Decidir com nota evita trocar de nicho toda semana.",
  q:false,steps:["{go:kit#k-nicho|Abra a tabela de nichos →}","Troque os exemplos pelos seus 3 candidatos","Consulte Mais vendidos e Google Trends de cada","Dê as notas e veja o maior Σ"],
  app:[["Mais vendidos","https://www.mercadolivre.com.br/mais-vendidos"],["Google Trends","https://trends.google.com.br"]],
  input:{k:"nicho",label:"Nicho escolhido",ph:"Ex.: cozinha prática para apê pequeno"}},
 {l:"c3c",n:"Sua promessa",cards:[
  ["t","Uma frase","Promessa = **para quem + o quê + diferencial**. Ex.: “Achados de pet para apartamento, testados por mim”."],
  ["t","Onde ela vai","Na bio, na descrição do grupo e na frase final dos vídeos. Repetir é o que fixa."],
  ["t","Diferencial honesto","Testado, abaixo de R$ 100, só Full, comparado com 3 lojas… Escolha um que você consiga cumprir sempre."],
  ["k","A promessa diz em uma frase por que seguir você e não outro."],
  ["q","Qual promessa é mais forte?",["“Ofertas top”","“Achados de pet para apê, testados”"],1,"Público e diferencial claros."]]},
 {m:"c3m2",n:"Escreva sua promessa",why:"Ela vira sua bio e o filtro de tudo o que você posta.",
  steps:["Escreva 3 versões","Leia em voz alta","Escolha a mais simples","Guarde: ela vira sua bio na próxima missão"],
  input:{k:"promessa",label:"Minha promessa",ph:"Para quem + o quê + diferencial"}},
 {l:"c3d",n:"Entrar no programa",cards:[
  ["t","O que o programa pede","• 18+ e CPF\n• Conta Mercado Livre e Mercado Pago no **mesmo CPF** (você já fez)\n• Um **perfil público seu**: Instagram, TikTok, YouTube, Facebook, X ou blog\n• **Não** ser vendedor ativo no Mercado Livre"],
  ["t","Seguidores não importam","Não há mínimo para entrar. Um perfil novo, com zero seguidores, serve — desde que seja público, seu e do nicho."],
  ["t","Qual rede escolher","• **TikTok**: maior alcance orgânico para achadinhos; link só na bio\n• **Instagram**: Reels alcançam, Stories aceitam link\n• **YouTube**: reviews duram anos, mas produzir é mais lento\nComece por **uma**. Dá para declarar outras depois."],
  ["t","Declare tudo","Só canal declarado no cadastro gera pagamento. Abriu canal novo depois? Atualize o cadastro antes de postar link nele."],
  ["ex",["Eva","Cria um TikTok do nicho, 2 posts, zero seguidores, e declara.","É aprovada."],["Fábio","Declara um perfil pessoal com fotos de família e inventa 50 mil seguidores.","Corre risco de recusa ou bloqueio."],"Tamanho não importa. Perfil real e coerente com o nicho importa."],
  ["k","Um perfil público do nicho, declarado com honestidade, é o que abre a porta do programa."],
  ["q","Precisa de 10 mil seguidores para entrar?",["Sim","Não"],1,"Só campanhas de vídeo pagas pedem 10 mil+."],
  ["q","Você vende usados como vendedor ativo no Mercado Livre. Pode ser afiliado?",["Pode","Não, vendedor ativo é impedido"],1,"Impedimento crítico do programa."]]},
 {m:"c3m3",n:"Crie o perfil do nicho",why:"É o canal que você vai declarar e onde vai publicar. Use a promessa que acabou de escrever.",
  app:[["TikTok","https://www.tiktok.com/signup"],["Instagram","https://www.instagram.com/accounts/emailsignup/"],["YouTube","https://www.youtube.com"]],
  steps:["Escolha uma rede para começar","Crie um perfil novo só para o nicho","Nome com a palavra do nicho","Bio = sua promessa","Deixe a conta pública","Poste 1–3 conteúdos para não ficar vazio"],
  input:{k:"perfil",label:"Link do seu perfil",ph:"https://www.tiktok.com/@seunicho"}},
 {m:"c3m4",n:"Inscreva-se no programa",why:"Com contas e perfil prontos, falta só o cadastro. A trilha segue enquanto a aprovação não chega.",done:"inscrito",
  app:[["Afiliados e Criadores","https://www.mercadolivre.com.br/l/afiliados-home"]],
  steps:["Abra a página do programa logado","Declare o perfil com o link","Declare qualquer outro canal que vá usar","Aceite os termos","Envie e aguarde o e-mail de aprovação"]}
],treino:[["🔎","Pesquisar 5 produtos","Mais vendidos do nicho"],["👀","Analisar 3 perfis","Do nicho, no TikTok"],["😣","Anotar 3 dores","Do seu público"],["✂️","Encurtar a promessa","Máx. 12 palavras"],["📈","Checar 1 termo","No Google Trends"]]},

{id:"c4",n:"Produtos e links",ic:"🔗",when:"Semanas 1–2",build:"sua lista de produtos e o 1º link",items:[
 {l:"c4a",n:"Produto confiável",cards:[
  ["t","Vendedor","Reputação **verde**, muitas vendas, poucos problemas. Sua indicação empresta sua confiança — vendedor ruim gera devolução e estorno."],
  ["t","Produto","Novo (usado não paga), muitas avaliações boas — a [[provasocial|prova social]] — e de preferência [[full|Full]], que chega rápido."],
  ["t","Compra por impulso","A janela é de 24h. Produto que exige pesquisa longa perde a venda. Ticket de impulso costuma ficar entre R$ 50 e R$ 300."],
  ["t","Ganho extra","No painel, alguns vendedores pagam extra por divulgação. Mesmo produto, mais comissão — confira antes de escolher."],
  ["ex",["Escolha boa","Garrafa térmica Full, 4,8★, 12 mil vendas, vendedor verde.","Vende e quase não volta."],["Escolha ruim","Gadget barato sem avaliações, vendedor amarelo.","Atrasa, devolve, comissão some."],"Quem não volta é a venda boa."],
  ["k","Indique o que você indicaria para um amigo: vendedor verde, produto novo e bem avaliado, compra fácil em 24h."],
  ["q","Qual escolher?",["4,1★, 30 avaliações, vendedor amarelo","4,8★, 5 mil avaliações, Full, vendedor verde"],1,"Menos devolução, mais confiança."],
  ["q","Por que ticket de impulso ajuda?",["A compra cabe nas 24h","Paga mais %"],0,"Decisão rápida dentro da janela."]]},
 {m:"c4m1",n:"Monte sua lista de 10 produtos",why:"Lista pronta = conteúdo pronto. Você nunca fica sem o que postar.",
  app:[["Mais vendidos","https://www.mercadolivre.com.br/mais-vendidos"],["Tabela de comissões","https://www.mercadolivre.com.br/ajuda/27913"]],
  steps:["Abra **Mais vendidos** e escolha a categoria do nicho","Cheque reputação do vendedor e avaliações de cada","Anote preço e % (veja **Tabela de comissões**)","Já aprovado? Marque no painel quem paga ganho extra"],
  input:{k:"produtos",label:"Seus 10 produtos (1 por linha)",ph:"Produto — preço — %",multi:true}},
 {l:"c4b",n:"Gerar o link certo",cards:[
  ["t","Três jeitos","• **Barra de afiliados**: botão “Compartilhar” na página do produto\n• **Busca na Central**: “Compartilhe e ganhe”, mostra ganho estimado\n• **Gerador**: cola várias URLs e escolhe a etiqueta"],
  ["t","Etiquetas","[[etiqueta|Etiqueta]] separa resultados por canal: **tt-review**, **ig-stories**, **wpp-bf**. Sem ela você não sabe o que vende."],
  ["t","Teste sem comprar","Abra o link numa aba anônima: tem que cair no produto. Nunca compre pelo próprio link."],
  ["t","Link não vence","O link vale enquanto o anúncio existir. Se o produto sair do ar, troque o link no post."],
  ["t","Abre no app","No celular, o link do Mercado Livre costuma abrir direto no app de quem tem instalado. Não monte um [[deeplink|deep link]] próprio nem redirecione: use o link como sai do painel."],
  ["k","Link de página de produto, gerado no painel, com etiqueta do canal e testado em aba anônima."],
  ["q","Qual NÃO é jeito de gerar link?",["Barra de afiliados","Gerador da Central","Encurtador bit.ly"],2,"Encurtar é proibido."],
  ["q","Para que serve a etiqueta?",["Separar resultados por canal","Aumentar a comissão"],0,"Ela é o seu relatório por canal."]]},
 {m:"c4m2",n:"Crie seu padrão de etiquetas",why:"Decidido agora, todo link já nasce medível.",
  steps:["Liste seus canais","Crie 1 etiqueta curta por canal","Use canal-formato (ex.: tt-review)","Anote para usar sempre igual"],
  input:{k:"etiquetas",label:"Suas etiquetas",ph:"tt-review, ig-stories, wpp-ofertas",multi:true}},
 {m:"c4m3",n:"Gere e teste o 1º link",why:"Primeiro link de verdade: prova que a máquina funciona. O clique aparece no painel no dia seguinte — aí marque o marco **1º clique** no Perfil.",needs:"aprovado",
  app:[["Como recomendar","https://www.mercadolivre.com.br/ajuda/30084"]],
  steps:["Logado no Mercado Livre, ative a barra de afiliados (passo a passo em **Como recomendar**)","Abra um produto da sua lista","Toque em Compartilhar e escolha a etiqueta","Abra o link numa aba anônima e confira se cai no produto certo"],
  input:{k:"link1",label:"Cole o 1º link",ph:"https://mercadolivre.com/sec/..."}}
],treino:[["➕","Adicionar 3 produtos","À sua lista"],["🟢","Checar 2 vendedores","Reputação e avaliações"],["🔗","Gerar 1 link","Com etiqueta"],["💸","Procurar ganho extra","No painel"],["🧾","Atualizar preços","Da lista"]]},

{id:"c5",n:"Sua vitrine",ic:"🪟",when:"Semana 2",build:"perfil e hub de links prontos",items:[
 {l:"c5a",n:"Perfil que converte",cards:[
  ["t","Nome que é encontrado","Nome de usuário e nome de exibição entram na busca. Use a palavra do nicho: **achadoscozinha**, “Achados de Cozinha | Testados”."],
  ["t","Bio em 3 linhas","• Linha 1: a promessa\n• Linha 2: prova (testado, sem patrocínio escondido)\n• Linha 3: [[cta|CTA]] para o link"],
  ["t","Foto e destaques","Foto clara (rosto ou logo simples). No Instagram, destaques por categoria: “Até R$ 50”, “Testados”, “Black Friday”."],
  ["ex",["Perfil A","@ana_2391 · bio vazia · foto escura","Visitante sai em 2s."],["Perfil B","@achadoscozinha · promessa + prova + CTA","Visitante entende e clica."],"O perfil é a vitrine — vende antes do vídeo."],
  ["k","Quem cai no perfil precisa entender em 2 segundos: o que é, pra quem é e onde clicar."],
  ["q","O que vai na linha 1 da bio?",["Seu nome completo","A promessa"],1,"Promessa primeiro."]]},
 {l:"c5b",n:"Hub de links",cards:[
  ["t","O problema do link","No TikTok e no feed do Instagram o link não é clicável. Fica na bio — e bio só tem 1 link."],
  ["t","A solução","Um [[hub]] (Linktree, Beacons ou site próprio em WordPress/Elementor) reúne vários links numa página: produtos do momento, categorias e o convite para o grupo."],
  ["t","Como organizar","• Topo: oferta da semana\n• Abas ou blocos por categoria\n• Botão fixo para o grupo/canal\n• Cada botão = link de produto com etiqueta do hub"],
  ["t","Atenção às regras","Os links continuam sendo de **produto**, sem encurtar nem editar. Se o hub for um site seu, declare-o no programa."],
  ["k","Um link na bio que abre tudo: oferta da semana, categorias e o grupo."],
  ["q","Botão do hub com link da categoria “Cozinha”. Problema?",["Nenhum","Categoria não paga comissão"],1,"Só link de produto vale."]]},
 {m:"c5m",n:"Monte a vitrine",why:"Todo vídeo manda gente pra cá. Ela precisa estar pronta antes.",
  app:[["Linktree","https://linktr.ee"],["Beacons","https://beacons.ai"]],
  steps:["Troque o nome de usuário pela palavra do nicho","Escreva a bio em 3 linhas","Crie a página de links (Linktree ou Beacons) com 5 produtos","Coloque o link dessa página na bio"],
  input:{k:"bio",label:"Sua bio final",ph:"Promessa / prova / CTA",multi:true}}
],treino:[["✏️","Revisar a bio","Promessa clara?"],["🔄","Trocar 1 produto do hub","Oferta da semana"],["🔍","Buscar seu nicho","Você aparece?"],["🗂️","Criar 1 destaque","Por categoria"]]},

{id:"c6",n:"Conteúdo que vende",ic:"🎬",when:"Semanas 2–4",build:"7 vídeos publicados",items:[
 {l:"c6a",n:"O vídeo em 4 blocos",cards:[
  ["t","0–3s · Gancho","O [[gancho]] faz parar de rolar: o problema, um resultado visual ou uma frase estranha. Ex.: “Esse negócio de R$ 39 salvou minha pia.”"],
  ["t","3–10s · Solução","Mostre o produto resolvendo, de perto, funcionando. Mostrar vale mais que descrever."],
  ["t","10–20s · Valor e preço","Por que vale: preço, comparação com o que a pessoa usa hoje, um detalhe que ninguém conta."],
  ["t","20–30s · CTA","Uma instrução só: “link na bio, botão ‘cozinha’”. E #publi na legenda."],
  ["ex",["Vídeo A","Começa com “Oi gente, tudo bem? Hoje vou mostrar…”","Perde 70% em 2s."],["Vídeo B","Abre com a pia entupida e o produto resolvendo.","Prende e chega no CTA."],"Os 3 primeiros segundos decidem se o resto existe."],
  ["k","Gancho, solução, valor, CTA — em menos de 30 segundos."],
  ["q","O que vai nos primeiros 3s?",["Saudação","O gancho"],1,"Sem gancho, ninguém vê o resto."],
  ["q","Quantas instruções no CTA?",["Uma","Três"],0,"Uma ação clara."]]},
 {l:"c6b",n:"Formatos e canais sem rosto",cards:[
  ["t","Formato pelo momento","• **Achadinho**: descoberta rápida, impulso\n• **Review**: quem já quer, mas tem dúvida\n• **Comparativo de preço**: quem vai comprar e quer o melhor\n• **Unboxing**: curiosidade e prova"],
  ["t","Sem aparecer","Canal *faceless* funciona: [[broll|B-roll]] de mãos e detalhes, texto na tela e narração — sua ou por voz sintética. Seja transparente: não finja ter testado o que não testou."],
  ["t","Teste os 3","Nas primeiras semanas, teste achadinho, review e comparativo. Os números dizem qual é o seu."],
  ["k","O formato acompanha a dúvida do comprador: descobrir, confiar ou comparar."],
  ["q","Pessoa já quer uma air fryer e está entre duas. Formato:",["Achadinho","Comparativo"],1,"Ela quer comparar."]]},
 {l:"c6c",n:"Ser encontrado",cards:[
  ["t","O algoritmo lê e escuta","TikTok e Reels indexam o que é **falado**, a **legenda** e o **texto na tela**. Diga a palavra-chave nos primeiros segundos: “organizador de geladeira”."],
  ["t","Legenda e hashtags","Legenda com a palavra-chave + 3 a 5 hashtags do nicho + 1 ampla. Hashtag demais não ajuda."],
  ["t","Consistência","Postar todo dia no mesmo tema treina o algoritmo a achar seu público. 7 vídeos em 7 dias é o primeiro teste."],
  ["k","Fale, escreva e legende a palavra que seu público digita."],
  ["q","Como ajudar o TikTok a entender o vídeo?",["Falar a palavra-chave","Usar 30 hashtags"],0,"Fala e texto na tela são indexados."]]},
 {m:"c6m1",n:"Escreva 3 roteiros",why:"Roteiro escrito vira vídeo em 10 minutos.",
  steps:["Escolha 3 produtos da lista","1 achadinho, 1 review, 1 comparativo","Escreva os 4 blocos de cada","Marque a palavra-chave falada"],
  input:{k:"roteiros",label:"Seus 3 roteiros (resumo)",ph:"Gancho / solução / valor / CTA",multi:true}},
 {m:"c6m2",n:"Publique o 1º vídeo",why:"O primeiro é o mais difícil. Depois vira rotina.",
  app:[["CapCut","https://www.capcut.com"]],
  steps:["Grave o roteiro mais fácil","Edite com legenda no CapCut","Texto do post com palavra-chave + #publi","Coloque o produto na sua página de links","Publique"],
  input:{k:"video1",label:"Link do 1º vídeo",ph:"https://www.tiktok.com/@seunicho/video/..."}},
 {m:"c6m3",n:"7 vídeos em 7 dias",why:"Uma semana de dados mostra o que funciona.",
  steps:["Dia 1 · achadinho","Dia 2 · review","Dia 3 · comparativo","Dia 4 · repita o formato que foi melhor","Dia 5 · mesmo formato, gancho novo","Dia 6 · produto mais barato da lista","Dia 7 · compare views e cliques por etiqueta"],
  input:{k:"melhor",label:"Qual vídeo foi melhor e por quê?",ph:"Formato, gancho, produto"}}
],treino:[["🎬","Postar 1 vídeo","Gancho nos 3s"],["🪝","Escrever 5 ganchos","Banco de ganchos"],["🎥","Gravar 5 B-rolls","De 1 produto"],["💬","Responder comentários","Todos do dia"],["👀","Analisar 3 virais","Do nicho"]]},

{id:"c7",n:"Copy e oferta",ic:"✍️",when:"Semana 3",build:"seu modelo de oferta",items:[
 {l:"c7a",n:"Gatilhos honestos",cards:[
  ["t","Ancoragem","Mostrar **De R$ 199 → Por R$ 129**. A [[ancora|âncora]] só vale se o De for real — confira o histórico."],
  ["t","Escassez e urgência","“Cupom acaba às 23h”, “últimas unidades”. Só use quando for verdade: mentira apaga a confiança do grupo."],
  ["t","Pertencimento","“Só para quem está no grupo”. Faz a pessoa ficar e ler suas ofertas."],
  ["t","O limite","[[falso|Falso desconto]] e comparação com outras lojas são proibidos. Não prometa mais do que está no anúncio."],
  ["ex",["Oferta honesta","“Menor preço em 60 dias (print do histórico). Cupom até 23h.”","Gera compra e confiança."],["Oferta inventada","“De R$ 999 por R$ 199!!!” — nunca custou R$ 999.","Uma venda hoje, grupo perdido amanhã."],"Gatilho amplifica a verdade. Não substitui."],
  ["k","Use âncora, prazo e exclusividade só quando forem verdadeiros."],
  ["q","O De está mais alto que o preço de 30 dias atrás. Você:",["Usa mesmo assim","Usa o preço real como âncora"],1,"Âncora falsa é falso desconto."]]},
 {l:"c7b",n:"Anatomia da oferta",cards:[
  ["t","A ordem","• Emoji + nome do produto\n• De / Por\n• Cupom e como aplicar\n• Link de produto\n• Frete e entrega\n• Validade\n• #publi"],
  ["t","Exemplo","🔥 **Mixer 3 em 1 Oster**\nDe R$ 219 → **R$ 149**\n🎟️ Cupom COZINHA10 no carrinho\n👉 link\n🚚 Full, chega amanhã\n⏰ até 23h · #publi"],
  ["t","Leitura em 3 segundos","Ninguém lê parágrafo em grupo. Uma informação por linha, preço em destaque."],
  ["k","Oferta boa se lê em 3 segundos: o quê, quanto, como e até quando."],
  ["q","O que falta? “Mixer R$ 149 👉 link”",["Nada","De/Por, entrega, validade e #publi"],1,"Contexto vende e #publi é obrigatório."]]},
 {m:"c7m",n:"Seu modelo de oferta",why:"Modelo pronto = oferta postada em 1 minuto.",
  steps:["Escreva o modelo com as 7 partes","Teste com 1 produto real","Confirme que o preço “De” é real (pesquise o histórico)","Salve no bloco de notas do celular"],
  input:{k:"copy",label:"Seu modelo",ph:"🔥 Produto / De→Por / cupom / link / entrega / validade / #publi",multi:true}}
],treino:[["✍️","Escrever 3 ofertas","Com o modelo"],["📉","Checar histórico","De 3 preços"],["🧪","Testar 2 headlines","Mesma oferta"],["🎟️","Caçar 1 cupom","Válido hoje"]]},

{id:"c8",n:"Sua comunidade",ic:"💬",when:"Semanas 3–4",build:"canal de ofertas no ar",items:[
 {l:"c8a",n:"Descoberta e retenção",cards:[
  ["t","Dois papéis","Vídeo é [[descoberta]]: traz gente nova. Grupo ou canal é [[retencao|retenção]]: quem já gosta de você recebe ofertas todo dia."],
  ["t","Por que reter","Seguidor vê 1 vídeo seu por semana, se o algoritmo deixar. Membro de grupo vê toda oferta. Lista própria não depende de algoritmo."],
  ["t","A regra do programa","WhatsApp e Telegram são **zona cinzenta**: só pagam se declarados e aprovados. Antes de abrir, declare e confirme com o suporte."],
  ["k","Redes trazem gente; o grupo transforma gente em comprador recorrente."],
  ["q","Abrir grupo de WhatsApp sem declarar no programa:",["Tudo bem","Venda pode não ser paga"],1,"Canal não declarado não paga."]]},
 {l:"c8b",n:"Grupo, comunidade ou canal",cards:[
  ["t","Grupo","Todos falam. Até **1.024** membros. Engaja, mas exige moderação constante."],
  ["t","Comunidade","Junta até **100 grupos** com um **grupo de avisos** que fala com todos, até **2.000 membros** no total (2026). Esconde o número dos membros e centraliza. Em 2023 eram 50 grupos e 5.000 nos avisos: os limites mudam, confira no app."],
  ["t","Canal","Só você posta, membros não se veem. Simples e sem bagunça; menos conversa."],
  ["t","Qual começar","Começo: **canal** ou grupo só de avisos — fácil de manter. Limites mudam: confira no app."],
  ["k","Comece pelo formato que você consegue manter limpo todos os dias."],
  ["q","Quer só postar ofertas, sem conversa paralela:",["Grupo aberto","Canal ou grupo só de avisos"],1,"Menos moderação."]]},
 {l:"c8c",n:"Cadência e consentimento",cards:[
  ["t","Quantas ofertas","De **5 a 12 por dia**. Menos esfria; mais vira ruído e as pessoas silenciam."],
  ["t","Quando","• Café da manhã: 07:30–08:30\n• Almoço: 11:45–13:15\n• Fim do expediente: 18:00–19:30\n• Corujão: 21:00–22:00"],
  ["t","LGPD","Só entra quem pediu: [[optin|opt-in]] claro no convite (“receber ofertas”). Explique como sair e respeite quem sai."],
  ["t","Saúde do número","Mensagem para quem não pediu gera denúncia; denúncia gera bloqueio. Nada de adicionar gente sem convite ou disparar para listas compradas."],
  ["k","Poucas ofertas boas, nos horários certos, só para quem pediu."],
  ["q","Comprar uma lista de 5 mil números para adicionar:",["Acelera","Fere LGPD e derruba o número"],1,"Sem consentimento = denúncia e bloqueio."]]},
 {m:"c8m",n:"Abra seu canal de ofertas",why:"Sua audiência própria começa aqui.",needs:"aprovado",
  app:[["Página do programa","https://www.mercadolivre.com.br/l/afiliados-home"],["WhatsApp Business","https://business.whatsapp.com"]],
  steps:["Declare o canal na **Página do programa** (botão acima)","Crie o canal ou grupo de avisos","Descrição: promessa + como sair","Coloque o convite no hub","Poste a 1ª oferta com o modelo"],
  input:{k:"grade",label:"Sua grade de horários",ph:"Ex.: 08h, 12h30, 18h30, 21h"}}
],treino:[["📣","Postar 5 ofertas","Nos horários da grade"],["🤝","Convidar pelo vídeo","CTA para o grupo"],["🧹","Revisar quem saiu","E por quê"],["🗳️","Fazer 1 enquete","O que querem ver"]]},

{id:"c9",n:"Chefão: Black Friday",ic:"👹",when:"até 27/11",boss:true,build:"plano de batalha da BF",items:[
 {l:"c9a",n:"O pico de demanda",cards:[
  ["t","Por que é o chefão","É a maior semana de vendas do ano. A procura sobe dias antes — quem já tem conteúdo e lista pronta colhe."],
  ["t","Antes vence","Quem começa na sexta disputa atenção com todo mundo. Quem aquece 2 semanas antes já está na cabeça do público."],
  ["t","Lista de desejos","Conteúdo “o que vale esperar a BF” gera seguidor e grupo antes da data."],
  ["k","Black Friday se ganha antes da sexta."],
  ["q","Quando começar a preparar?",["Na sexta","Semanas antes"],1,"A procura sobe antes."]]},
 {l:"c9b",n:"Desconto real x falso",cards:[
  ["t","O golpe clássico","Preço sobe em outubro e “cai” em novembro para o valor de sempre. É o [[falso|falso desconto]]."],
  ["t","Como provar","Compare com o preço de 30–60 dias atrás. Print do histórico vira conteúdo: “menor preço do ano, olha aqui”."],
  ["t","Seu ativo é confiança","Uma oferta falsa no grupo apaga meses de credibilidade. Na dúvida, não poste."],
  ["k","Só poste desconto que você consegue provar."],
  ["q","Produto “50% off” que custava isso mês passado:",["Posta","Não posta"],1,"Não é desconto."]]},
 {l:"c9c",n:"Plano de batalha",cards:[
  ["t","Antes","• Lista de 20 produtos com preço de referência\n• 5 roteiros prontos\n• Grupo aquecido com enquete do que querem"],
  ["t","Durante","• Cadência maior, sem virar spam\n• Confira preço e estoque antes de cada post\n• Etiqueta própria: **bf26**"],
  ["t","Depois","• Cyber Monday na segunda\n• Leia a etiqueta bf26: o que vendeu?\n• Lembre: devolução em até 60 dias pode tirar comissão"],
  ["k","Antes prepara, durante confere, depois mede."],
  ["q","Para medir só a BF, use:",["Etiqueta própria","As de sempre"],0,"Separa o resultado da campanha."]]},
 {m:"c9m1",n:"Lista de desejos da BF",why:"Com preço de referência anotado, você prova o desconto na hora.",
  steps:["Escolha 20 produtos","Anote o preço de hoje de cada","Marque os 5 mais pedidos","Crie a etiqueta bf26 no gerador de links do painel"],
  input:{k:"bf",label:"Seus 5 principais da BF",ph:"Produto — preço de referência",multi:true}},
 {m:"c9m2",n:"Agenda da semana BF",why:"Calendário fechado = sem improviso no dia.",
  steps:["Planeje 1 vídeo por dia até 27/11","Planeje a grade do grupo","Deixe 5 ofertas escritas","Marque a Cyber Monday (30/11)"],
  input:{k:"agendabf",label:"Sua agenda da semana BF",ph:"Seg: vídeo X · grupo 08h/12h/18h\nTer: ...",multi:true}}
],treino:[["📉","Anotar 5 preços","Referência BF"],["🎬","Vídeo lista de desejos","O que esperar"],["🗳️","Enquete no grupo","O que querem na BF"],["🏷️","Gerar links bf26","Dos principais"]]},

{id:"c10",n:"Medir e melhorar",ic:"📊",when:"Toda semana",build:"sua rotina de leitura",items:[
 {l:"c10a",n:"Os números que importam",cards:[
  ["t","No painel, por etiqueta","Cliques, vendas, [[conversao|conversão]], [[gmv|GMV]] direto x indireto, comissão aprovada x cancelada."],
  ["t","EPC compara tudo","[[epc|EPC]] = comissão ÷ cliques. Canal pequeno com EPC alto pode valer mais que canal grande."],
  ["t","No grupo","• [[ctr|CTR]] = cliques ÷ membros × 100\n• [[churn|Churn]] = saíram ÷ membros no início × 100\nChurn subindo = ofertas demais ou ruins."],
  ["ex",["TikTok","2.000 cliques, R$ 80.","EPC R$ 0,04."],["Grupo","300 cliques, R$ 60.","EPC R$ 0,20 — 5× melhor."],"Volume engana. EPC mostra onde investir tempo."],
  ["k","Compare canais por ganho por clique, não por número de cliques."],
  ["q","R$ 50 em 1.000 cliques. EPC?",["R$ 0,05","R$ 0,50"],0,"50 ÷ 1.000."],
  ["q","Grupo de 500, saíram 50 no mês. Churn?",["10%","50%"],0,"50 ÷ 500 × 100."]]},
 {l:"c10b",n:"Decidir com dados",cards:[
  ["t","Uma coisa por vez","[[ab|Teste A/B]]: mude só o gancho, ou só o horário, ou só o formato. Mudou tudo, não sabe o que funcionou."],
  ["t","Espere o dado","7 dias ou ~100 cliques antes de decidir. Um dia ruim não é tendência."],
  ["t","Dobre e corte","Ranking semanal: dobre o top 3 de produtos e formatos, corte os 3 piores."],
  ["k","Teste uma variável, espere dados, dobre o que vende e corte o resto."],
  ["q","Trocou gancho e horário juntos e vendeu mais. Por quê?",["O gancho","Não dá pra saber"],1,"Duas variáveis misturadas."]]},
 {m:"c10m",n:"Primeira leitura semanal",why:"Essa rotina de 15 minutos é o que separa hobby de operação.",
  app:[["Painel","https://www.mercadolivre.com.br/l/afiliados-home"],["Google Sheets","https://sheets.google.com"]],
  steps:["{url:https://www.mercadolivre.com.br/l/afiliados-home|Abra o painel do programa} e vá em Métricas","Anote cliques, vendas e ganhos por etiqueta","Calcule o EPC (ganhos ÷ cliques) de cada etiqueta","Faça o ranking de produtos","Escolha 1 teste para a semana"],
  input:{k:"aprendizado",label:"O que você aprendeu e o que vai testar",ph:"Ex.: review vende 2×; testar gancho com preço",multi:true}}
],treino:[["📊","Olhar o painel","5 minutos"],["🧪","Rodar 1 teste A/B","Uma variável"],["🏆","Ranking de produtos","Top 3 e piores"],["📉","Calcular churn","Do grupo"]]},

{id:"c11",n:"Escalar",ic:"🚀",when:"Meses 2–3",build:"seu plano de escala",items:[
 {l:"c11a",n:"Tráfego pago seguro",cards:[
  ["t","Onde pode","Meta, TikTok e Pinterest Ads pela conta cadastrada, sem a marca Mercado Livre. **Google não.**"],
  ["t","Dois ROAS","• **ROAS de GMV** = GMV ÷ [[adspent|Ad Spent]]: o que o relatório mostra\n• **ROAS de comissão** = comissão ÷ Ad Spent: o que entra no bolso\nUm vira o outro: ROAS de comissão = ROAS de GMV × comissão."],
  ["t","ROAS de equilíbrio","A mídia se paga quando o ROAS de comissão chega a **1**. Em GMV, isso é 1 ÷ comissão. A 16%: **6,25**. A 5%: **20**. Abaixo disso, você paga para vender."],
  ["t","CPC máximo","[[cpc|CPC]] máx = ticket × comissão × conversão. R$ 120 × 16% × 2% = **R$ 0,38**. Com página ou grupo no meio, multiplique também pela conversão dessa etapa: × 50% = **R$ 0,19**. CPC de varejo no Meta fica entre R$ 0,50 e R$ 1,50."],
  ["t","Mídia paga não é lucro","ROAS só olha anúncio. Lucro desconta também cancelamentos, tributos da Meta, ferramentas e mensagens: isso é o [[roi|ROI]]. Detalhes na habilidade Finanças do negócio."],
  ["t","Caixa travado","O anúncio cobra na hora; a comissão cai em 3–4 meses. Comece com R$ 300 de teste e só no criativo que já vendeu no orgânico."],
  ["k","Pago só amplifica o que já vende — e só se o ROAS passar de 1 ÷ comissão."],
  ["q","Comissão 12%. ROAS de GMV mínimo?",["8,33","1,2"],0,"1 ÷ 0,12."],
  ["q","GMV R$ 5.000, Ad Spent R$ 500, comissão 10%. ROAS de comissão?",["10","1"],1,"Comissão R$ 500 ÷ R$ 500. A mídia só empatou."],
  ["q","Quando ligar anúncio?",["No dia 1","Com criativo validado no orgânico"],1,"Pago amplifica, não descobre."]]},
 {l:"c11b",n:"Automatizar com critério",cards:[
  ["t","O que dá para automatizar","• Gerar links em lote pela API oficial\n• Monitorar preço e avisar quando cair\n• Formatar a oferta no seu modelo"],
  ["t","API, não robô","A API do Mercado Livre exige app registrado no portal de desenvolvedores e login **OAuth 2.0** (o token expira e precisa ser renovado). Robô que copia páginas (*scraping*) quebra a cada mudança no site e pode ferir os termos: prefira a API."],
  ["t","O que não automatizar","Disparo para quem não pediu, post sem conferir preço e volume que vira spam. A curadoria é o seu valor."],
  ["k","Automatize o trabalho braçal, nunca a curadoria."],
  ["q","Bot posta 40 ofertas/dia sem revisão:",["Escala","Vira spam e derruba o churn"],1,"Volume sem curadoria afasta."]]},
 {l:"c11c",n:"Formalizar",cards:[
  ["t","Começo: pessoa física","Comissão paga por empresa brasileira entra como rendimento de PJ na declaração anual."],
  ["t","Isenção 2026","Lei 15.270/2025: isenta renda mensal total até R$ 5 mil, com redução até R$ 7.350. Comissão **soma** ao salário."],
  ["t","CNPJ","[[mei|MEI]] não serve. Quando a renda subir de faixa, o caminho costuma ser ME no Simples. Valide com contador."],
  ["k","Comece como pessoa física e formalize quando a soma da renda pedir — com contador."],
  ["q","Afiliado pode ser MEI?",["Sim","Não"],1,"Atividade não permitida no MEI."]]},
 {m:"c11m",n:"Seu plano de escala",why:"Escalar sem plano é queimar caixa.",
  steps:["Escolha 1 alavanca: pago, automação ou 2º canal","Defina verba ou horas por semana","Defina a métrica de corte","Cheque sua faixa de IR em {go:habil|Habilidades → Impostos}"],
  input:{k:"escala",label:"Seu plano",ph:"Alavanca / verba / métrica de corte",multi:true}}
],treino:[["💰","Calcular ROAS mín.","Da sua categoria"],["🤖","Mapear 1 automação","Trabalho braçal"],["🧾","Somar renda do mês","Salário + comissões"],["📈","Revisar 1 criativo","Candidato a anúncio"]]}
];

var LEVELS=[[0,"Novato","Acabou de chegar"],[120,"Aprendiz","Entendeu as regras"],[300,"Caçador de Achados","Nicho e produtos mapeados"],[550,"Curador","Vitrine no ar"],[850,"Criador","Conteúdo em rotina"],[1250,"Afiliado Pro","Comunidade própria"],[1700,"Mestre das Ofertas","Domina datas e campanhas"],[2250,"Estrategista","Opera por dados"],[2900,"Lenda do Marketplace","Renda previsível e escalada"]];
var MILESTONES=[["m1","🔗","1º link compartilhado","Postou link real",40],["m2","👆","1º clique","Apareceu no painel",40],["m3","💸","1ª venda","Primeira comissão",150],["m4","👥","100 no grupo","Audiência própria",100],["m5","🎬","Vídeo 10k views","Primeiro que estourou",120],["m6","💰","R$ 100 em comissão","Acumulado",150],["m7","🏦","1º saque","Dinheiro na conta",100],["m8","🚀","R$ 1.000 / mês","Meta final",300],["m9","🧑‍🤝‍🧑","1.000 no grupo","Comunidade grande",200],["m10","🤖","1ª automação no ar","Rodando sozinha",120]];

/* HABILIDADES (side quests) — cada uma aprofunda um tema da trilha e soma poder rumo à meta final.
 unlock: nº de capítulos concluídos para liberar. apps: [nome, para quê, url]. lv: 3 níveis {n, cards, task}
*/
var SKILLS=[
{id:"s_imp",ic:"🧾",n:"Impostos e formalização",tag:"Proteção",unlock:1,color:["#6b7a8f","#4d5a6b"],
 apps:[["Meu Imposto de Renda","Declaração anual","https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda"],["Mercado Pago","Informe de rendimentos","https://www.mercadopago.com.br"]],
 lv:[
 {n:"Como a comissão é tributada",cards:[
  ["t","Pessoa física","No começo você recebe no CPF. Comissão paga por empresa brasileira entra como rendimento recebido de PJ na declaração anual — não vai para o carnê-leão."],
  ["t","Já vem com tributo?","Os termos dizem que o valor pago já inclui tributos; pode haver retenção de IR quando a lei exigir. Guarde os comprovantes do Mercado Pago."],
  ["q","Onde a comissão aparece no IR da pessoa física?",["Carnê-leão mensal","Rendimentos recebidos de PJ, na declaração anual"],1,"Pagadora é empresa brasileira."]],
  task:{n:"Separe seus comprovantes",steps:["Crie uma pasta “Afiliado 2026”","Salve os extratos de comissão do Mercado Pago","Anote o total recebido por mês"]}},
 {n:"Isenção 2026 e faixas",cards:[
  ["t","A regra nova","Lei 15.270/2025: renda mensal total até **R$ 5 mil** fica isenta, com redução de imposto até **R$ 7.350**."],
  ["t","Soma tudo","Comissão soma com salário CLT e outras rendas. É a **soma** que define a faixa — não a comissão sozinha."],
  ["ex",["Salário R$ 3.500","+ R$ 800 de comissão = R$ 4.300.","Dentro da isenção."],["Salário R$ 6.500","+ R$ 800 = R$ 7.300.","Na faixa de redução — imposto parcial."],"A mesma comissão pesa diferente para cada pessoa."],
  ["q","Comissão de R$ 1.000 é isenta?",["Sempre","Depende da soma com suas outras rendas"],1,"A faixa é da renda total."]],
  task:{n:"Calcule sua faixa",steps:["Some salário + comissões médias do mês","Compare com R$ 5 mil e R$ 7.350","Anote quanto de comissão cabe antes de mudar de faixa"],input:{k:"faixa",label:"Sua margem antes da próxima faixa",ph:"Ex.: R$ 900/mês"}}},
 {n:"Quando abrir CNPJ",cards:[
  ["t","MEI não","Marketing de afiliado (CNAE 7490-1/04 ou 7319-0/03) não é permitido no [[mei|MEI]]."],
  ["t","ME no Simples","Quando comissões + salário passam da faixa de 27,5% do IRPF, ME no Simples Nacional tende a sair mais barato. Custa contador + DAS mensal."],
  ["t","Com contador","Alíquota, CNAE e momento certo dependem do seu caso. Não abra CNPJ sem conversar com um contador."],
  ["q","Sinal para avaliar CNPJ:",["Primeira venda","Renda total chegando na faixa de 27,5%"],1,"Antes disso, PF costuma compensar."]],
  task:{n:"Prepare a conversa com o contador",steps:["Liste renda média de 3 meses","Anote CNAEs citados","Pesquise 2 contadores online","Agende uma conversa"]}}
 ]},

{id:"s_vid",ic:"🎬",n:"Edição de vídeo",tag:"Conteúdo",unlock:4,color:["#ef4b6c","#c42f50"],
 apps:[["CapCut","Edição, legenda automática, cortes","https://www.capcut.com"],["Câmera do celular","Gravar em 1080p vertical",""]],
 lv:[
 {n:"Corte e ritmo",cards:[
  ["t","Corte seco","Tire respirações, “ééé” e pausas. Vídeo de achadinho troca de imagem a cada 1–2 segundos."],
  ["t","Legenda sempre","Muita gente assiste sem som. Use a legenda automática do CapCut e revise palavras do produto."],
  ["t","Formato","Vertical 9:16, 1080×1920. Deixe o produto no centro — as bordas ficam cobertas pelos botões do app."],
  ["q","Vídeo de 40s com pausas. Primeira edição:",["Música alta","Cortar pausas e respirações"],1,"Ritmo segura a atenção."]],
  task:{n:"Reedite um vídeo",steps:["Pegue um vídeo seu","Corte todas as pausas","Adicione legenda automática","Compare o tempo antes e depois"]}},
 {n:"B-roll e canal sem rosto",cards:[
  ["t","O que gravar","[[broll|B-roll]]: produto na mão, detalhe de perto, antes/depois, embalagem, uso real. 5 tomadas de 3s bastam para 1 vídeo."],
  ["t","Narração","Sua voz ou voz sintética (texto para fala do CapCut). Fale a palavra-chave nos primeiros segundos."],
  ["t","Transparência","Faceless não é anônimo enganoso: só diga “testei” se testou. Imagem do vendedor? Avise que é imagem do anúncio."],
  ["q","Vídeo só com fotos do anúncio narrado “testei e amei”:",["Ok","Enganoso"],1,"Não afirme teste que não fez."]],
  task:{n:"Faça um vídeo sem rosto",steps:["Grave 5 B-rolls de 1 produto","Escreva narração com os 4 blocos","Grave sua voz ou use texto para fala do CapCut","Monte e publique"]}},
 {n:"Texto na tela que vende",cards:[
  ["t","Gancho escrito","A frase do gancho também aparece escrita nos 3 primeiros segundos, grande, no topo."],
  ["t","SEO no vídeo","O texto na tela é lido pelo algoritmo. Use a palavra que o público busca: “organizador de geladeira”, não “achadinho top”."],
  ["t","Preço visível","No bloco de valor, preço grande e De/Por quando for real."],
  ["q","Texto na tela ajuda o algoritmo a:",["Entender o tema do vídeo","Aumentar a comissão"],0,"É indexado como fala e legenda."]],
  task:{n:"Padronize seus textos",steps:["Crie um modelo de texto no CapCut","Fonte e cor fixas","Gancho no topo, preço no meio","Use em 3 vídeos"]}}
 ]},

{id:"s_des",ic:"🎨",n:"Design de oferta",tag:"Conteúdo",unlock:3,color:["#a560f2","#7c3dc7"],
 apps:[["Canva","Cards, capas e identidade","https://www.canva.com"]],
 lv:[
 {n:"Card de oferta",cards:[
  ["t","Hierarquia","1º o produto (foto grande), 2º o preço Por, 3º o De riscado, 4º o selo (Full, cupom)."],
  ["t","Leitura no celular","Card quadrado 1080×1080 ou vertical 1080×1350. Preço legível no tamanho de miniatura."],
  ["q","O que deve ser mais visível?",["Seu logo","Produto e preço"],1,"É o que faz clicar."]],
  task:{n:"Crie seu modelo de card",steps:["Abra Canva → post quadrado","Foto, Por grande, De riscado, selo","Salve como modelo","Use em 1 oferta"]}},
 {n:"Capa e miniatura",cards:[
  ["t","Capa para o perfil","No grid do Instagram e no TikTok, a capa é a vitrine. 3–4 palavras grandes + produto."],
  ["t","Consistência","Mesma fonte e posição em todas as capas: o perfil parece organizado e profissional."],
  ["q","Capa ideal tem:",["Parágrafo explicando","3–4 palavras e o produto"],1,"Lida em 1 segundo."]],
  task:{n:"Faça 3 capas",steps:["Crie modelo de capa 1080×1920","Faça 3 capas","Aplique em 3 vídeos"]}},
 {n:"Identidade visual",cards:[
  ["t","Kit mínimo","2 cores, 1 fonte de título, 1 de texto, 1 logo simples. Salve no Kit de marca do Canva."],
  ["t","Regra de marca","Não use logo, cores oficiais ou selos do Mercado Livre como se fossem seus — é proibido."],
  ["q","Usar o logo do Mercado Livre no seu card:",["Pode","Proibido"],1,"Uso de marca é vedado."]],
  task:{n:"Monte sua identidade",steps:["Escolha 2 cores","Escolha 2 fontes","Crie um logo de texto","Salve tudo como kit"],input:{k:"marca",label:"Cores e fontes",ph:"#1fb57a, #222 / Nunito"}}}
 ]},

{id:"s_cop",ic:"✍️",n:"Copywriting",tag:"Conversão",unlock:5,color:["#ff9600","#c46f00"],
 apps:[["Bloco de notas","Banco de ganchos e modelos",""],["Histórico de preço","Comprovar o De","https://www.mercadolivre.com.br"]],
 lv:[
 {n:"Banco de ganchos",cards:[
  ["t","5 tipos que funcionam","• Problema: “Sua pia vive entupida?”\n• Resultado: “Olha como ficou”\n• Preço: “Isso custa R$ 29”\n• Curiosidade: “Ninguém fala disso”\n• Erro: “Pare de comprar X”"],
  ["t","Banco","Anote todo gancho bom que ver. Com 50 no banco, você nunca trava."],
  ["q","“Isso custa R$ 29 e substitui 3 coisas” é gancho de:",["Preço","Erro"],0,"Preço baixo + valor."]],
  task:{n:"Comece seu banco",steps:["Escreva 2 ganchos de cada tipo","Salve no bloco de notas","Use 1 hoje"],input:{k:"ganchos",label:"Seus 3 melhores ganchos",ph:"1 por linha",multi:true}}},
 {n:"Gatilhos na medida",cards:[
  ["t","Ancoragem","De/Por com o De real. Print do histórico vira prova."],
  ["t","Escassez e urgência","Prazo de cupom e estoque baixo — só se forem reais e verificados no momento do post."],
  ["t","Pertencimento","“Primeiro no grupo”, “só pra quem está aqui”. Reforça por que ficar."],
  ["q","Escassez inventada no grupo gera:",["Mais vendas sempre","Perda de confiança e saídas"],1,"Credibilidade é o ativo."]],
  task:{n:"Reescreva 3 ofertas",steps:["Pegue 3 ofertas antigas","Adicione 1 gatilho real em cada","Confira se é verdade","Poste a melhor"]}},
 {n:"Teste de headline",cards:[
  ["t","A primeira linha manda","Em grupo, só a 1ª linha aparece na notificação. Ela decide se abrem."],
  ["t","Teste","Mesma oferta, 2 headlines em dias diferentes, mesma hora. Compare cliques na etiqueta."],
  ["q","O que testar primeiro?",["A headline","A cor do emoji"],0,"Maior impacto no clique."]],
  task:{n:"Rode 1 teste A/B",steps:["Escreva 2 headlines para o mesmo produto","Poste em dias diferentes, mesmo horário","Compare cliques","Anote a vencedora"]}}
 ]},

{id:"s_seo",ic:"🔎",n:"Descoberta e SEO social",tag:"Alcance",unlock:4,color:["#2f8cf5","#1f6cc4"],
 apps:[["TikTok","Busca e sugestões","https://www.tiktok.com"],["Google Trends","Interesse ao longo do tempo","https://trends.google.com.br"],["Linktree/Beacons","Hub de links","https://linktr.ee"]],
 lv:[
 {n:"Palavras que o público digita",cards:[
  ["t","Pesquise como cliente","Digite o tema na busca do TikTok e veja o autocompletar. Essas são as palavras reais."],
  ["t","Onde usar","Nome do perfil, bio, fala do vídeo, texto na tela e legenda."],
  ["q","Melhor fonte de palavra-chave:",["O autocompletar da busca","Seu palpite"],0,"É o que as pessoas digitam."]],
  task:{n:"Mapeie 10 palavras",steps:["Busque o nicho no TikTok","Anote 10 sugestões do autocompletar","Confira 3 no Google Trends"],input:{k:"palavras",label:"Suas 10 palavras",ph:"1 por linha",multi:true}}},
 {n:"Hashtags e legenda",cards:[
  ["t","Mistura","3–5 hashtags do nicho + 1 ampla + #publi. Hashtag gigante sozinha afoga seu vídeo."],
  ["t","Hashtag da marca","Hashtags institucionais (como #mercadolivre) até ajudam a ser achado, mas o post não pode parecer canal oficial nem usar logo. Na dúvida, use a do nicho."],
  ["t","Legenda","Primeira frase com a palavra-chave. Pergunta no fim gera comentário — e comentário gera alcance."],
  ["q","Quantas hashtags?",["3 a 5 de nicho + 1 ampla","30"],0,"Relevância > quantidade."]],
  task:{n:"Crie 3 conjuntos de hashtags",steps:["Um por tipo de conteúdo","Teste cada um em 1 vídeo","Compare alcance"]}},
 {n:"Hub que converte",cards:[
  ["t","Ordem do hub","Oferta da semana no topo, categorias no meio, botão do grupo fixo."],
  ["t","Etiqueta do hub","Links do hub com etiqueta própria (ex.: hub-bio). Assim você sabe quanto a bio vende."],
  ["q","Para medir quanto o hub vende:",["Etiqueta própria","Contar visitas"],0,"Etiqueta separa no painel."]],
  task:{n:"Otimize o hub",steps:["Reordene: oferta da semana no topo, categorias no meio","Troque links para etiqueta hub-bio","Adicione botão do grupo","Revise toda segunda"]}}
 ]},

{id:"s_com",ic:"💬",n:"Comunidade no WhatsApp",tag:"Retenção",unlock:7,color:["#16b39a","#0d8a76"],
 apps:[["WhatsApp Business","Canal, comunidade e etiquetas","https://business.whatsapp.com"],["Painel de afiliado","Declarar o canal","https://www.mercadolivre.com.br/l/afiliados-home"]],
 lv:[
 {n:"Convite com consentimento",cards:[
  ["t","Opt-in claro","Convite diz o que a pessoa vai receber e quantas vezes: “até 8 ofertas por dia de cozinha”."],
  ["t","Saída fácil","Descrição explica como sair. Quem sai fácil não denuncia."],
  ["t","Isca honesta","“Alerta de menor preço” e “cupons do dia” atraem — desde que você entregue isso."],
  ["q","Convite ideal:",["“Entra aí!”","“Ofertas de cozinha, até 8/dia. Sai quando quiser.”"],1,"Expectativa clara."]],
  task:{n:"Escreva o convite",steps:["Diga o que, quanto e como sair","Coloque no hub","Chame no CTA de 1 vídeo"],input:{k:"convite",label:"Seu texto de convite",ph:"O que recebe / frequência / como sair",multi:true}}},
 {n:"Organização e etiquetas",cards:[
  ["t","Funil simples","Quadro (Kanban): Entrada → atendimento (dúvidas no privado) → interesse → recorrente. No WhatsApp Business, use etiquetas: **interessado-tech**, **comprador**."],
  ["t","Enquete semanal","Pergunte o que querem na semana. Você busca o que já tem demanda."],
  ["q","Para que serve a enquete?",["Enfeitar","Saber o que buscar e postar"],1,"Demanda declarada."]],
  task:{n:"Rode a 1ª enquete",steps:["Crie enquete com 4 categorias","Deixe 24h","Poste ofertas da vencedora"]}},
 {n:"Saúde do grupo",cards:[
  ["t","Churn","Saídas ÷ membros no início × 100. Acompanhe por semana."],
  ["t","Sinais de alerta","Churn subindo, CTR caindo e denúncias: oferta demais, fora do nicho ou falsa. Reduza e volte à curadoria."],
  ["t","Venda cruzada","Comprou air fryer? Depois ofereça forma de silicone. Complementar aumenta o valor de cada membro."],
  ["q","CTR caiu e churn subiu. Primeira ação:",["Postar mais","Postar menos e melhor"],1,"Ruído afasta."]],
  task:{n:"Faça o check-up",steps:["Calcule churn da semana","Calcule CTR médio","Corte 2 horários fracos","Planeje 1 venda cruzada"]}},
 {n:"Número saudável e API oficial",cards:[
  ["t","Número só do canal","Use um número separado do pessoal. Se for bloqueado, você não perde seus contatos."],
  ["t","Aquecimento","Número novo começa devagar: conversas reais, poucos grupos, volume subindo aos poucos por no mínimo **2 semanas** (o ideal citado chega a 30 dias). É prática de mercado: a Meta não publica um cronograma, mas reduz bloqueio."],
  ["t","Termômetro","Bloqueio e denúncia altos derrubam o número. Meta: menos de **1%** de quem recebe denunciando ou bloqueando. Subiu? Corte volume e reveja o opt-in."],
  ["t","API oficial","A WhatsApp Cloud API (da Meta) cobra por mensagem entregue. No Brasil, desde out/2026: **marketing ~R$ 0,32** e **utilidade ~R$ 0,035**. Respostas de atendimento: 1.000 grátis por mês, depois ~R$ 0,035 cada. Para falar com quem não te escreveu nas últimas 24h, só com [[template|template]] aprovado."],
  ["t","Duas janelas de 24h","A janela de atendimento do WhatsApp (24h após a última mensagem do cliente) **não é** a janela de 24h do Mercado Livre (clique → compra). Nomes iguais, regras diferentes."],
  ["t","Multiatendimento","Kommo e Chatwoot juntam o atendimento num painel e se ligam à API oficial. Ferramentas que simulam o WhatsApp Web (caso do Z-API) são não oficiais: mais baratas, mas com risco de banimento."],
  ["k","Número separado, crescimento lento, denúncia abaixo de 1% e API oficial quando automatizar."],
  ["q","Template de marketing para 1.000 pessoas custa perto de:",["R$ 3,50","R$ 320"],1,"~R$ 0,32 × 1.000. Em grupo, o envio não tem esse custo."],
  ["q","Cliente pergunta às 10h. Até quando responde livre, sem template?",["Até 10h do dia seguinte","Só na hora"],0,"Janela de atendimento de 24h."]],
  task:{n:"Proteja o número",steps:["Separe o número do canal","Anote denúncias e saídas da semana","Defina seu volume máximo por dia","Decida: app comum ou API oficial"]}}
 ]},

{id:"s_cap",ic:"🧲",n:"Captação",tag:"Aquisição",unlock:5,color:["#0ea5e9","#0369a1"],
 apps:[["Hub de links","Linktree, Beacons ou página própria",""],["WhatsApp Business","Grupo ou canal de destino","https://business.whatsapp.com"],["Meta Ads Manager","Click-to-WhatsApp","https://adsmanager.facebook.com"]],
 lv:[
 {n:"Iscas e página de captura",cards:[
  ["t","Isca","Motivo concreto para entrar: **alerta de erro de preço**, **cupons do dia** ou lista curada (“10 achados de cozinha até R$ 50”). Só prometa o que vai entregar."],
  ["t","Página de captura","Acima da dobra, sem rolar: título direto (o que recebe), prova social (membros, prints de ofertas reais) e **um** botão para o grupo. Nada de menu."],
  ["t","Rápida ou perdida","Carregar em menos de **1,5 s**: imagens em WebP, sem scripts pesados, sem vídeo automático. Cada segundo a mais derruba conversão."],
  ["t","Duas metas","• Visita → clique no botão: acima de **50%**\n• Clique → entrou no grupo: acima de **80%**\nAbaixo disso, o problema é a página ou o convite."],
  ["t","Limite das regras","A página leva para o **seu grupo**, nunca esconde ou redireciona o link de afiliado. E Google Ads segue proibido, com ou sem página."],
  ["k","Isca honesta, página rápida com um botão, metas de 50% e 80%."],
  ["q","500 visitas, 150 cliques no botão. Bateu a meta?",["Sim","Não: 30%, meta é 50%"],1,"150 ÷ 500 = 30%."],
  ["q","A página pode redirecionar direto para o link de afiliado?",["Pode","Não: redirecionar o link é proibido"],1,"Página leva ao grupo."]],
  task:{n:"Desenhe sua página",steps:["Escolha 1 isca","Escreva título + prova + botão","Monte no hub ou página","Teste a velocidade no celular"],input:{k:"isca",label:"Sua isca e título",ph:"Isca / título da página",multi:true}}},
 {n:"Rotador e grupos cheios",cards:[
  ["t","O problema","Grupo lota em **1.024**. Link de convite antigo no vídeo de ontem passa a dar erro e você perde quem chega."],
  ["t","Rotador","Um [[rotador|link fixo]] que manda cada pessoa para o grupo com vaga. Você troca o destino quando um enche; vídeos antigos continuam funcionando."],
  ["t","Só convite","O rotador gira **convites de grupo**. O link de afiliado nunca passa por ele: link de produto vai como sai do painel."],
  ["t","Alternativa","Comunidade ou canal crescem mais sem lotar. Mesmo assim, use um link fixo seu (no hub) e mude o destino por trás."],
  ["k","Divulgue um link fixo seu; troque o grupo por trás quando lotar."],
  ["q","O rotador pode girar links de afiliado?",["Pode","Não, só convites de grupo"],1,"Link de afiliado não pode ser redirecionado."]],
  task:{n:"Prepare o rotador",steps:["Crie o grupo 2 antes do 1 lotar","Defina 1 link fixo no hub","Anote a regra de troca (ex.: 950 membros)"]}},
 {n:"Anúncio para o WhatsApp",cards:[
  ["t","Click-to-WhatsApp","Anúncio da Meta com botão que abre conversa com você ([[ctwa|CTWA]]). A pessoa escreve primeiro, você manda o convite do grupo."],
  ["t","Janela grátis","Na API oficial, conversa aberta por esse anúncio dá **72h** de mensagens sem custo por mensagem. No app comum, não há cobrança por mensagem."],
  ["t","Conta de entrada","Custo por conversa = Ad Spent ÷ conversas. [[cac|CAC]] do membro = Ad Spent ÷ quem entrou no grupo. Compare o CAC com quanto um membro rende (LTV)."],
  ["t","Regras","Conta declarada no programa, sem marca Mercado Livre no anúncio, canal de WhatsApp declarado e confirmado com o suporte."],
  ["k","Anúncio traz a conversa; o grupo transforma conversa em receita recorrente."],
  ["q","R$ 300 de anúncio, 200 conversas, 150 entraram. CAC do membro?",["R$ 1,50","R$ 2,00"],1,"300 ÷ 150."]],
  task:{n:"Desenhe a campanha",steps:["Escolha 1 criativo que já vendeu","Escreva a 1ª resposta com o convite","Defina verba de teste","Defina o CAC máximo"],input:{k:"cacmax",label:"Seu CAC máximo por membro",ph:"R$ 0,00"}}}
 ]},

{id:"s_fin",ic:"📈",n:"Finanças do negócio",tag:"Gestão",unlock:3,color:["#c2410c","#9a3412"],
 apps:[["Google Sheets","Planilha de resultado mensal","https://sheets.google.com"],["Simulador","ROAS, ROI e lucro","#sim"]],
 lv:[
 {n:"Os dois ROAS",cards:[
  ["t","ROAS de GMV","GMV ÷ [[adspent|Ad Spent]]. É o que o relatório de mídia mostra e serve para comparar campanhas, públicos e anúncios."],
  ["t","ROAS de comissão","Comissão ÷ Ad Spent. É o que de fato volta para você. ROAS de comissão = ROAS de GMV × % de comissão."],
  ["ex",["Visão do relatório","GMV R$ 6.000, Ad Spent R$ 500.","ROAS de GMV **12**. Parece ótimo."],["Visão do bolso","Comissão 10% = R$ 600; 10% cancela = R$ 540; Meta +12% = R$ 560 de custo.","ROAS líquido **0,96**. Prejuízo."],"Use o de GMV para comparar; decida pelo de comissão líquida."],
  ["t","Mínimos","ROAS de comissão líquida ≥ 1 só paga a mídia. Para pagar o resto do negócio, precisa de folga acima disso."],
  ["k","ROAS de GMV compara campanhas; ROAS de comissão líquida diz se a mídia se paga."],
  ["q","ROAS de GMV 15 com comissão de 5%. ROAS de comissão?",["0,75","15"],0,"15 × 0,05. Paga menos do que custa."],
  ["q","Para decidir se continua a campanha, olhe:",["ROAS de GMV","ROAS de comissão líquida"],1,"É o que entra."]],
  task:{n:"Calcule seus dois ROAS",steps:["Pegue GMV, comissão e Ad Spent do mês","Calcule ROAS de GMV","Calcule ROAS de comissão líquida","Some 12% de tributos da Meta ao Ad Spent (o {go:sim|Simulador →} já faz)"],input:{k:"roas2",label:"Seus dois ROAS",ph:"GMV: 0,0 · comissão líquida: 0,0"}}},
 {n:"Custos e aquisição",cards:[
  ["t","Variáveis","Sobem com o volume: Ad Spent + ~12% de tributos da Meta, mensagens da API (marketing ~R$ 0,32 cada), criativos pagos."],
  ["t","Fixos","Todo mês, vendendo ou não: ferramentas (automação, servidor, hub, editor), número/chip, contador."],
  ["t","Seu tempo","Horas por semana × quanto vale sua hora. Se o lucro não paga o tempo, é hobby caro."],
  ["t","CAC","[[cac|CAC]] = gasto de captação ÷ novos membros. R$ 400 de anúncio trouxe 200 membros: **R$ 2** por membro."],
  ["t","Investimento x Ad Spent","No relatório: **Investimento** = tudo que saiu no período; **Ad Spent** = só mídia. ROAS usa Ad Spent; ROI usa Investimento."],
  ["k","Custo real = variáveis + fixos + seu tempo. Ad Spent é só uma parte."],
  ["q","R$ 600 em anúncio trouxe 240 membros. CAC?",["R$ 2,50","R$ 0,40"],0,"600 ÷ 240."],
  ["q","Ferramenta de R$ 90/mês é custo:",["Variável","Fixo"],1,"Paga vendendo ou não."]],
  task:{n:"Liste seus custos",steps:["Liste os custos fixos do mês","Liste os variáveis","Estime suas horas por semana","Some o investimento total"],input:{k:"custos",label:"Seus custos do mês",ph:"Fixos / variáveis / horas / total",multi:true}}},
 {n:"ROI, LTV e payback",cards:[
  ["t","ROI","[[roi|ROI]] = (comissão líquida − investimento) ÷ investimento."],
  ["ex",["Mês com anúncio","Comissão líquida R$ 1.620. Investimento: Ad Spent 600 + tributos 72 + ferramentas 150 + mensagens 78 = R$ 900.","ROI **80%** · lucro R$ 720."],["Mesmo mês, sem olhar custos","Comissão R$ 1.800 ÷ Ad Spent R$ 600.","“ROAS 3” esconde R$ 480 entre cancelamentos e custos."],"ROI fecha a conta da empresa; ROAS fecha só a da mídia."],
  ["t","LTV do membro","[[ltv|LTV]] = comissão líquida por membro/mês × meses que fica (≈ 1 ÷ churn). R$ 0,90/mês com churn de 10% = 10 meses = **R$ 9**."],
  ["t","LTV ÷ CAC","Acima de **3** é saudável. LTV R$ 9 e CAC R$ 2 = 4,5. Abaixo de 1, cada membro novo dá prejuízo."],
  ["t","Payback e caixa","CAC R$ 2 ÷ R$ 0,90/mês ≈ 2 meses. Como a comissão cai 3–4 meses depois, o caixa só volta perto do **5º mês**. Escale só o que o caixa aguenta."],
  ["k","Decida por ROI e LTV ÷ CAC; planeje o caixa pelo payback com atraso."],
  ["q","Comissão líquida R$ 1.200, investimento R$ 800. ROI?",["50%","150%"],0,"(1.200 − 800) ÷ 800."],
  ["q","LTV R$ 6, CAC R$ 4. Escalar?",["Sim, com folga","Com cuidado: 1,5 está abaixo de 3"],1,"Pouca margem para erro."]],
  task:{n:"Feche o mês",steps:["Some comissão líquida (aprovada − cancelada)","Some o investimento total","Calcule ROI e lucro (confira no {go:sim|Simulador →})","Calcule LTV ÷ CAC se tiver grupo"],input:{k:"roi",label:"Seu ROI e lucro do mês",ph:"ROI: 0% · lucro: R$ 0"}}}
 ]},
{id:"s_met",ic:"📊",n:"Métricas",tag:"Decisão",unlock:3,color:["#13b5c9","#0c8a9a"],
 apps:[["Painel de afiliado","Cliques, vendas, ganhos","https://www.mercadolivre.com.br/l/afiliados-home"],["Google Sheets","Sua planilha semanal","https://sheets.google.com"]],
 lv:[
 {n:"Planilha semanal",cards:[
  ["t","Colunas","Semana · etiqueta · cliques · vendas · conversão · GMV · comissão aprovada · cancelada · EPC."],
  ["t","Linha GERAL","Some tudo numa linha de total. É ela que diz se a semana foi melhor que a anterior."],
  ["q","Para comparar semanas, olhe:",["A linha GERAL","Só o melhor vídeo"],0,"Total mostra a tendência."]],
  task:{n:"Monte a planilha",steps:["Crie as colunas: semana, etiqueta, cliques, vendas, conversão, GMV, aprovada, cancelada, EPC","Adicione a linha GERAL","Preencha a última semana"]}},
 {n:"Direto x indireto",cards:[
  ["t","Por que separar","[[indireta|Indireta]] paga metade. Se muito do seu GMV é indireto, sua receita real é menor que parece."],
  ["t","O que fazer","Muito indireto = o público compra outras coisas. Talvez seu nicho real seja outro — investigue."],
  ["q","70% do GMV é indireto. Sinal de:",["Tudo ótimo","Público quer outra categoria"],1,"Pista para ajustar o nicho."]],
  task:{n:"Analise sua mistura",steps:["Separe GMV direto e indireto","Calcule a %","Veja quais categorias aparecem no indireto"]}},
 {n:"Cancelamentos",cards:[
  ["t","Taxa de cancelamento","Canceladas + recusadas ÷ total. Acima de 15% é sinal de produto ou vendedor ruim."],
  ["t","Corte na fonte","Ache os produtos que mais voltam e tire da lista."],
  ["q","Produto com 30% de devolução:",["Manter, vende muito","Tirar da lista"],1,"Comissão que volta não existe."]],
  task:{n:"Limpe a lista",steps:["Liste cancelamentos por produto","Marque os acima de 15%","Substitua por alternativas"]}}
 ]},

{id:"s_ads",ic:"💰",n:"Tráfego pago",tag:"Escala",unlock:9,color:["#ffb020","#d68a00"],
 apps:[["Meta Ads Manager","Campanhas no Instagram/Facebook","https://adsmanager.facebook.com"],["Simulador","ROAS e CPC máximos","#sim"]],
 lv:[
 {n:"Contas de unidade",cards:[
  ["t","Quatro números","• ROAS de GMV mín = 1 ÷ comissão\n• ROAS de comissão mín = 1\n• CPC máx = ticket × comissão × conversão (× conversão da página, se houver)\n• Lucro = comissão líquida − investimento total"],
  ["t","Custos reais","Desde 2026 a Meta repassa PIS/Cofins + ISS: ~12% a mais no custo. Some isso ao Ad Spent."],
  ["t","Relatório","Acompanhe em 3 blocos — Campanha, Público, Anúncios — com Investimento, ROAS, Ad Spent e GMV, e linha GERAL."],
  ["q","Ticket R$ 150, 12%, conversão 2%. CPC máx?",["R$ 0,36","R$ 3,60"],0,"150 × 0,12 × 0,02."]],
  task:{n:"Faça as contas do seu nicho",steps:["Pegue ticket e % médios","Coloque ticket e % no {go:sim|Simulador →}","Anote ROAS de GMV mínimo e CPC máximo (12% da Meta já incluso)"],input:{k:"cpcmax",label:"Seu CPC máximo",ph:"R$ 0,00"}}},
 {n:"Criativos e públicos",cards:[
  ["t","Matriz de criativos","Teste 3 formatos: print de preço, vídeo de uso, carrossel de ofertas. Um formato por conjunto."],
  ["t","Públicos","Comece aberto ou por interesse; depois engajadores (quem viu seus vídeos) e semelhantes 1–3%."],
  ["t","Regras","Nada de marca Mercado Livre no texto ou segmentação. Link de produto direto ou para o seu canal declarado."],
  ["q","Qual criativo usar primeiro?",["O que já vendeu no orgânico","Um novo"],0,"Pago amplifica o validado."]],
  task:{n:"Desenhe o teste",steps:["Escolha 1 criativo validado","Defina 2 públicos","Defina verba de R$ 300","Defina a regra de corte (ROAS < mínimo em 3 dias)"]}},
 {n:"Escalar ou cortar",cards:[
  ["t","Vertical","Mesmo anúncio, mais verba (+20% a cada 3 dias)."],
  ["t","Horizontal","Mesmo criativo em novos públicos ou formatos."],
  ["t","Caixa","Comissão cai em 3–4 meses; anúncio cobra agora. Escale só o que o caixa aguenta."],
  ["q","ROAS acima do mínimo há 7 dias. Próximo passo:",["Dobrar a verba de uma vez","Subir ~20% e observar"],1,"Escala gradual."]],
  task:{n:"Plano de escala",steps:["Defina teto de verba pelo caixa","Escolha vertical ou horizontal","Agende revisão a cada 3 dias"]}}
 ]},

{id:"s_aut",ic:"🤖",n:"Automação",tag:"Escala",unlock:9,color:["#3cbf4a","#2a9235"],
 apps:[["n8n","Fluxos de automação","https://n8n.io"],["API Mercado Livre","Dados de produtos e preços","https://developers.mercadolivre.com.br"]],
 lv:[
 {n:"Mapear o braçal",cards:[
  ["t","Onde vai seu tempo","Gerar links, conferir preço, formatar oferta, postar. Cronometre 1 dia."],
  ["t","Automatize o repetitivo","O que você faz igual 10× por dia é candidato. Curadoria e decisão ficam com você."],
  ["q","O que NÃO automatizar?",["Formatar a oferta","Escolher o que vale postar"],1,"Curadoria é o seu valor."]],
  task:{n:"Cronometre 1 dia",steps:["Anote cada tarefa e o tempo","Marque as repetitivas","Escolha 1 para automatizar"]}},
 {n:"Monitor de preço",cards:[
  ["t","Como funciona","Um fluxo consulta o preço dos seus produtos pela API oficial e avisa quando cai abaixo da referência."],
  ["t","Você confere","O alerta chega para você, não para o grupo. Confere e decide postar."],
  ["q","Alerta de preço deve ir para:",["Direto para o grupo","Para você revisar"],1,"Evita oferta errada."]],
  task:{n:"Desenhe o fluxo",steps:["Lista de produtos com preço de referência","Gatilho a cada X horas","Condição: preço < referência","Ação: mensagem para você"]}},
 {n:"Formatação automática",cards:[
  ["t","Do link à oferta","Fluxo recebe o produto aprovado e monta a oferta no seu modelo com o link e a etiqueta certos."],
  ["t","Limites","Sem disparo para quem não pediu. WhatsApp Cloud API só com templates aprovados e opt-in."],
  ["q","Disparo automático para lista sem opt-in:",["Escala","Viola LGPD e regras da Meta"],1,"Consentimento primeiro."]],
  task:{n:"Monte o 1º fluxo",steps:["Entrada: produto aprovado por você","Montagem no modelo de oferta","Saída: texto pronto para colar","Teste com 3 produtos"]}}
 ]}
];

/* Roadmap Afiliado ML v4 — motor */
const UC=[["#3483fa","#2968c8"],["#f23d4f","#c22a3a"],["#2d3277","#1f2356"],["#009ee3","#0079b0"],["#00a650","#00843f"],["#ff7733","#d65a1c"],["#7b3fe4","#5b2bb0"],["#00a3a3","#007f80"],["#7a1f3d","#561229"],["#1259c3","#0d469b"],["#0a0080","#060060"]];
const XP={lesson:15,perfect:5,mission:30,chest:50,setup:10,skill:25,quest:10,combo:20,badge:25};
const PRAISE=["Mandou bem!","Isso aí!","Boa!","Show!","Perfeito!","Acertou!"];
const BF=new Date("2026-11-27T00:00:00-03:00");
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- state ---------- */
const KEY="ml-afiliado-roadmap-v5";
try{["ml-afiliado-roadmap-v3","ml-afiliado-roadmap-v4"].forEach(k=>localStorage.removeItem(k))}catch(e){}
const fresh=()=>({char:{name:"",av:"🦊",nicho:"",acc:{},prog:0,done:0,dd:{}},L:{},M:{},MC:{},B:{},SK:{},q:{},ms:{},days:{},goal:50});
let state=fresh();try{state=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){};if(window.SYNC)SYNC.dirty("core")};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>iso(new Date());
const markDay=()=>{state.days[today()]=1};

/* ---------- modelo ---------- */
const ITEMS=[];CH.forEach((c,ci)=>c.items.forEach((it,ii)=>ITEMS.push(Object.assign({},it,{ci,ii,id:it.l||it.m,kind:it.l?"l":"m"}))));
const INPUTS={};ITEMS.forEach(it=>{if(it.input)INPUTS[it.input.k]=[it.input.label,it.n]});
SKILLS.forEach(s=>s.lv.forEach(l=>{if(l.task.input)INPUTS[l.task.input.k]=[l.task.input.label,s.n+" · "+l.task.n]}));
const done=it=>it.kind==="l"?!!state.L[it.id]:!!state.M[it.id];
const blocked=it=>it.needs==="aprovado"&&state.char.prog<2;
const nextItem=()=>ITEMS.find(it=>!done(it)&&!blocked(it));
const waiting=()=>ITEMS.filter(it=>!done(it)&&blocked(it));
function chStats(ci){const its=ITEMS.filter(i=>i.ci===ci),d=its.filter(done).length;return{n:its.length,d,complete:d===its.length,ln:its.filter(i=>i.kind==="l").length,ld:its.filter(i=>i.kind==="l"&&done(i)).length}}
const chDone=()=>CH.filter((_,i)=>chStats(i).complete).length;
function curCh(){const nx=nextItem();if(nx)return nx.ci;const i=CH.findIndex((_,k)=>!chStats(k).complete);return i<0?CH.length-1:i}
const skState=id=>state.SK[id]||(state.SK[id]={apps:{},lv:{}});
const skLv=s=>{const st=skState(s.id);let n=0;while(n<s.lv.length&&st.lv[n])n++;return n};
const skOpen=s=>chDone()>=s.unlock;
const skTotal=()=>SKILLS.reduce((a,s)=>a+s.lv.length,0);
const skGot=()=>SKILLS.reduce((a,s)=>a+skLv(s),0);
const setupList=()=>{const c=state.char;return[["id","🪪","Identidade",!!c.name],...SETUP.map(s=>[s.k,s.ic,s.n,!!c.acc[s.k]]),["perfil","📱","Perfil do nicho (missão)",!!state.M.c3m3],["prog","🤝","Inscrição no programa (missão)",c.prog>=1],["ap","✅","Aprovação no programa",c.prog>=2]]};
const NSET=1+SETUP.length;
const setupReady=()=>setupList().slice(0,NSET).every(x=>x[3]);

function streak(){let n=0;const d=new Date();if(!state.days[today()])d.setDate(d.getDate()-1);while(state.days[iso(d)]){n++;d.setDate(d.getDate()-1)}return n}
function bestStreak(){const ks=Object.keys(state.days).sort();let b=0,c=0,pv=null;ks.forEach(k=>{const t=new Date(k+"T12:00:00");c=(pv&&Math.round((t-pv)/864e5)===1)?c+1:1;b=Math.max(b,c);pv=t});return b}
function treinoPool(ci){let p=CH[ci].treino.map((q,i)=>[ci+":"+i,q]);if(p.length<3&&ci>0)p=p.concat(CH[ci-1].treino.map((q,i)=>[(ci-1)+":"+i,q]));return p}
function dailyQuests(){const ci=curCh(),pool=treinoPool(ci),t=today()+ci;let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const idx=[];let g=0;while(idx.length<Math.min(3,pool.length)&&g++<500){h=(Math.imul(h,1103515245)+12345)>>>0;const i=h%pool.length;if(!idx.includes(i))idx.push(i)}return idx.map(i=>pool[i])}
function xpOnDay(d){let x=0;Object.values(state.L).forEach(v=>{if(v.d===d)x+=XP.lesson+(v.p?XP.perfect:0)});Object.values(state.M).forEach(v=>{if(v.d===d)x+=XP.mission});
  Object.values(state.SK).forEach(s=>Object.values(s.lv||{}).forEach(v=>{if(v.d===d)x+=XP.lesson+XP.skill+(v.p?XP.perfect:0)}));
  Object.values(state.char.dd||{}).forEach(v=>{if(v===d)x+=XP.setup});
  const q=state.q[d]||[];x+=q.length*XP.quest+(q.length>=3?XP.combo:0);MILESTONES.forEach(m=>{if(state.ms[m[0]]===d)x+=m[4]});(state.xb||[]).forEach(b=>{if(b.d===d)x+=(+b.n||0)});return x}
function badgeList(){
  const nl=Object.keys(state.L).length,nm=Object.keys(state.M).length,np=Object.values(state.L).filter(v=>v.p).length;
  const qv=Object.values(state.q),qT=qv.reduce((a,v)=>a+v.length,0),cb=qv.filter(v=>v.length>=3).length,bs=bestStreak();
  const skl=SKILLS.map(skLv);
  return [["char","🪪","Personagem criado","Criação concluída",!!state.char.done],["ap","✅","Aprovado","Entrou no programa",state.char.prog>=2],["first","👣","Primeiro passo","1ª lição",nl>=1],
   ...CH.map((c,i)=>["c"+i,c.ic,c.n,"Capítulo "+(i+1)+" completo",chStats(i).complete]),
   ["m5","🛠️","Mão na massa","5 missões",nm>=5],["m15","🏗️","Construtor","15 missões",nm>=15],["p5","🎯","Sem erro","5 lições perfeitas",np>=5],
   ["sk3","🧭","Multiclasse","3 habilidades no nível 1",skl.filter(x=>x>=1).length>=3],["skm","🥋","Mestre","1 habilidade no nível 3",skl.some(x=>x>=3)],["ska","🌟","Lenda das skills","Todas as habilidades no máximo",skl.every((x,i)=>x>=SKILLS[i].lv.length)],
   ["s3","🔥","Aquecendo","3 dias seguidos",bs>=3],["s7","☄️","Imparável","7 dias seguidos",bs>=7],["s30","🌋","Disciplina","30 dias seguidos",bs>=30],
   ["q10","⚡","Treinado","10 tarefas de treino",qT>=10],["c5","💥","Combo x5","5 dias com 3/3",cb>=5],
   ["early","🛡️","Preparado","Chefão vencido antes da BF",!!state.earlyBF],["sale","💸","1ª Comissão","Marco: 1ª venda",!!state.ms.m3],["k","👑","Renda Real","Marco: R$ 1.000/mês",!!state.ms.m8]];
}
function calcXP(){let xp=0;Object.values(state.L).forEach(v=>xp+=XP.lesson+(v.p?XP.perfect:0));xp+=Object.keys(state.M).length*XP.mission;
  CH.forEach((_,i)=>{if(chStats(i).complete)xp+=XP.chest});
  Object.values(state.SK).forEach(s=>Object.values(s.lv||{}).forEach(v=>xp+=XP.lesson+XP.skill+(v.p?XP.perfect:0)));
  xp+=Object.keys(state.char.dd||{}).length*XP.setup;
  Object.values(state.q).forEach(v=>{xp+=v.length*XP.quest+(v.length>=3?XP.combo:0)});
  MILESTONES.forEach(m=>{if(state.ms[m[0]])xp+=m[4]});xp+=badgeList().filter(b=>b[4]).length*XP.badge;(state.xb||[]).forEach(b=>xp+=(+b.n||0));return xp}
const lvOf=xp=>{let i=0;LEVELS.forEach((l,k)=>{if(xp>=l[0])i=k});return i};
function metaParts(){const t=ITEMS.filter(done).length/ITEMS.length,s=skGot()/skTotal(),m=MILESTONES.filter(x=>state.ms[x[0]]).length/MILESTONES.length;return{t,s,m,pct:Math.round(t*50+s*30+m*20)}}

/* ---------- texto ---------- */
function rich(s){return (s||"").replace(/\[\[([a-z]+)(?:\|([^\]]+))?\]\]/g,(m,k,lab)=>GLOSS[k]?`<span class="term" data-term="${k}">${lab||GLOSS[k][0]}</span>`:(lab||k))}
function inl(s){return rich(s.replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<i>$2</i>"))}
function md(s){const out=[];let ul=null;(s||"").split("\n").forEach(line=>{if(line.startsWith("• ")){if(!ul){ul=[];out.push(ul)}ul.push(line.slice(2))}else{ul=null;if(line.trim())out.push(line)}});
  return out.map(x=>Array.isArray(x)?`<ul>${x.map(i=>`<li>${inl(i)}</li>`).join("")}</ul>`:`<p>${inl(x)}</p>`).join("")}
document.addEventListener("click",e=>{const t=e.target.closest(".term");if(t){e.stopPropagation();e.preventDefault();const g=GLOSS[t.dataset.term];openSheet(`<div class="tagrow"><span class="tg">📖 Glossário</span></div><h3>${g[0]}</h3><p>${g[1]}</p><button class="b3 blue" id="gOk">Entendi</button>`);$("gOk").onclick=closeSheet}},true);

/* ---------- fx ---------- */
function toast(m,c=""){const b=$("toasts");while(b.children.length>=3)b.firstChild.remove();const t=document.createElement("div");t.className="toast "+c;t.textContent=m;b.appendChild(t);setTimeout(()=>t.remove(),2200)}
const cv=$("fx"),cx=cv.getContext("2d");let parts=[];
function confetti(n=120){cv.width=innerWidth;cv.height=innerHeight;const cols=["#ffe600","#00a650","#3483fa","#009ee3","#2d3277"];const st=!parts.length;
  for(let i=0;i<n;i++)parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*16,vy:Math.random()*-13-3,s:Math.random()*7+4,c:cols[i%5],r:Math.random()*6,l:130});if(st)tick()}
function tick(){cx.clearRect(0,0,cv.width,cv.height);parts.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.12;p.l--;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});parts=parts.filter(p=>p.l>0&&p.y<cv.height+20);if(parts.length)requestAnimationFrame(tick);else cx.clearRect(0,0,cv.width,cv.height)}
$("lvupB").onclick=()=>$("lvup").classList.remove("on");

/* ---------- nav ---------- */
const VIEWS=["personagem","trilha","missoes","treino","habil","sim","perfil","kit","estudo","kanban","quadro","painel"];
let editing=false;
function go(v){if(!state.char.done)v="personagem";if(!VIEWS.includes(v))v="trilha";if(v!=="personagem")editing=false;
  VIEWS.forEach(x=>$("v-"+x).classList.toggle("on",x===v));document.querySelectorAll(".tab,.rnav").forEach(t=>t.classList.toggle("on",t.dataset.go===v||(v==="painel"&&t.classList.contains("tab")&&t.dataset.go==="kanban")));document.body.dataset.view=v;{const mt=$("tMore");if(mt)mt.classList.toggle("on",["missoes","habil","sim","perfil","kit"].includes(v))}
  const pre=!state.char.done;document.body.classList.toggle("pre",pre);$("tabbar").classList.toggle("hidden",pre);$("topbar").classList.toggle("hidden",pre);
  if(location.hash!=="#"+v)history.replaceState(null,"","#"+v);scrollTo(0,0);render();document.documentElement.style.setProperty("--toph",$("topbar").offsetHeight+"px")}
const curView=()=>VIEWS.find(x=>$("v-"+x).classList.contains("on"))||"trilha";
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){if($("lesson").classList.contains("on"))return;closeSheet();go(g.dataset.go)}});
addEventListener("hashchange",()=>go(location.hash.slice(1)));
function openSheet(html){$("sheet").innerHTML='<div class="grab"></div>'+html;$("sheet").classList.add("on");$("scrim").classList.add("on")}
function closeSheet(){$("sheet").classList.remove("on");$("scrim").classList.remove("on")}
$("scrim").onclick=closeSheet;

/* ---------- criação do personagem ---------- */
let openStep=null;
function setDone(k,v){const dd=state.char.dd||(state.char.dd={});if(v){if(!dd[k])dd[k]=today();markDay()}else delete dd[k]}
function renderSetup(){
  const c=state.char,list=setupList(),n=list.slice(0,NSET).filter(x=>x[3]).length;
  const idOk=!!c.name;
  $("v-personagem").innerHTML=`
   <div class="hero"><div class="big-av" id="heroAv">${c.av}</div><h2>${editing?"Editar personagem":"Crie seu personagem"}</h2>
    <p class="mut small" style="margin:0">Só o básico: as duas contas onde o dinheiro vai circular.<br>Perfil e inscrição no programa vêm na trilha, depois que você aprender.<br>${n}/${NSET} etapas.</p></div>
   <div class="pbar" style="margin:12px 0 4px"><i style="width:${n/NSET*100}%;background:var(--ok)"></i></div>
   <div class="stp ${idOk?"ok":""} ${openStep==="id"||(!openStep&&!idOk)?"open":""}" data-st="id">
    <div class="sh"><span class="ic">🪪</span><div><b>Identidade</b><small>Nome e avatar</small></div><span class="ck">${idOk?"✓":""}</span></div>
    <div class="sb">
     <span class="lbl">Avatar</span><div class="avs">${AVATARS.map(a=>`<button class="av${a===c.av?" on":""}" data-av="${a}">${a}</button>`).join("")}</div>
     <span class="lbl">Nome do personagem</span><input class="inp" id="cName" maxlength="24" placeholder="Como quer ser chamado" value="${esc(c.name)}">
    </div></div>
   ${SETUP.map(s=>{const ok=!!c.acc[s.k];const isOpen=openStep===s.k;
    return `<div class="stp ${ok?"ok":""} ${isOpen?"open":""}" data-st="${s.k}">
     <div class="sh"><span class="ic">${s.ic}</span><div><b>${s.n}</b><small>${ok?"Configurada":"Toque para configurar"}</small></div><span class="ck">${ok?"✓":""}</span></div>
     <div class="sb"><p class="why">${inl(s.why)}</p>
      <ol class="steps">${s.steps.map(x=>`<li>${inl(x)}</li>`).join("")}</ol>
      <div class="apps">${s.app.map(a=>`<a class="appb" href="${a[1]}" target="_blank" rel="noopener">↗ ${a[0]}</a>`).join("")}</div>
      <button class="b3 ${ok?"ghost":""}" data-acc="${s.k}">${ok?"Desmarcar":"Fiz ✓"}</button>
     </div></div>`}).join("")}
   <button class="b3" id="goBtn" style="margin-top:18px" ${setupReady()?"":"disabled"}>${editing?"Salvar":"Começar a jornada"}</button>
   <div class="lockmsg" id="goMsg">${setupReady()?"Tudo pronto. A primeira lição explica como o dinheiro entra.":"Escolha um nome e configure as duas contas."}</div>`;
}
const vp=$("v-personagem");
vp.addEventListener("click",e=>{const c=state.char;let el;
  if(el=e.target.closest("[data-av]")){c.av=el.dataset.av;save();vp.querySelectorAll(".av").forEach(b=>b.classList.toggle("on",b.dataset.av===c.av));$("heroAv").textContent=c.av;return}
  if(el=e.target.closest("[data-acc]")){const k=el.dataset.acc;c.acc[k]=!c.acc[k];setDone(k,c.acc[k]);save();
    if(c.acc[k]){toast("+"+XP.setup+" XP","xp");const i=SETUP.findIndex(s=>s.k===k);openStep=SETUP[i+1]?SETUP[i+1].k:null}renderSetup();return}
  if(e.target.closest("#goBtn")){if(!setupReady())return;const first=!c.done;c.done=1;markDay();save();editing=false;if(first){confetti(160);toast("Personagem criado! 🎉")}go("trilha");return}
  if(el=e.target.closest(".sh")){const k=el.parentElement.dataset.st;openStep=openStep===k?"__none":k;renderSetup()}
});
function idCheck(){setDone("id",!!state.char.name)}
vp.addEventListener("input",e=>{const c=state.char;if(e.target.id==="cName"){c.name=e.target.value.trim();idCheck()}if(e.target.id==="cNicho")c.nicho=e.target.value.trim();save();
  $("goBtn").disabled=!setupReady();const ok=!!c.name;const st=vp.querySelector('[data-st="id"]');st.classList.toggle("ok",ok);st.querySelector(".ck").textContent=ok?"✓":""});


/* ---------- v8: mesa de estudo ---------- */
const gq=t=>"https://www.google.com/search?q="+encodeURIComponent(t);
function plain(s){return String(s||"").replace(/\{(?:go|url):[^|}]+\|([^}]+)\}/g,"$1").replace(/\[\[([a-z]+)(?:\|([^\]]+))?\]\]/g,(m,k,l)=>l||(GLOSS[k]?GLOSS[k][0]:k)).replace(/\*+/g,"").replace(/<[^>]+>/g,"").trim()}
const qT=t=>plain(t)+" afiliado Mercado Livre";
const srch=(q,lab)=>`<a class="srch" href="${gq(q)}" target="_blank" rel="noopener">🔍 ${lab||"Pesquisar mais sobre isso"}</a>`;
state.NT=state.NT||{};state.RV=state.RV||{};
let deskKey="_";
function desk(o){const el=$("deskNow");if(!el)return;
  if(o.key)deskKey=o.key;
  el.innerHTML=`<div class="dnow"><b class="t">${esc(o.title)}</b>${o.sub?`<p>${esc(o.sub)}</p>`:""}
   ${o.lock?`<div class="dlock">🔒 Pergunta em andamento. Responda primeiro — pesquise depois.</div>`:
   `<div class="dq"><input id="deskQ" value="${esc(o.q||"")}" aria-label="Termo de pesquisa"><a id="deskGo" href="${gq(o.q||"")}" target="_blank" rel="noopener" aria-label="Pesquisar em nova aba">🔍</a></div>
   ${o.links&&o.links.length?`<div class="dlinks">${o.links.map(a=>`<a href="${a[1]}" target="_blank" rel="noopener">↗ ${esc(a[0])}</a>`).join("")}</div>`:""}`}</div>`;
  const qi=$("deskQ");if(qi)qi.oninput=()=>{$("deskGo").href=gq(qi.value)};
  $("deskNoteL").textContent=o.noteLabel||o.title;
  const ta=$("deskNotes");if(document.activeElement!==ta)ta.value=(window.WS&&WS.deskGet)?WS.deskGet(deskKey):(state.NT[deskKey]||"");
}
$("deskNotes").addEventListener("input",e=>{if(window.WS&&WS.deskInput)WS.deskInput(deskKey,$("deskNoteL").textContent,e.target.value);else{state.NT[deskKey]=e.target.value;save()}});
const runKey=()=>R?(R.id||(R.sid!=null?R.sid+":"+R.lv:R.title)):"_";
function deskStep(c){const k=runKey(),nl=R.title;
  if(c[0]==="q")return desk({key:k,title:R.title,sub:"Validação",lock:true,noteLabel:nl});
  if(c[0]==="t")return desk({key:k,title:plain(c[1]),sub:R.title,q:qT(c[1]),noteLabel:nl});
  if(c[0]==="k")return desk({key:k,title:"Em uma frase",sub:plain(c[1]),q:qT(R.title),noteLabel:nl});
  if(c[0]==="ex")return desk({key:k,title:"Na prática",sub:R.title,q:qT(R.title)+" exemplos",noteLabel:nl});
}
function deskMission(m){desk({key:runKey(),title:"Missão: "+plain(m.n),sub:(m.steps||[]).map(s=>plain(s).replace(/\s*→$/,"")).join(" · "),q:m.q||("como "+plain(m.n)+" afiliado Mercado Livre"),links:m.app,noteLabel:R.title})}
function deskEnd(){const k=runKey();
  if(R.missed&&R.missed.length){state.RV[k]={t:R.title,q:R.missed.map(q=>plain(q[1]))};}else delete state.RV[k];
  save();deskRv();
  desk({key:k,title:(R.missed&&R.missed.length?"Revisar: ":"Concluído: ")+R.title,sub:R.missed&&R.missed.length?"Pesquise as perguntas que errou e anote abaixo.":"Anote o que quer lembrar.",q:qT(R.title),noteLabel:R.title});
}
function deskRv(){const ks=Object.keys(state.RV);$("deskRvWrap").style.display=ks.length?"block":"none";
  $("deskRv").innerHTML=ks.map(k=>{const r=state.RV[k];return `<div class="drv"><b>📚 ${esc(r.t)}</b>${r.q.map(q=>`<a href="${gq(q)}" target="_blank" rel="noopener">🔍 ${esc(q)}</a>`).join("")}<button data-rvx="${esc(k)}">✓ Já revisei</button></div>`}).join("");
  $("deskRv").querySelectorAll("[data-rvx]").forEach(b=>b.onclick=()=>{delete state.RV[b.dataset.rvx];save();deskRv()})}
function deskIdle(){if(R)return;const nx=nextItem();
  if(nx)desk({key:nx.id,title:"Próximo: "+plain(nx.n),sub:"Pesquise antes ou durante. Anotações ficam salvas por etapa.",q:qT(nx.n),links:nx.app,noteLabel:plain(nx.n)});
  else desk({key:"_",title:"Trilha completa 🏆",sub:"Revise e anote aprendizados.",q:"afiliado Mercado Livre",noteLabel:"geral"})}
function railSync(){const t=id=>{const e=$(id);return e?e.textContent:""};
  $("rLv").textContent=t("tLv");$("rLvN").textContent=t("tLvN");$("rFire").textContent=t("tStreak");$("rXp").textContent=t("tXp");$("rSk").textContent=t("tSk");
  const qd=$("qDot");if(qd)$("qDotR").style.display=getComputedStyle(qd).display}
const _render8=render;render=function(){_render8.apply(this,arguments);try{railSync();deskRv();deskIdle()}catch(e){}try{retSync();if(curView()==="missoes")renderMissions()}catch(e){console.error(e)}};

/* ---------- player (lições, missões, níveis de habilidade) ---------- */
let R=null;
function startRun(o){RET=null;R=Object.assign({i:0,mist:0,ans:0,missed:[],xp0:calcXP(),t0:Date.now()},o);R.queue=(o.cards||[]).map(c=>({c}));if(o.mission)R.queue.push({mission:o.mission});R.queue.push({end:1});
  $("lesson").classList.add("on");document.body.style.overflow="hidden";document.body.classList.add("inl");step()}
const QL="ABCDE";
function qStem(s){const ls=String(s||"").split("\n").filter(x=>x.trim());if(ls.length>1)return `<div class="qctx">${ls.slice(0,-1).map(l=>`<p>${inl(l)}</p>`).join("")}</div><h1 class="qh">${inl(ls[ls.length-1])}</h1>`;
  return `<h1 class="${(s||"").length>110?"qlong":""}">${inl(s||"")}</h1>`}
function qShuffle(c){if(!c||c[2].length<3)return c;const idx=c[2].map((_,i)=>i);for(let t=0;t<8;t++){for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}if(idx.indexOf(c[3])!==c[3])break}
  const tr={};idx.forEach((o,n)=>{if(c[5]&&c[5][o])tr[n]=c[5][o]});return ["q",c[1],idx.map(o=>c[2][o]),idx.indexOf(c[3]),c[4],tr,c[6]]}
function qWhy(c,sel,ok){let h="";if(!ok)h+=`<b class="qok">Certa: ${QL[c[3]]}) ${inl(c[2][c[3]])}</b>`;if(c[4])h+=`<span class="qwhy">${inl(c[4])}</span>`;
  if(!ok&&c[5]&&c[5][sel])h+=`<span class="qtrap">⚠️ Por que a ${QL[sel]} engana: ${inl(c[5][sel])}</span>`;return h}
function step(){
  const s=R.queue[R.i],body=$("lBody"),f=$("lFoot");f.className="lfoot";
  $("lProg").style.width=(R.i/(R.queue.length-1)*100)+"%";$("lCount").textContent=s.end?"":`${R.i+1}/${R.queue.length-1}`;
  body.style.setProperty("--uc",R.color[0]);body.style.setProperty("--ud",R.color[1]);body.scrollTop=0;
  const head=`<div class="ph">${R.head}</div>`;
  const next=(lab="Continuar")=>{f.innerHTML=`<div class="in"><button class="b3 full" id="lNext">${lab}</button></div>`;$("lNext").onclick=adv};
  if(s.end)return finish();
  if(s.mission){deskMission(s.mission);return missionStep(s.mission,head)}
  const c=s.c;deskStep(c);
  if(c[0]==="t"){body.innerHTML=`${head}<h1>${inl(c[1])}</h1><div class="tbody">${md(c[2])}</div>${srch(qT(c[1]))}`;next()}
  else if(c[0]==="ex"){body.innerHTML=`${head}<h1>Na prática</h1><div class="cases"><div class="case a"><small>Caso A</small><b>${c[1][0]}</b><p>${inl(c[1][1])}</p><div class="res">→ ${c[1][2]}</div></div><div class="vs">VS</div><div class="case b"><small>Caso B</small><b>${c[2][0]}</b><p>${inl(c[2][1])}</p><div class="res">→ ${c[2][2]}</div></div></div><div class="exbox"><b>A diferença</b>${inl(c[3])}</div>`;next()}
  else if(c[0]==="k"){body.innerHTML=`${head}<div style="margin-top:30px"><div class="concept"><small>Em uma frase</small>${inl(c[1])}</div></div>`;next()}
  else if(c[0]==="q"){body.innerHTML=`${head}<div class="kind">✅ Responda</div>${qStem(c[1])}<div class="opts">${c[2].map((o,i)=>`<button class="opt" data-i="${i}" aria-label="Alternativa ${QL[i]}: ${esc(plain(o))}"><span class="k">${QL[i]||i+1}</span>${inl(o)}</button>`).join("")}</div>`;
    f.innerHTML=`<div class="in"><div class="hint">Toque na resposta${matchMedia("(hover:hover)").matches?" ou use as teclas "+QL[0]+"–"+QL[c[2].length-1]:""}</div></div>`;
    let answered=false;
    body.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const sel=+b.dataset.i,ok=sel===c[3];
      body.querySelectorAll(".opt").forEach(x=>{x.disabled=true;const i=+x.dataset.i;if(i===c[3])x.classList.add("right");else if(i===sel)x.classList.add("wrong")});
      const oc=s.orig||c;if(ok)R.ans++;else{R.mist++;if(!R.missed.includes(oc))R.missed.push(oc);R.queue.splice(R.queue.length-(R.mission?2:1),0,{c:qShuffle(oc),orig:oc});}
      feedback(ok,ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]:"Ainda não. Ela volta no fim da lição",qWhy(c,sel,ok))})}
}
document.addEventListener("keydown",e=>{if(!R||e.target.matches("input,textarea"))return;
  {const kk=/^[1-9]$/.test(e.key)?+e.key-1:/^[a-eA-E]$/.test(e.key)?"abcde".indexOf(e.key.toLowerCase()):-1;if(kk>=0){const o=$("lBody").querySelectorAll(".opt")[kk];if(o&&!o.disabled){e.preventDefault();o.click()}if(o)return}}
  if(e.key==="Enter"){const b=$("lNext")||$("lNx")||$("lFin");if(b&&!b.disabled){e.preventDefault();b.click()}}});
function feedback(ok,title,sub){try{const qc=R&&R.queue[R.i]&&R.queue[R.i].c;if(qc&&qc[0]==="q")desk({key:runKey(),title:R.title,sub:"Pergunta respondida. Quer entender melhor?",q:plain(qc[1])+" "+plain(qc[2][qc[3]]),noteLabel:R.title})}catch(e){}const f=$("lFoot");f.className="lfoot "+(ok?"ok":"bad");
  f.innerHTML=`<div class="in"><div class="msg"><span class="ic">${ok?"✅":"❌"}</span><div>${title}<small>${sub}</small></div></div><button class="b3 ${ok?"":"red"} full" id="lNext">Continuar</button></div>`;$("lNext").onclick=adv}
function adv(){R.i++;if(R.i<R.queue.length)step()}
function stepHTML(x){return inl(x).replace(/\{go:([^|}]+)\|([^}]+)\}/g,(_,g,l)=>`<button type="button" class="slink" data-sgo="${esc(g)}">${l}</button>`).replace(/\{url:([^|}]+)\|([^}]+)\}/g,(_,u,l)=>`<a class="slink" href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>`)}
let RET=null;
function goFromRun(g){const [v,a]=g.split("#");RET={kind:R.kind,id:R.id,sid:R.sid,lv:R.lv,n:R.mission?R.mission.n:R.title};closeRun();go(v);
  if(a)setTimeout(()=>{const el=$(a);if(el)el.scrollIntoView({block:"start"})},60)}
function retSync(){const p=$("retPill");if(!p)return;const show=RET&&!R&&state.char.done;p.classList.toggle("hidden",!show);if(show)$("retTx").textContent="↩ Voltar à missão: "+plain(RET.n)}
function resume(){const r=RET;RET=null;if(!r)return;
  if(r.kind==="mission"){const it=ITEMS.find(i=>i.id===r.id);if(it)openItem(it,true);return}
  if(r.kind==="skill"){const s=SKILLS.find(x=>x.id===r.sid),l=s.lv[r.lv];startRun({kind:"skill",sid:s.id,lv:r.lv,title:s.n+" · "+l.n,head:`${s.ic} ${s.n} · Nível ${r.lv+1}`,color:s.color,cards:[],mission:Object.assign({key:s.id+":"+r.lv,n:l.task.n,why:"Pratique o que acabou de ver."},l.task)})}}
$("retPill").onclick=e=>{if(e.target.closest("#retX")){RET=null;retSync();return}resume()};
function missionStep(m,head){
  const body=$("lBody"),f=$("lFoot"),key=m.key,chk=state.MC[key]||(state.MC[key]=m.steps.map(()=>false));
  const inp=m.input;
  body.innerHTML=`${head}<div class="kind">🛠️ Missão</div><h1>${inl(m.n)}</h1>${m.why?`<p class="det">${inl(m.why)}</p>`:""}
   ${m.app&&m.app.length?`<div class="apps">${m.app.map(a=>`<a class="appb" href="${a[1]}" target="_blank" rel="noopener">↗ ${a[0]}</a>`).join("")}</div>`:""}
   <div id="msteps">${m.steps.map((x,i)=>`<div class="mstep${chk[i]?" on":""}" data-i="${i}"><span class="ck">${chk[i]?"✓":""}</span><span>${stepHTML(x)}</span></div>`).join("")}</div>
   ${inp?`<span class="lbl">${inp.label}</span>${inp.multi?`<textarea class="inp" id="mIn" placeholder="${esc(inp.ph)}">${esc(state.B[inp.k]||"")}</textarea>`:`<input class="inp" id="mIn" placeholder="${esc(inp.ph)}" value="${esc(state.B[inp.k]||"")}">`}`:""}
   ${m.q===false?"":srch(m.q||("como "+plain(m.n)+" afiliado Mercado Livre"),"Pesquisar como fazer")}
   <div class="mut small" style="margin-top:12px">O progresso fica salvo. Pode sair e voltar.</div>`;
  f.innerHTML=`<div class="in"><button class="b3 ghost" id="mLater">Depois</button><button class="b3" id="mDone">Concluir</button></div>`;
  const ready=()=>chk.every(Boolean)&&(!inp||(state.B[inp.k]||"").trim().length>1);
  const upd=()=>{$("mDone").disabled=!ready()};upd();
  body.querySelector("#msteps").onclick=e=>{const sl=e.target.closest(".slink");if(sl){if(sl.dataset.sgo){e.preventDefault();goFromRun(sl.dataset.sgo)}return}const el=e.target.closest("[data-i]");if(!el)return;const i=+el.dataset.i;chk[i]=!chk[i];el.classList.toggle("on",chk[i]);el.querySelector(".ck").textContent=chk[i]?"✓":"";if(chk[i])markDay();save();upd()};
  if(inp)$("mIn").oninput=e=>{state.B[inp.k]=e.target.value;save();upd()};
  $("mLater").onclick=closeRun;
  $("mDone").onclick=()=>{if(!ready())return;R.completeMission=true;adv()};
}
function finish(){
  const perfect=R.mist===0;let title="Concluído";
  if(R.kind==="lesson"){const prev=state.L[R.id];state.L[R.id]={d:prev?prev.d:today(),p:perfect||(prev&&prev.p)};title="Lição concluída"}
  if(R.kind==="mission"){if(!state.M[R.id])state.M[R.id]={d:today()};title="Missão cumprida";const it=ITEMS.find(i=>i.id===R.id);if(it&&it.done==="inscrito"&&state.char.prog<1){state.char.prog=1;setDone("prog",true)}}
  if(R.kind==="skill"){const st=skState(R.sid);if(!st.lv[R.lv])st.lv[R.lv]={d:today(),p:perfect};title="Nível "+(R.lv+1)+" conquistado"}
  markDay();
  const ci=R.ci;let chest=false;
  if(ci!=null&&chStats(ci).complete&&!(state.chestSeen||{})[ci]){state.chestSeen=state.chestSeen||{};state.chestSeen[ci]=1;chest=true}
  if(CH[8]&&chStats(8).complete&&new Date()<BF&&!state.earlyBF)state.earlyBF=1;
  save();
  if(window.emit)try{emit(R.kind+".done",{id:R.id,ci:R.ci,sid:R.sid,lv:R.lv})}catch(e){console.error(e)}
  const gain=calcXP()-R.xp0,secs=Math.round((Date.now()-R.t0)/1000),nx=nextItem();
  $("lProg").style.width="100%";
  const qs=(R.cards||[]).filter(c=>c[0]==="q").length;
  $("lBody").style.setProperty("--uc",R.color[0]);$("lBody").innerHTML=`<div class="sum"><div class="trophy">${chest?(CH[ci].boss?"💀":"🎁"):R.kind==="skill"?"⚔️":perfect&&qs?"👑":"⚡"}</div><h1>${chest?(CH[ci].boss?"Chefão derrotado!":"Capítulo completo!"):title}</h1><p class="det">${esc(R.title)}${chest?"<br>Baú aberto: +"+XP.chest+" XP":""}</p>
   <div class="sumgrid"><div class="sumc" style="--c:var(--acc)"><small>XP</small><b>⚡${gain}</b></div><div class="sumc" style="--c:var(--ok)"><small>${qs?"Erros":"Passos"}</small><b>${qs?"🎯"+R.mist:"✓"}</b></div><div class="sumc" style="--c:var(--blue)"><small>Tempo</small><b>⏱️${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}</b></div></div>
   ${learnedHTML(R)}
   ${R.kind!=="skill"&&nx?`<p class="mut small" style="margin-top:18px">Próximo: <b>${nx.n}</b></p>`:""}</div>`;
  confetti(chest?170:90);deskEnd();
  const f=$("lFoot");f.className="lfoot";
  let nxFn=null,nxLab="Próximo";
  if(R.kind!=="skill"&&nx)nxFn=()=>openItem(nx,true);
  if(R.kind==="skill"){const sk=SKILLS.find(x=>x.id===R.sid),nl=skLv(sk);if(nl<sk.lv.length){nxFn=()=>startSkill(sk,nl);nxLab="Nível "+(nl+1)}}
  f.innerHTML=nxFn?`<div class="in"><button class="b3 ghost" id="lFin">Sair</button><button class="b3" id="lNx">${nxLab}</button></div>`:`<div class="in"><button class="b3 full" id="lFin">Continuar</button></div>`;
  $("lFin").onclick=closeRun;if(nxFn)$("lNx").onclick=()=>{closeRun();nxFn()};
}
function learnedHTML(r){const ks=(r.cards||[]).filter(c=>c[0]==="k");let h="";
  if(ks.length)h+=`<div class="learned"><small>Para lembrar</small>${ks.map(k=>`<div class="lrn">${inl(k[1])}</div>`).join("")}</div>`;
  if(r.missed&&r.missed.length)h+=`<div class="learned"><small>Revise · você errou na 1ª tentativa</small>${r.missed.map(q=>`<div class="lrn miss"><b>${inl(q[1]).replace(/\n/g,"<br>")}</b><span>✓ ${inl(q[2][q[3]])}</span></div>`).join("")}</div>`;
  return h}
function closeRun(){$("lesson").classList.remove("on");document.body.style.overflow="";document.body.classList.remove("inl");R=null;render()}
$("lClose").onclick=()=>{if(!R)return closeRun();const s=R.queue[R.i];if(s.end||s.mission||!R.cards||!R.cards.length)return closeRun();
  openSheet(`<div style="text-align:center"><div style="font-size:56px">😢</div><h3>Sair agora?</h3><p>O progresso desta lição se perde.</p><div class="row"><button class="b3 red" id="qY">Sair</button><button class="b3" id="qN">Continuar</button></div></div>`);$("qY").onclick=()=>{closeSheet();closeRun()};$("qN").onclick=closeSheet};

/* abrir itens da trilha */
function openItem(it,direct){
  const c=UC[it.ci],head=`${CH[it.ci].ic} Capítulo ${it.ci+1} · ${CH[it.ci].n}`;
  if(blocked(it)&&!done(it))return waitSheet(it);
  if(it.kind==="m")return startRun({kind:"mission",id:it.id,ci:it.ci,title:it.n,head,color:c,mission:Object.assign({key:it.id},it)});
  const d=state.L[it.id];
  if(direct||!d)return startRun({kind:"lesson",id:it.id,ci:it.ci,title:it.n,head,color:c,cards:it.cards});
  const ks=it.cards.filter(x=>x[0]==="k"),qs=it.cards.filter(x=>x[0]==="q");
  openSheet(`<div class="tagrow"><span class="tg" style="background:${c[0]};color:#fff">Capítulo ${it.ci+1}</span><span class="tg xp">✓ ${d.p?"Perfeita":"Feita"}</span></div>
   <h3>${it.n}</h3>
   <div class="learned" style="--uc:${c[0]};margin-top:8px"><small>Resumo da lição</small>${(ks.length?ks.map(k=>`<div class="lrn">${inl(k[1])}</div>`):qs.map(q=>`<div class="lrn"><b style="display:block">${inl(q[1]).replace(/\n/g,"<br>")}</b>✓ ${inl(q[2][q[3]])}</div>`)).join("")}</div>
   <button class="b3 ghost" id="shGo" style="margin-top:14px">Refazer lição (${it.cards.length} cartões)</button>`);
  $("shGo").onclick=()=>{closeSheet();openItem(it,true)};
}
function waitSheet(it){openSheet(`<div class="tagrow"><span class="tg warn">🔒 Aguardando aprovação</span></div><h3>${it.n}</h3><p>Esta missão usa o painel de afiliado, que só abre depois que o programa aprovar sua inscrição (missão do capítulo 3). A trilha segue sem ela — volte aqui quando aprovar.</p>
  <div class="row"><button class="b3 ghost" id="wC">Fechar</button><button class="b3" id="wA">Fui aprovado</button></div>`);
  $("wC").onclick=closeSheet;$("wA").onclick=()=>{state.char.prog=2;setDone("ap",true);setDone("prog",true);save();closeSheet();confetti(90);toast("Aprovado! Missões liberadas");render()}}
function chapterSheet(ci){const c=CH[ci],s=chStats(ci),u=UC[ci];
  openSheet(`<div class="tagrow"><span class="tg" style="background:${u[0]};color:#fff">Capítulo ${ci+1} · ${c.when}</span><span class="tg xp">${s.d}/${s.n}</span></div>
   <h3>${c.ic} ${c.n}</h3><p>Ao final você terá <b style="color:var(--ink)">${c.build}</b>.</p>
   <div class="ulist">${ITEMS.filter(i=>i.ci===ci).map((i,k)=>`<div class="ul${done(i)?" on":""}"><span class="n">${done(i)?"✓":blocked(i)?"🔒":i.kind==="m"?"🛠️":k+1}</span><div><b>${i.n}</b><small>${i.kind==="m"?"Missão":"Lição"}${blocked(i)&&!done(i)?" · precisa de aprovação":""}</small></div></div>`).join("")}</div>
   <div class="mut small" style="margin-top:12px">Completar tudo abre o baú: +${XP.chest} XP.</div><button class="b3 blue" id="uC" style="margin-top:12px">Fechar</button>`);$("uC").onclick=closeSheet}

/* habilidades */
function skillSheet(id){const s=SKILLS.find(x=>x.id===id),st=skState(id),n=skLv(s),open=skOpen(s);
  const appsOk=true;
  openSheet(`<div class="skhead" style="background:${s.color[0]}"><div class="ic">${s.ic}</div><h3>${s.n}</h3><div class="small" style="opacity:.9">${s.tag} · nível ${n}/${s.lv.length}</div></div>
   ${open?`<div class="mut small" style="margin:0;font-weight:900">NÍVEIS · toque para começar</div><div class="lvlist" style="--sc:${s.color[0]}">${s.lv.map((l,i)=>{const d=!!st.lv[i],can=appsOk&&i<=n;return `<div class="lv${d?" done":""}${can?"":" lock"}" data-lv="${i}"><span class="n">${d?"✓":i+1}</span><div><b>${l.n}</b><small>${l.cards.length} cartões + tarefa: ${l.task.n}</small></div></div>`}).join("")}</div><div class="mut small" style="margin:16px 0 6px;font-weight:900">APPS QUE VOCÊ VAI USAR</div>
   <div class="applist">${s.apps.map((a,i)=>`<div class="ap${st.apps[i]?" on":""}"><div class="tx"><b>${a[0]}</b><small>${a[1]}</small></div>${a[2]?(a[2][0]==="#"?`<a href="${a[2]}" data-go="${a[2].slice(1)}">Abrir →</a>`:`<a href="${a[2]}" target="_blank" rel="noopener">Abrir ↗</a>`):""}</div>`).join("")}</div>
   
`
   :`<p>Abre ao concluir o capítulo ${s.unlock}: <b style="color:var(--ink)">${CH[s.unlock-1].n}</b>.</p>`}
   <button class="b3 blue" id="skC" style="margin-top:14px">Fechar</button>`);
  $("skC").onclick=closeSheet;
  $("sheet").querySelectorAll("[data-ap]").forEach(b=>b.onclick=()=>{const i=+b.dataset.ap;st.apps[i]=!st.apps[i];save();skillSheet(id)});
  $("sheet").querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{const i=+b.dataset.lv;if(b.classList.contains("lock"))return;closeSheet();startSkill(s,i)});
}
function startSkill(s,i){const l=s.lv[i];startRun({kind:"skill",sid:s.id,lv:i,title:s.n+" · "+l.n,head:`${s.ic} ${s.n} · Nível ${i+1}`,color:s.color,cards:l.cards,mission:Object.assign({key:s.id+":"+i,n:l.task.n,why:"Pratique o que acabou de ver."},l.task)})}

/* ---------- render ---------- */
let lastXP=null,lastB=null;const UIX={bAll:false,lAll:false,mAll:false};
function ring(val,max){const r=36,c=2*Math.PI*r,p=Math.min(1,val/max);
  return `<svg width="84" height="84"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${p>=1?"var(--ok)":"var(--acc)"}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" style="transition:stroke-dashoffset .5s"/></svg><div class="in">${p>=1?"✅":val}<small>${p>=1?"meta!":"/ "+max+" XP"}</small></div>`}
function metaHTML(compact){const m=metaParts();return `<div style="display:flex;justify-content:space-between;font-weight:900;font-size:${compact?13:15}px"><span>🚀 Meta: R$ 1.000/mês</span><span>${m.pct}%</span></div>
  <div class="metabar"><i style="width:${m.t*50}%;background:var(--ok)"></i><i style="width:${m.s*30}%;background:var(--blue)"></i><i style="width:${m.m*20}%;background:var(--acc)"></i></div>
  ${compact?"":`<div class="legend"><span style="--c:var(--ok)">Trilha ${Math.round(m.t*100)}%</span><span style="--c:var(--blue)">Habilidades ${Math.round(m.s*100)}%</span><span style="--c:var(--acc)">Marcos reais ${Math.round(m.m*100)}%</span></div>`}`}
function render(){
  const v=curView();
  if(v==="personagem")return renderSetup();
  const xp=calcXP(),li=lvOf(xp),LV=LEVELS[li],NX=LEVELS[li+1],st=streak(),bl=badgeList(),got=bl.filter(b=>b[4]);
  const t=today(),tx=xpOnDay(t),qd=state.q[t]||[],nx=nextItem(),ci=curCh(),c=state.char;
  const boss=CH.findIndex(x=>x.boss),bs=chStats(boss),dl=Math.ceil((BF-new Date())/864e5);
  $("tLv").textContent="LV "+(li+1);$("tLvN").textContent=LV[1];$("tStreak").textContent=st;$("tXp").textContent=xp;$("tSk").textContent=skGot();
  $("tFire").classList.toggle("off",!state.days[t]);
  $("qDot").style.display=qd.length<3?"block":"none";
  if(v==="trilha"){
    $("cMini").innerHTML=`<span class="a">${c.av}</span><div style="flex:1"><b>${esc(c.name)} · ${LV[1]}</b>${metaHTML(true)}</div>`;
    $("nextL").innerHTML=nx?`<span class="ic">${nx.kind==="m"?"🛠️":"📖"}</span><div class="tx"><span class="mut small">${nx.kind==="m"?"Missão":"Lição"} · Capítulo ${nx.ci+1}</span><b>${nx.n}</b></div>`:`<span class="ic">🏆</span><div class="tx"><b>Trilha completa</b><span class="mut small">${waiting().length?"Faltam missões que dependem de aprovação":"Siga nas habilidades"}</span></div>`;
    $("startBtn").textContent=nx?(Object.keys(state.L).length||Object.keys(state.M).length?"Continuar":"Começar"):"Ver habilidades";
    $("bfBanner").style.display=bs.complete||dl<-1?"none":"flex";
    $("bfBanner").innerHTML=`<span class="f">👹</span><div style="flex:1"><b>Chefão: Black Friday</b><div class="small" style="opacity:.8">HP ${bs.n-bs.d}/${bs.n} · capítulo ${boss+1}</div><div class="hpb"><i style="width:${(1-bs.d/bs.n)*100}%"></i></div></div><div class="cd">${dl>0?dl:"HOJE"}<small>${dl>0?"dias":""}</small></div>`;
    const cur=nx?nx.id:null,OFF=[0,52,80,52,0,-52,-80,-52];let reached=true;const uo=(state.ui||{}).open||{};
    $("path").innerHTML=CH.map((ch,k)=>{const u=UC[k],s=chStats(k);let idx=0;const isCu=k===ci,open=uo[k]!==undefined?!!uo[k]:isCu;
      const nodes=ITEMS.filter(i=>i.ci===k).map(it=>{const o=OFF[idx++%8],d=done(it),w=!d&&blocked(it),isCur=it.id===cur;
        const lock=!d&&!w&&!isCur&&!reached;if(isCur)reached=false;
        const cls=[it.kind==="m"?"mission":"",d?"done":isCur?"cur":w?"wait":"",lock?"locked":""].join(" ");
        const ic=d?(it.kind==="l"&&state.L[it.id].p?"👑":"✓"):w?"🔒":it.kind==="m"?"🛠️":"📖";
        return `<div class="nwrap${isCur?" curw":""}" style="transform:translateX(${o}px)"><button class="node ${cls}" data-it="${it.id}" aria-label="${esc((it.kind==="m"?"Missão: ":"Lição: ")+it.n+(d?" (feita)":lock?" (bloqueada)":""))}">${isCur?`<span class="bubble">${Object.keys(state.L).length?"Próximo":"Comece aqui"}</span>`:""}<span class="ic">${ic}</span></button><div class="nlabel${isCur?" cur":d?" done":""}">${it.n}</div></div>`}).join("");
      const end=`<div class="nwrap" style="transform:translateX(${OFF[idx%8]}px)"><button class="node ${ch.boss?"boss":"chest"} ${s.complete?"done":""}" data-ch="${k}"><span class="ic">${s.complete?(ch.boss?"💀":"🏆"):(ch.boss?"👹":"🎁")}</span></button><div class="nlabel">${s.complete?"Coletado +50":ch.boss?"Derrote o chefão":"Baú +50 XP"}</div></div>`;
      const its=ITEMS.filter(i=>i.ci===k),nl=its.filter(i=>i.kind==="l").length,nm=its.length-nl;
      const fold=s.complete?`✓ Capítulo concluído · toque para revisar`:s.d?`${s.n-s.d} ${s.n-s.d===1?"passo restante":"passos restantes"}`:`${nl} ${nl===1?"lição":"lições"} · ${nm} ${nm===1?"missão":"missões"}`;
      return `<div class="unit${open?"":" closed"}${s.complete?" done":""}${isCu?" curu":""}" id="u${k}" style="--uc:${u[0]};--ud:${u[1]}"><button class="uhead" style="background:${u[0]}" data-uh="${k}" aria-expanded="${open}"><div class="t"><small>Capítulo ${k+1} · ${ch.when}</small><b>${ch.ic} ${ch.n}</b><span class="build">🏗️ ${ch.build}</span></div><span class="prog">${s.complete?"✓":s.d+"/"+s.n}<small>${s.complete?"feito":"passos"}</small></span><span class="chev" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 5l4 4 4-4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button><div class="ufold"><span class="mini">${its.map(i=>`<i class="${done(i)?"on":""}"></i>`).join("")}</span><span>${fold}</span></div><div class="nodes">${nodes}${end}</div></div>`}).join("");
  }
  if(v==="treino"){
    $("ring").innerHTML=ring(tx,state.goal);$("gTitle").textContent=tx>=state.goal?"Meta batida! 🎉":"Meta diária";
    $("gSub").textContent=tx>=state.goal?`${tx} XP hoje.`:`Faltam ${state.goal-tx} XP · 🔥 ${st} dia${st===1?"":"s"}`;
    $("qTitle").textContent="Treino de hoje";$("qSub").textContent=`Tarefas do capítulo ${ci+1}: ${CH[ci].n}`;
    $("quests").innerHTML=dailyQuests().map(([k,q])=>{const on=qd.includes(k);return `<div class="q${on?" done":""}" data-q="${k}"><span class="ic">${q[0]}</span><div class="tx"><b>${q[1]}</b><span class="mut small">${q[2]} · +${XP.quest} XP</span></div><span class="chk">${on?"✓":""}</span></div>`}).join("");
    $("combo").className="combo"+(qd.length>=3?" on":"");$("combo").textContent=qd.length>=3?`💥 COMBO 3/3 · +${XP.combo} XP bônus`:`${qd.length}/3 · completa tudo = +${XP.combo} XP`;
    const w=waiting();$("waitWrap").style.display=w.length?"block":"none";
    $("wait").innerHTML=w.map(it=>`<div class="q" data-w="${it.id}"><span class="ic">🔒</span><div class="tx"><b>${it.n}</b><span class="mut small">Capítulo ${it.ci+1} · marque Aprovado no Perfil</span></div></div>`).join("");
    const sg=SKILLS.filter(s=>skOpen(s)&&skLv(s)<s.lv.length).sort((a,b)=>skLv(a)-skLv(b))[0];
    $("sideWrap").style.display=sg?"block":"none";
    if(sg){const n=skLv(sg);$("side").innerHTML=`<div class="q" data-sk="${sg.id}"><span class="ic">${sg.ic}</span><div class="tx"><b>${sg.n} · Nível ${n+1}</b><span class="mut small">${sg.lv[n].n} · +${XP.lesson+XP.skill} XP</span></div><span class="b3 blue sm">Começar</span></div>`}
    const now=new Date(),wd=now.getDay(),DL=["D","S","T","Q","Q","S","S"],week=[];for(let k=0;k<7;k++){const d=new Date(now);d.setDate(now.getDate()-wd+k);week.push(d)}
    const xs=week.map(d=>xpOnDay(iso(d))),mx=Math.max(state.goal,...xs);
    $("week").innerHTML=week.map((d,k)=>{const on=state.days[iso(d)],isT=iso(d)===t;return `<div class="wd${on?" on":""}${isT?" today":""}"><small>${DL[k]}</small><div class="c">${on?"🔥":d>now?"":"·"}</div></div>`}).join("");
    $("bars").innerHTML=xs.map(x=>`<div style="height:${x/mx*100}%;${x>=state.goal?"background:var(--ok)":""}"><span>${x||""}</span></div>`).join("");
    $("sStreak").textContent=st;$("sBest").textContent=bestStreak();
    $("sL").textContent=Object.keys(state.L).length+"/"+ITEMS.filter(i=>i.kind==="l").length;$("sM").textContent=Object.keys(state.M).length+"/"+ITEMS.filter(i=>i.kind==="m").length;
    $("goalChips").innerHTML=`<span class="lab">Sua meta diária</span>`+[[20,"Leve"],[50,"Regular"],[100,"Puxado"],[150,"Insano"]].map(([n,l])=>`<button class="chip${state.goal===n?" on":""}" data-g="${n}">${l} · ${n} XP</button>`).join("");
    $("boss").className="boss"+(bs.complete?" dead":"");
    $("boss").innerHTML=`<div class="face">${bs.complete?"💀":"👹"}</div><h3>Black Friday</h3><div class="small" style="opacity:.8">${bs.complete?"Derrotado. Pronto pra batalha ⚔️":"Cada lição e missão do capítulo "+(boss+1)+" = 1 golpe"}</div><div class="hpb"><i style="width:${(1-bs.d/bs.n)*100}%"></i></div><div class="small"><b>HP ${bs.n-bs.d}/${bs.n}</b> · ${dl>0?dl+" dias p/ batalha":"é hoje!"}</div>`;
  }
  if(v==="habil"){
    const g=skGot(),tt=skTotal();$("powTxt").textContent=`${g}/${tt} níveis`;$("powBar").style.width=(g/tt*100)+"%";
    $("skills").innerHTML=SKILLS.map(s=>{const n=skLv(s),o=skOpen(s),mx=n>=s.lv.length;
      return `<button class="sk${o?"":" lock"}${mx?" max":""}" style="--sc:${s.color[0]}" data-sk="${s.id}"><span class="ic">${o?s.ic:"🔒"}</span><small>${s.tag}</small><b>${s.n}</b><div class="pips">${s.lv.map((_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div><span class="mut small">${o?(mx?"Maestria ✓":"Nível "+(n+1)):"Após cap. "+s.unlock}</span></button>`}).join("");
  }
  if(v==="perfil"){
    $("pAv").textContent=c.av;$("pName").textContent=`${c.name} · LV ${li+1}`;$("pDesc").textContent=[LV[1],state.B.nicho||c.nicho].filter(Boolean).join(" · ");
    $("pBar").style.width=(NX?(xp-LV[0])/(NX[0]-LV[0])*100:100)+"%";$("pNext").textContent=NX?`${xp} XP · faltam ${NX[0]-xp} p/ ${NX[1]}`:`${xp} XP · nível máximo`;
    $("meta").innerHTML=metaHTML(false)+`<div class="mut small" style="margin-top:8px">A trilha constrói a operação, as habilidades aprofundam, os marcos reais provam.</div>`;
    $("ficha").innerHTML=setupList().map(x=>`<div class="frow"><span class="ic">${x[1]}</span><b>${x[2]}</b><span class="s${x[3]?"":" no"}">${x[3]?"✓":"pendente"}</span></div>`).join("")+
      `<div style="padding:10px 0"><div class="mut small" style="font-weight:900">Status no programa</div><div class="seg">${["Não enviada","Enviada","Aprovado"].map((l,i)=>`<button class="chip${c.prog===i?" on":""}" data-pp="${i}">${l}</button>`).join("")}</div>
      <button class="b3 ghost sm" id="edC" style="margin-top:10px">Editar personagem</button></div>`;
    const ent=Object.entries(INPUTS),fil=ent.filter(([k])=>(state.B[k]||"").trim()),nxi=ent.find(([k])=>!(state.B[k]||"").trim());
    $("ops").innerHTML=`<div class="card" style="padding:12px 14px"><div style="display:flex;justify-content:space-between;font-weight:900"><span>🏗️ Peças construídas</span><span>${fil.length}/${ent.length}</span></div><div class="pbar" style="margin-top:8px"><i style="width:${fil.length/ent.length*100}%;background:var(--ok)"></i></div>${nxi?`<div class="mut small" style="margin-top:6px">Próxima peça: ${esc(nxi[1][0])} — missão “${esc(nxi[1][1])}”</div>`:""}</div>`+
      fil.map(([k,[lab]])=>`<div class="opr"><small>${lab}</small><div>${esc(state.B[k].trim())}</div></div>`).join("");
    const msd=MILESTONES.filter(m=>state.ms[m[0]]),msp=MILESTONES.filter(m=>!state.ms[m[0]]),msl=UIX.mAll?MILESTONES:[...msd,...msp.slice(0,3)];
    $("msMore").textContent=UIX.mAll?"Mostrar menos":`Ver todos os ${MILESTONES.length} marcos`;$("msMore").style.display=msl.length<MILESTONES.length||UIX.mAll?"block":"none";
    $("ms").innerHTML=msl.map(m=>{const v=state.ms[m[0]];return `<div class="q${v?" done":""}" data-m="${m[0]}"><span class="ic">${m[1]}</span><div class="tx"><b>${m[2]}</b><span class="mut small">${v?"✓ "+new Date(v+"T12:00:00").toLocaleDateString("pt-BR"):m[3]}</span></div><span class="rw">+${m[4]}</span><span class="chk">${v?"✓":""}</span></div>`}).join("");
    $("bdSide").textContent=`${got.length}/${bl.length}`;
    const bls=[...bl].sort((a,b)=>b[4]-a[4]),bshow=UIX.bAll?bls:bls.slice(0,Math.max(6,Math.ceil(got.length/3)*3));
    $("bdMore").textContent=UIX.bAll?"Mostrar menos":`Ver todas as ${bl.length} conquistas`;$("bdMore").style.display=bls.length>bshow.length||UIX.bAll?"block":"none";
    $("badges").innerHTML=bshow.map(b=>`<div class="bd${b[4]?" on":""}" data-b="${b[0]}"><div class="ic">${b[1]}</div><b>${b[2]}</b></div>`).join("");
    const lo=UIX.lAll?0:Math.max(0,li-1),hi=UIX.lAll?LEVELS.length:Math.min(LEVELS.length,li+3);
    $("lvMore").textContent=UIX.lAll?"Mostrar menos":`Ver os ${LEVELS.length} níveis`;
    $("levels").innerHTML=LEVELS.slice(lo,hi).map((l,j)=>{const k=j+lo;return `<div class="lvrow${k===li?" on":k<li?" got":""}"><span class="n">${k+1}</span><span>${l[1]}</span><span class="x">${k<=li?"✓":l[0]+" XP"}</span></div>`}).join("");
  }
  if(lastXP!==null&&xp>lastXP){if(!R)toast(`+${xp-lastXP} XP`,"xp");
    const nb=got.filter(b=>!lastB.includes(b[0]));nb.forEach(b=>toast(`${b[1]} ${b[2]} desbloqueada`));if(nb.length&&!R)confetti(70);
    if(li>lvOf(lastXP)){$("lvupN").textContent=li+1;$("lvupT").textContent=LV[1];$("lvupP").textContent=LV[2];setTimeout(()=>{$("lvup").classList.add("on");confetti(170)},200)}}
  lastXP=xp;lastB=got.map(b=>b[0]);
}

/* ---------- eventos ---------- */
const on=(id,sel,fn)=>$(id).addEventListener("click",e=>{const el=e.target.closest(sel);if(el&&$(id).contains(el))fn(el,e)});
on("path","[data-it]",el=>{const it=ITEMS.find(i=>i.id===el.dataset.it);if(el.classList.contains("locked"))return toast("Complete o passo anterior");openItem(it)});
on("path","[data-ch]",el=>chapterSheet(+el.dataset.ch));
on("path","[data-uh]",el=>{const k=+el.dataset.uh,u=$("u"+k),open=u.classList.contains("closed");state.ui=state.ui||{};state.ui.open=state.ui.open||{};state.ui.open[k]=open;save();u.classList.toggle("closed",!open);el.setAttribute("aria-expanded",open);if(open)u.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
$("startBtn").onclick=()=>{const nx=nextItem();if(nx)openItem(nx,true);else go("habil")};
on("quests","[data-q]",el=>{const t=today(),k=el.dataset.q;let a=state.q[t]||[];a=a.includes(k)?a.filter(x=>x!==k):[...a,k];state.q[t]=a;if(a.includes(k))markDay();save();render()});
on("wait","[data-w]",el=>waitSheet(ITEMS.find(i=>i.id===el.dataset.w)));
on("side","[data-sk]",el=>{const sk=SKILLS.find(x=>x.id===el.dataset.sk);startSkill(sk,skLv(sk))});
on("skills","[data-sk]",el=>skillSheet(el.dataset.sk));
on("goalChips","[data-g]",el=>{state.goal=+el.dataset.g;save();render()});
on("ficha","[data-pp]",el=>{const p=+el.dataset.pp;state.char.prog=p;setDone("prog",p>=1);setDone("ap",p>=2);save();if(p===2){confetti(90);toast("Aprovado! Missões liberadas")}render()});
on("ficha","#edC",()=>{editing=true;openStep=null;go("personagem")});
on("ms","[data-m]",el=>{const k=el.dataset.m;if(state.ms[k])delete state.ms[k];else{state.ms[k]=today();markDay()}save();render()});
on("badges","[data-b]",el=>{const b=badgeList().find(x=>x[0]===el.dataset.b);openSheet(`<div style="text-align:center"><div style="font-size:70px;${b[4]?"":"filter:grayscale(1);opacity:.35"}">${b[1]}</div><h3>${b[2]}</h3><p>${b[3]}</p><span class="tg ${b[4]?"xp":""}">${b[4]?"✓ Desbloqueada · +25 XP":"🔒 Bloqueada · +25 XP"}</span><button class="b3 blue" style="margin-top:16px" id="bOk">OK</button></div>`);$("bOk").onclick=closeSheet});
$("bdMore").onclick=()=>{UIX.bAll=!UIX.bAll;render()};
$("msMore").onclick=()=>{UIX.mAll=!UIX.mAll;render()};
$("lvMore").onclick=()=>{UIX.lAll=!UIX.lAll;render()};
$("gq").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");let n=0;
  $("gloss").querySelectorAll(".gl").forEach(g=>{const hit=!q||g.dataset.s.includes(q);g.classList.toggle("hide",!hit);if(hit)n++});$("gEmpty").style.display=n?"none":"block"});
document.querySelector(".jump").addEventListener("click",e=>{const a=e.target.closest("[data-jump]");if(!a)return;e.preventDefault();$(a.dataset.jump).scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
$("editChar").onclick=()=>{editing=true;openStep=null;go("personagem")};

/* ---------- missões ---------- */
function renderMissions(){const ms=ITEMS.filter(i=>i.kind==="m"),cur=(nextItem()||{}).id,fil=(state.ui||{}).mf||"pend";
  const dn=ms.filter(done).length;$("mlTxt").textContent=dn+"/"+ms.length;$("mlBar").style.width=(dn/ms.length*100)+"%";
  $("mlFil").querySelectorAll("[data-mf]").forEach(b=>b.classList.toggle("on",b.dataset.mf===fil));
  let reached=true;const st={};ITEMS.forEach(it=>{const d=done(it),w=!d&&blocked(it),isCur=it.id===cur;st[it.id]=d?"done":isCur?"cur":w?"wait":reached?"open":"lock";if(isCur)reached=false});
  const nx=nextItem();$("mlNext").innerHTML=nx&&nx.kind==="l"?`<div class="q" data-mlnx="1" style="border-color:var(--blue)"><span class="ic">📖</span><div class="tx" style="min-width:0"><b>Antes: lição “${esc(plain(nx.n))}”</b><span class="mut small">As missões liberam em ordem, junto com a trilha.</span></div><span class="b3 blue sm">Abrir</span></div>`:"";
  const LB={done:"✓ Feita",cur:"Próxima",wait:"🔒 Aprovação",open:"Liberada",lock:"Depois"};
  let h="";CH.forEach((ch,ci)=>{const its=ms.filter(i=>i.ci===ci&&(fil==="all"||!done(i)));if(!its.length)return;
    h+=`<div class="mlh">${ch.ic} Capítulo ${ci+1} · ${ch.n}</div>`+its.map(it=>{const s=st[it.id],chk=state.MC[it.id]||[],nd=chk.filter(Boolean).length,ans=it.input?(state.B[it.input.k]||"").trim():"";
      return `<div class="q mrow ${s}" data-ml="${it.id}"><span class="ic">${s==="done"?"✅":s==="wait"?"🔒":"🛠️"}</span><div class="tx"><b>${esc(plain(it.n))}</b><small>${it.steps.length} passos${nd&&s!=="done"?` · ${nd} feitos`:""}${it.input?" · "+esc(it.input.label):""}</small>${ans?`<span class="ans">${esc(ans.split("\n")[0])}</span>`:""}</div><span class="st">${LB[s]}</span></div>`}).join("")});
  $("mlist").innerHTML=h||`<div class="card" style="text-align:center"><div style="font-size:40px">🏆</div><b>Todas as missões cumpridas</b><div class="mut small">Veja “Todas” para revisar.</div></div>`}
on("mlist","[data-ml]",el=>{const it=ITEMS.find(i=>i.id===el.dataset.ml);if(el.classList.contains("lock"))return toast("Complete os passos anteriores da trilha");openItem(it,true)});
on("mlNext","[data-mlnx]",()=>{const nx=nextItem();if(nx)openItem(nx,true)});
on("mlFil","[data-mf]",el=>{state.ui=state.ui||{};state.ui.mf=el.dataset.mf;save();renderMissions()});

/* ---------- kit ---------- */
$("gloss").innerHTML=Object.entries(GLOSS).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([k,g])=>`<div class="gl" data-s="${esc((g[0]+" "+g[1]).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""))}"><b>${g[0]}</b><span>${g[1]}</span></div>`).join("")+`<div class="gempty" id="gEmpty" style="display:none">Nenhum termo encontrado.</div>`;
const DEFN=[["Cozinha / utilidades",4,2,5,3,5],["Ferramentas / casa",4,3,4,3,4],["Eletrônicos / gadgets",1,5,5,3,4],["Pet",4,2,4,3,4],["Beleza / cuidados",5,2,5,3,4]];
let niches=state.niches||DEFN.map(r=>[...r]);
function renderScore(){const tots=niches.map(n=>n.slice(1).reduce((a,b)=>a+(+b||0),0)),mx=Math.max(...tots);
  document.querySelector("#score tbody").innerHTML=niches.map((n,i)=>`<tr class="${tots[i]===mx?"best":""}"><td style="min-width:110px"><input data-i="${i}" data-k="0" value="${esc(n[0])}"></td>${n.slice(1).map((v,k)=>`<td><input type="number" min="1" max="5" data-i="${i}" data-k="${k+1}" value="${v}"></td>`).join("")}<td class="tot">${tots[i]}</td></tr>`).join("")}
document.querySelector("#score").addEventListener("change",e=>{const inp=e.target.closest("input[data-i]");if(!inp)return;const i=+inp.dataset.i,k=+inp.dataset.k;niches[i][k]=k?Math.max(1,Math.min(5,+inp.value||1)):inp.value;state.niches=niches;save();renderScore()});
$("addNiche").onclick=()=>{niches.push(["Novo nicho",3,3,3,3,3]);state.niches=niches;save();renderScore()};
const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:Math.abs(v)<10?2:0});
function calc(){const c=+$("c").value,v=+$("v").value/100,t=+$("t").value,p=+$("p").value/100,r=+$("r").value/100;
  $("oC").textContent=c;$("oV").textContent=(v*100).toFixed(1)+"%";$("oT").textContent=brl(t);$("oP").textContent=(p*100)+"%";$("oR").textContent=(r*100)+"%";
  const sales=c*30*v*(1-r),per=t*p,tot=sales*per,epc=tot/(c*30);
  $("total").textContent=brl(tot);$("sales").textContent=Math.round(sales);$("perSale").textContent=brl(per);$("epc").textContent=brl(epc);
  $("roas").textContent=p>0?(1/p).toFixed(2).replace(".",","):"—";$("cpcm").textContent=brl(t*p*v);
  $("need").textContent=epc>0?Math.ceil(1000/(epc*30)):"—";
  const a=+$("a").value,fx=+$("fx2").value,gmv=sales*t,inv=a*1.12+fx,luc=tot-inv,f2=x=>x.toFixed(2).replace(".",",");
  $("oA").textContent=brl(a);$("oF").textContent=brl(fx);$("gmv").textContent=brl(gmv);
  $("rg").textContent=a>0?f2(gmv/a):"—";$("rc").textContent=a>0?f2(tot/a):"—";
  $("inv").textContent=brl(inv);$("luc").textContent=brl(luc);$("luc").style.color=luc<0?"var(--red)":"var(--ok)";
  $("roi").textContent=inv>0?Math.round(luc/inv*100)+"%":"—";$("roi").style.color=luc<0?"var(--red)":"var(--ok)"}
const SIMK=["c","v","t","p","r","a","fx2"];
if(state.sim)SIMK.forEach(id=>{if(state.sim[id]!=null)$(id).value=state.sim[id]});
SIMK.forEach(id=>$(id).oninput=()=>{state.sim=state.sim||{};state.sim[id]=$(id).value;save();calc()});
$("simReset").onclick=()=>{delete state.sim;save();SIMK.forEach(id=>{const el=$(id);el.value=el.defaultValue});calc()};
$("reset").onclick=()=>{const b=$("reset");if(b.dataset.c){state=fresh();niches=DEFN.map(r=>[...r]);save();SIMK.forEach(id=>{const el=$(id);el.value=el.defaultValue});calc();RET=null;lastXP=null;delete b.dataset.c;b.textContent="Zerar progresso";b.className="b3 ghost";renderScore();go("personagem")}
  else{b.dataset.c=1;b.textContent="Toque de novo p/ confirmar";b.className="b3 red";setTimeout(()=>{if(b.dataset.c){b.textContent="Zerar progresso";b.className="b3 ghost";delete b.dataset.c}},3000)}};

renderScore();calc();go(location.hash.slice(1)||"trilha");
setTimeout(()=>{const n=document.querySelector(".node.cur");if(n&&curView()==="trilha"&&n.getBoundingClientRect().top>innerHeight)n.scrollIntoView({block:"center"})},150);

