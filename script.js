// CONFIGURAÇÃO: edite os dados reais antes de publicar.
const CONFIG = {
    whatsapp: '5581993311651', // 55 + DDD + número, somente dígitos
    // Endereço exibido na seção de contato.
    address: 'Av. Dr. Francisco Correia, 1981 – São Lourenço da Mata, PE',
    // Horário reservado para configuração futura.
    hours: 'Horário a informar',
    // Link do Google Maps.
    maps: 'https://www.google.com/maps/search/?api=1&query=Av.%20Dr.%20Francisco%20Correia%2C%201981%2C%20S%C3%A3o%20Louren%C3%A7o%20da%20Mata%2C%20PE',
    // Texto de garantia exibido ao cliente.
    warranty: 'Consulte as condições e os prazos de garantia aplicáveis ao serviço.',
    reviews: [], // ex.: {name:'Nome autorizado', stars:5, text:'Depoimento real'}
    // Cada serviço contém: ícone Lucide, título e descrição.
    services: [
        ['smartphone', 'Troca de tela', 'Consulte opções para telas danificadas.'],
        ['battery-charging', 'Troca de bateria', 'Avaliação de autonomia e carregamento.'],
        ['plug', 'Conector de carga', 'Avaliação de falhas de conexão.'],
        ['camera', 'Câmeras', 'Diagnóstico de falhas de imagem.'],
        ['mic', 'Áudio e microfone', 'Avaliação de problemas de som.'],
        ['refresh-cw', 'Software', 'Consulte soluções para falhas do sistema.'],
        ['sparkles', 'Limpeza e manutenção', 'Cuidados preventivos para seu aparelho.'],
        ['search', 'Diagnóstico técnico', 'Identificação do problema apresentado.']
    ]
};
// Funções auxiliares para localizar elementos e criar cartões.
// Atalho para buscar um elemento pelo id no HTML.
const $ = id => document.getElementById(id);
// Cria um elemento HTML e preenche texto e classe sem interpretar HTML externo.
function node(tag, text, cls) {
    // Cria a tag solicitada na memória antes de inserir na página.
    const el = document.createElement(tag);
    // Só preenche o texto quando ele foi informado.
    if (text)
        el.textContent = text;
    // Só aplica a classe CSS quando ela foi informada.
    if (cls)
        el.className = cls;
    // Devolve o elemento pronto para ser utilizado.
    return el;
}
// Monta um cartão com ícone, título e descrição.
function card(icon, title, description) {
    // Cria o contêiner do cartão com a classe panel.
    const el = node('article', '', 'panel');
    // Cria a tag reservada ao ícone.
    const i = node('i');
    // Escolhe o ícone pelo nome na biblioteca Lucide.
    i.setAttribute('data-lucide', icon);
    // Insere os três componentes dentro do cartão.
    el.append(i, node('h3', title), node('p', description));
    // Devolve o elemento pronto para ser utilizado.
    return el;
}
// Renderização dos serviços e garantias.
CONFIG.services.forEach(([icon, title, description]) => { $('service-grid').append(card(icon, title, description));
    });
[['shield-check', 'Qualidade', 'Compromisso com o cuidado em cada etapa.'],
        ['clipboard-check', 'Transparência', 'Informações claras sobre o serviço.'],
        ['lock', 'Segurança', 'Responsabilidade no manuseio do aparelho.'],
        ['headphones', 'Suporte', 'Canal de contato para dúvidas após o atendimento.']].forEach(x => $('guarantee').append(card(...x)));
// Dados de contato e condições de garantia.
$('warranty-text').textContent = CONFIG.warranty;
$('address').textContent = CONFIG.address;
if (CONFIG.maps) {
    $('map').href = CONFIG.maps;
    $('map').hidden = false;
}
// Exibição de avaliações reais cadastradas na configuração.
if (!CONFIG.reviews.length) {
    $('reviews').append(card('message-square', 'Sua opinião importa', 'Em breve, este espaço poderá reunir avaliações reais e autorizadas de nossos clientes.'));
}
else
    CONFIG.reviews.forEach(r => $('reviews').append(card('star', r.name, `${'★'.repeat(Math.max(0, Math.min(5, Number(r.stars) || 0)))} — ${r.text}`)));
// WhatsApp: validação do número e mensagem padrão.
// Confere se o telefone começa com 55 e contém DDD e número.
const validPhone = /^55\d{10,11}$/.test(CONFIG.whatsapp);
// Codifica a mensagem para que espaços e acentos funcionem no link.
const wa = msg => 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg);
if (validPhone)
    document.querySelectorAll('.wa').forEach(a => {
        a.href = wa('Olá, NEW CELL! 👋\n\nVim pelo site e gostaria de solicitar um orçamento para o reparo do meu celular. Poderia me ajudar?');
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    });
// Menu responsivo, navegação, ano e animações.
// Abre ou fecha o menu e atualiza os atributos de acessibilidade.
// Recebe true para abrir o menu ou false para fechar.
function menu(open) {
    // Alterna a classe open que controla a visibilidade no CSS.
    $('links').classList.toggle('open', open);
    // Atualiza a informação do botão para leitores de tela.
    $('menu').setAttribute('aria-expanded', String(open));
    // Atualiza a informação do botão para leitores de tela.
    $('menu').setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
$('menu').onclick = () => menu(!$('links').classList.contains('open'));
document.querySelectorAll('nav a').forEach(a => a.onclick = () => menu(false));
document.addEventListener('keydown', e => {
    if (e.key === 'Escape')
        menu(false);
});
// Atualiza automaticamente o ano do rodapé.
$('year').textContent = new Date().getFullYear();
window.addEventListener('scroll', () => { $('top').hidden = window.scrollY < 500; }, { passive: true });
$('top').onclick = () => window.scrollTo({ top: 0, behavior: 'auto' });
if ('IntersectionObserver' in window) {
    // Cria um observador para detectar seções que entram na tela.
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            // Aplica a classe CSS que ativa a animação.
            e.target.classList.add('reveal');
            // Para de observar uma seção depois da animação.
            observer.unobserve(e.target);
        }
    }), { threshold: .08 });
    document.querySelectorAll('.section').forEach(el => observer.observe(el));
}
if (window.lucide)
    window.lucide.createIcons();
// Seleção de estrelas no formulário de avaliação.
$('review-form').addEventListener('change', () => { const n = Number(new FormData($('review-form')).get('nota')); document.querySelectorAll('.stars label').forEach((el, i) => el.classList.toggle('selected', i < n));
    });
// Envio de avaliação pelo WhatsApp, com alternativa pelo Instagram.
$('review-form').addEventListener('submit', e => {
    // Impede o envio padrão e permite encaminhar pelo WhatsApp.
    e.preventDefault();
    // Lê os valores preenchidos no formulário.
    const d = new FormData(e.target);
    // Monta a mensagem com os dados informados pelo cliente.
    const msg = `Olá, NEW CELL! Minha avaliação:\nNome: ${d.get('nome')}\nNota: ${d.get('nota')}/5\nComentário: ${d.get('comentario')}\nAutorizo a publicação do meu nome e comentário.`;
    if (validPhone) {
        $('review-status').textContent = 'Revise e envie sua mensagem no WhatsApp.';
        // Abre o WhatsApp com a mensagem preenchida.
        window.location.href = wa(msg);
    }
    else {
        $('review-message').value = msg;
        $('review-fallback').hidden = false;
        $('review-status').textContent = 'Copie a mensagem abaixo e envie pelo Direct do Instagram. A avaliação ainda não foi enviada.';
        $('review-message').focus();
        $('review-message').select();
    }
});
// Orientações iniciais do diagnóstico: edite as opções e respostas aqui.
const diagnostics = [['Tela quebrada', 'Pode ser necessária a troca da tela. Evite pressionar o vidro.'],
        ['Bateria descarregando rápido', 'A bateria e o consumo de energia precisam ser avaliados. Se estiver estufada, desligue o aparelho e não carregue.'],
        ['Não carrega', 'O cabo, carregador, conector ou circuito podem estar envolvidos.'],
        ['Não liga', 'É necessária uma avaliação técnica.'],
        ['Travamentos', 'Pode estar relacionado ao armazenamento ou sistema.'],
        ['Problemas no áudio', 'Os componentes de áudio precisam ser avaliados.']];
diagnostics.forEach(([q]) => $('smart-problem').append(new Option(q, q)));
// Mostra a orientação inicial para o problema escolhido.
function tip() { $('smart-tip').textContent = diagnostics.find(x => x[0] === $('smart-problem').value)[1] + ' Orientação inicial, não diagnóstico definitivo.'; }
// Atualiza a orientação quando o cliente troca o problema.
$('smart-problem').onchange = tip;
// Exibe a orientação inicial assim que a página carrega.
tip();
$('smart').onsubmit = e => { e.preventDefault(); location.href = wa(`Olá, NEW CELL! 👋\nGostaria de solicitar um orçamento.\nMarca: ${$('smart-brand').value}\nModelo: ${$('smart-model').value}\nProblema: ${$('smart-problem').value}`); };
// Mensagem específica para solicitar avaliação de desbloqueio.
$('unlock-contact').href = wa("Olá, NEW CELL! 👋\n\nVim pelo site e gostaria de solicitar uma avaliação e orçamento para desbloqueio do meu celular. Poderia me ajudar?");
