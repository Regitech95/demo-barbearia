// Navalha & Brasa Barbearia — projeto demonstrativo de portfólio.
// Para adaptar a uma barbearia real: troque o número abaixo pelo WhatsApp
// oficial (código do país + DDD + número, só dígitos) e ajuste os
// serviços, planos do clube e horários nas listas a seguir.
const WHATSAPP = "5500000000000"; // número fictício demonstrativo

const SERVICOS = [
  { id: "corte-social", nome: "Corte social clássico", categoria: "Cortes", preco: 45, duracao: "40 min",
    descricao: "Laterais alinhadas na tesoura e máquina, risca marcada e acabamento limpo para o dia a dia e o trabalho." },
  { id: "degrade-navalhado", nome: "Degradê navalhado", categoria: "Cortes", preco: 55, duracao: "45 min", destaque: "Mais procurado",
    descricao: "Degradê nas laterais com acabamento na navalha e topo texturizado, finalizado com pomada." },
  { id: "buzz-maquina", nome: "Buzz — máquina altura única", categoria: "Cortes", preco: 35, duracao: "25 min",
    descricao: "Corte curto e prático em altura única, com contorno caprichado. Zero trabalho em casa." },
  { id: "corte-desenho", nome: "Corte com desenho / risco", categoria: "Cortes", preco: 60, duracao: "50 min",
    descricao: "Corte completo com risco ou desenho simples na lateral, combinado com o barbeiro antes de começar." },
  { id: "barba-desenhada", nome: "Barba desenhada na navalha", categoria: "Barba", preco: 40, duracao: "35 min", destaque: "Mais procurado",
    descricao: "Contorno desenhado na navalha, alinhamento das bochechas e do pescoço e finalização com óleo de barba." },
  { id: "barba-toalha-quente", nome: "Barba com toalha quente", categoria: "Barba", preco: 50, duracao: "45 min",
    descricao: "Ritual completo: toalha quente, espuma, navalha no contorno e massagem rápida no rosto no fim." },
  { id: "acabamento-contorno", nome: "Só acabamento e contorno", categoria: "Barba", preco: 25, duracao: "20 min",
    descricao: "Manutenção rápida entre visitas: contorno da barba, pescoço e costeletas alinhados." },
  { id: "combo-corte-barba", nome: "Combo corte + barba", categoria: "Combos", preco: 79, duracao: "1h15", destaque: "Mais procurado",
    descricao: "O completo da casa: corte à sua escolha, barba desenhada na navalha e finalização, numa visita só." },
  { id: "combo-completo", nome: "Combo completo — corte, barba e lavagem", categoria: "Combos", preco: 89, duracao: "1h30",
    descricao: "Corte, barba desenhada, lavagem com massagem no couro cabeludo e finalização com pomada." },
  { id: "combo-pai-filho", nome: "Combo pai e filho", categoria: "Combos", preco: 79, duracao: "1h",
    descricao: "Dois cortes em sequência, um para cada um, com o mesmo barbeiro e horário reservado." },
  { id: "lavagem-finalizacao", nome: "Lavagem e finalização", categoria: "Cuidados", preco: 25, duracao: "20 min",
    descricao: "Lavagem com massagem no couro cabeludo e modelagem do cabelo para sair pronto da cadeira." },
  { id: "pigmentacao-barba", nome: "Pigmentação de barba", categoria: "Cuidados", preco: 45, duracao: "30 min",
    descricao: "Disfarce temporário de falhas e fios brancos da barba, com tom combinado antes da aplicação." }
];

/* Clube de assinatura demonstrativo: planos mensais fictícios.
   Nesta página nenhuma cobrança recorrente real é criada; o contador
   de cortes restantes é uma simulação salva só neste navegador. */
const PLANOS = [
  { id: "clube-essencial", nome: "Essencial", precoDe: 110, preco: 89, destaque: false, cortes: 2,
    descricao: "Para manter o corte em dia sem pensar em cada visita.",
    itens: ["2 cortes por mês incluídos", "Acabamento de contorno entre cortes", "10% de desconto na barba desenhada", "Horário prioritário na agenda"] },
  { id: "clube-classico", nome: "Clássico", precoDe: 220, preco: 139, destaque: true, cortes: 4,
    descricao: "O plano de quem corta toda semana e não abre mão da barba alinhada.",
    itens: ["4 cortes por mês incluídos", "2 barbas desenhadas por mês", "Lavagem e finalização incluídas", "Horário prioritário e lembrete de retorno"] },
  { id: "clube-premium", nome: "Premium", precoDe: 380, preco: 199, destaque: false, cortes: 8,
    descricao: "Para quem quer estar sempre alinhado, com o ritual completo da casa.",
    itens: ["Até 8 cortes por mês incluídos", "Barba com toalha quente toda semana", "Pigmentação de barba mensal incluída", "Primeira escolha nos horários de sábado"] }
];

/* Avaliação gratuita do estilo na primeira visita: valor zero
   demonstrativo. O fluxo de agendamento trata esse item sem
   etapa de pagamento. */
const AVALIACAO = { id: "avaliacao-gratuita", nome: "Avaliação gratuita do estilo — primeira visita", preco: 0, duracao: "15 min" };

/* Barbeiros fictícios, só para demonstrar a escolha no agendamento
   e o "meu barbeiro" favorito salvo neste navegador. */
const PROFISSIONAIS = [
  { id: "sem-preferencia", nome: "Sem preferência" },
  { id: "rafael", nome: "Rafael (barbeiro demonstrativo)", especialidade: "Degradê e acabamento na navalha",
    descricao: "Especialista fictício em degradê navalhado, risco marcado e finalização com pomada fosca." },
  { id: "diego", nome: "Diego (barbeiro demonstrativo)", especialidade: "Barba desenhada e toalha quente",
    descricao: "Especialista fictício em barba desenhada, ritual com toalha quente e alinhamento do contorno." },
  { id: "thiago", nome: "Thiago (barbeiro demonstrativo)", especialidade: "Corte social clássico e tesoura",
    descricao: "Especialista fictício em corte social, laterais na tesoura e visual alinhado para o trabalho." }
];

const HORARIOS_SEMANA = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
const HORARIOS_SABADO = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const gradeServicos = document.getElementById("gradeServicos");
const filtrosEl = document.getElementById("filtros");
const contagemEl = document.getElementById("contagem");
const vazioEl = document.getElementById("vazio");
const campoServico = document.getElementById("campoServico");
const campoProfissional = document.getElementById("campoProfissional");
const notaAvaliacao = document.getElementById("notaAvaliacao");
const textoEnviarAgendamento = document.getElementById("textoEnviarAgendamento");
const campoData = document.getElementById("campoData");
const campoHorario = document.getElementById("campoHorario");
const campoNome = document.getElementById("campoNome");
const campoObs = document.getElementById("campoObs");
const formErro = document.getElementById("formErro");
const resumoEl = document.getElementById("resumo");
const agendaGrade = document.getElementById("agendaGrade");
const agendaPeriodo = document.getElementById("agendaPeriodo");
const agendaFeedback = document.getElementById("agendaFeedback");
const agendaBarbeiroNome = document.getElementById("agendaBarbeiroNome");
const agendaSemPreferencia = document.getElementById("agendaSemPreferencia");
const agendaSemanaAnterior = document.getElementById("agendaSemanaAnterior");
const agendaSemanaProxima = document.getElementById("agendaSemanaProxima");

/* Filtro lembrado neste navegador, validado contra as categorias reais. */
function categoriaSalva() {
  try {
    const salva = localStorage.getItem("navalha-brasa-demo-filtro");
    const validas = ["Todos", ...new Set(SERVICOS.map((s) => s.categoria))];
    if (validas.includes(salva)) return salva;
  } catch { /* sem armazenamento: começa em Todos */ }
  return "Todos";
}
let categoriaAtiva = categoriaSalva();

/* ---------- Serviços ---------- */
function renderizarFiltros() {
  const categorias = ["Todos", ...new Set(SERVICOS.map((s) => s.categoria))];
  filtrosEl.innerHTML = categorias
    .map((cat) => `<button type="button" class="filtro${cat === categoriaAtiva ? " ativo" : ""}" data-categoria="${cat}" aria-pressed="${cat === categoriaAtiva}">${cat}</button>`)
    .join("");
  filtrosEl.querySelectorAll(".filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.categoria;
      try { localStorage.setItem("navalha-brasa-demo-filtro", categoriaAtiva); } catch { /* segue sem salvar */ }
      renderizarFiltros();
      renderizarServicos();
    });
  });
}

function renderizarServicos() {
  const lista = categoriaAtiva === "Todos"
    ? SERVICOS
    : SERVICOS.filter((s) => s.categoria === categoriaAtiva);

  gradeServicos.innerHTML = lista.map((s) => `
    <article class="cartao-servico">
      ${s.destaque ? `<span class="selo-destaque">${s.destaque}</span>` : ""}
      <span class="servico-categoria">${s.categoria}</span>
      <h3>${s.nome}</h3>
      <p>${s.descricao}</p>
      <div class="servico-rodape">
        <div class="servico-preco">
          <strong>${formatarPreco(s.preco)}</strong>
          <span>${s.duracao} de atendimento</span>
        </div>
        <button type="button" class="servico-agendar" data-agendar="${s.id}">Agendar</button>
      </div>
    </article>`).join("");

  contagemEl.textContent = lista.length === 1
    ? "1 serviço nesta categoria"
    : `${lista.length} serviços${categoriaAtiva === "Todos" ? "" : " nesta categoria"}`;
  vazioEl.hidden = lista.length > 0;

  gradeServicos.querySelectorAll("[data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
}

/* ---------- Clube de assinatura demonstrativo ---------- */
/* Contador demonstrativo de cortes restantes do plano: fica salvo só
   neste navegador (localStorage), sem conta e sem cobrança real. */
function cortesRestantes(plano) {
  try {
    const salvo = Number(localStorage.getItem(`navalha-brasa-demo-cortes-${plano.id}`));
    if (Number.isInteger(salvo) && salvo >= 0 && salvo <= plano.cortes) return salvo;
  } catch { /* navegador sem armazenamento: usa o total do plano */ }
  return plano.cortes;
}

function salvarCortesRestantes(plano, valor) {
  const limitado = Math.max(0, Math.min(plano.cortes, valor));
  try { localStorage.setItem(`navalha-brasa-demo-cortes-${plano.id}`, String(limitado)); } catch { /* segue sem salvar */ }
  const mostrador = document.getElementById(`cortes-restantes-${plano.id}`);
  if (mostrador) mostrador.textContent = String(limitado);
  const rotulo = document.getElementById(`cortes-rotulo-${plano.id}`);
  if (rotulo) rotulo.textContent = limitado === 1 ? "corte restante no mês" : "cortes restantes no mês";
  return limitado;
}

function renderizarClube() {
  document.getElementById("gradeClube").innerHTML = PLANOS.map((p) => {
    const restantes = cortesRestantes(p);
    return `
    <article class="cartao-plano${p.destaque ? " destaque" : ""}">
      ${p.destaque ? `<span class="selo-destaque">Mais escolhido</span>` : ""}
      <span class="servico-categoria">Clube de assinatura</span>
      <h3>Plano ${p.nome}</h3>
      <p>${p.descricao}</p>
      <p class="plano-cortes">${p.cortes} cortes incluídos por mês</p>
      <ul>${p.itens.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="contador-cortes" aria-label="Simulação de cortes restantes do plano ${p.nome}">
        <span class="contador-titulo">Simulação demonstrativa de uso</span>
        <div class="contador-linha">
          <button type="button" class="contador-botao" data-corte-menos="${p.id}" aria-label="Marcar um corte do plano ${p.nome} como usado">−</button>
          <strong class="contador-valor" aria-live="polite"><span id="cortes-restantes-${p.id}">${restantes}</span> <span id="cortes-rotulo-${p.id}">${restantes === 1 ? "corte restante no mês" : "cortes restantes no mês"}</span></strong>
          <button type="button" class="contador-botao" data-corte-mais="${p.id}" aria-label="Devolver um corte ao plano ${p.nome}">+</button>
        </div>
        <span class="contador-nota">Controle local de demonstração, salvo neste navegador. Numa barbearia real, o saldo viria do cadastro do assinante.</span>
      </div>
      <div class="plano-preco">
        <span class="de">${formatarPreco(p.precoDe)}</span>
        <strong>${formatarPreco(p.preco)}</strong><span class="plano-mes">/mês</span>
        <span>mensalidade demonstrativa — sem cobrança recorrente real nesta página</span>
      </div>
      <button type="button" class="botao ${p.destaque ? "botao-primario" : "botao-secundario"}" data-agendar="${p.id}">Quero este plano</button>
    </article>`;
  }).join("");

  document.querySelectorAll("#gradeClube [data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
  document.querySelectorAll("[data-corte-menos], [data-corte-mais]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = botao.dataset.corteMenos || botao.dataset.corteMais;
      const plano = PLANOS.find((p) => p.id === id);
      if (!plano) return;
      const atual = cortesRestantes(plano);
      salvarCortesRestantes(plano, atual + (botao.dataset.corteMais ? 1 : -1));
    });
  });
}

/* ---------- Agendamento ---------- */
function preencherProfissionais() {
  campoProfissional.innerHTML = PROFISSIONAIS
    .map((prof) => `<option value="${prof.id}">${prof.nome}</option>`)
    .join("");
  // "Meu barbeiro" favorito salvo neste navegador já vem pré-selecionado.
  campoProfissional.value = lerBarbeiroFavorito() || "sem-preferencia";
}

function profissionalSelecionado() {
  return PROFISSIONAIS.find((prof) => prof.id === campoProfissional.value) || PROFISSIONAIS[0];
}

function preencherOpcoesServico() {
  const opcoesServicos = SERVICOS
    .map((s) => `<option value="${s.id}">${s.nome} — ${formatarPreco(s.preco)} (${s.duracao})</option>`)
    .join("");
  const opcoesPlanos = PLANOS
    .map((p) => `<option value="${p.id}">Clube ${p.nome} — ${formatarPreco(p.preco)}/mês (${p.cortes} cortes incluídos)</option>`)
    .join("");
  campoServico.innerHTML = `
    <option value="">Escolha um serviço, combo ou plano do clube…</option>
    <optgroup label="Primeira visita"><option value="${AVALIACAO.id}">${AVALIACAO.nome} — R$ 0 (${AVALIACAO.duracao}, sem pagamento)</option></optgroup>
    <optgroup label="Serviços">${opcoesServicos}</optgroup>
    <optgroup label="Clube de assinatura (mensal demonstrativo)">${opcoesPlanos}</optgroup>`;
}

function buscarItem(id) {
  if (id === AVALIACAO.id) return { nome: AVALIACAO.nome, preco: 0, detalhe: AVALIACAO.duracao, gratuita: true };
  const servico = SERVICOS.find((s) => s.id === id);
  if (servico) return { nome: servico.nome, preco: servico.preco, detalhe: servico.duracao };
  const plano = PLANOS.find((p) => p.id === id);
  if (plano) return { nome: `Clube ${plano.nome} — assinatura mensal demonstrativa`, preco: plano.preco, detalhe: "mensalidade demonstrativa", cortes: plano.cortes, clube: true };
  return null;
}

function selecionarServico(id) {
  campoServico.value = id;
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
}

document.querySelectorAll(".js-avaliacao").forEach((botao) => {
  botao.addEventListener("click", () => selecionarServico(AVALIACAO.id));
});

function dataLocalISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function configurarDataMinima() {
  const hoje = new Date();
  campoData.min = dataLocalISO(hoje);
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + 60);
  campoData.max = dataLocalISO(limite);
}

function atualizarHorarios() {
  const valorAnterior = campoHorario.value;
  let horarios = [];
  let aviso = "Escolha…";

  if (campoData.value) {
    const [ano, mes, dia] = campoData.value.split("-").map(Number);
    const data = new Date(ano, mes - 1, dia);
    const diaSemana = data.getDay();
    if (diaSemana === 0) {
      aviso = "Domingo não atendemos";
    } else if (diaSemana === 6) {
      horarios = HORARIOS_SABADO;
    } else {
      horarios = HORARIOS_SEMANA;
    }
    // No dia de hoje, esconde horários que já passaram.
    if (campoData.value === dataLocalISO(new Date())) {
      const agora = new Date();
      horarios = horarios.filter((h) => {
        const [hh, mm] = h.split(":").map(Number);
        return hh > agora.getHours() || (hh === agora.getHours() && mm > agora.getMinutes());
      });
      if (horarios.length === 0 && diaSemana !== 0) aviso = "Sem horários restantes hoje";
    }
  }

  // Ocupados demonstrativos da agenda aparecem desabilitados no select,
  // para o campo de horário contar a mesma história que a grade da semana.
  const ocupados = campoData.value && horarios.length
    ? horariosOcupadosDemo(campoProfissional.value || "sem-preferencia", campoData.value)
    : new Set();
  campoHorario.innerHTML = `<option value="">${aviso}</option>` +
    horarios.map((h) => ocupados.has(h)
      ? `<option value="${h}" disabled>${h.replace(":", "h")} (ocupado — demonstrativo)</option>`
      : `<option value="${h}">${h.replace(":", "h")}</option>`).join("");
  const manteveAnterior = Boolean(valorAnterior) && horarios.includes(valorAnterior) && !ocupados.has(valorAnterior);
  if (manteveAnterior) campoHorario.value = valorAnterior;
  campoHorario.disabled = horarios.length === 0;
  return { horarioLimpo: Boolean(valorAnterior) && !manteveAnterior };
}

/* ---------- Agenda da semana (demonstrativa) ----------
   Mostra os horários livres/ocupados da semana do barbeiro escolhido
   (incluindo o favorito pré-selecionado). Nesta demonstração os
   ocupados são fictícios, gerados nesta página de forma determinística
   (hash de barbeiro + data + horário, sem sorteio): o mesmo barbeiro,
   dia e horário mostram sempre o mesmo estado ao recarregar. Num
   projeto real, a agenda viria do sistema da barbearia e a confirmação
   final seguiria no WhatsApp. */

/* AGENDA-DEMO-INICIO: lógica pura, sem DOM (testável isolada) */
function hashAgendaDemo(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function analisarDataISO(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

function formatarISODeData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

function somarDiasISO(iso, dias) {
  const data = analisarDataISO(iso);
  data.setDate(data.getDate() + dias);
  return formatarISODeData(data);
}

function segundaDaSemanaISO(iso) {
  const data = analisarDataISO(iso);
  data.setDate(data.getDate() - ((data.getDay() + 6) % 7));
  return formatarISODeData(data);
}

function gradeDoDiaISO(iso) {
  const diaSemana = analisarDataISO(iso).getDay();
  if (diaSemana === 0) return []; // domingo: fechado
  return diaSemana === 6 ? HORARIOS_SABADO : HORARIOS_SEMANA;
}

function instanteSlot(iso, horario) {
  const data = analisarDataISO(iso);
  const [hh, mm] = horario.split(":").map(Number);
  data.setHours(hh, mm, 0, 0);
  return data;
}

/* Ocupados demonstrativos de um barbeiro num dia: fração ocupada entre
   30% e 60% (varia por barbeiro/dia), com equilíbrio garantido nos
   horários futuros — pelo menos 2 livres quando há 2 ou mais futuros,
   e pelo menos 1 ocupado quando há 3 ou mais futuros. */
function horariosOcupadosBarbeiroDemo(profId, dataISO, agora) {
  const grade = gradeDoDiaISO(dataISO);
  if (!grade.length) return new Set();
  const fracaoOcupada = 0.3 + Math.floor(hashAgendaDemo(`${profId}|${dataISO}|dia`) * 31) / 100;
  const pontuacao = new Map(grade.map((h) => [h, hashAgendaDemo(`${profId}|${dataISO}|${h}`)]));
  const ocupados = new Set(grade.filter((h) => pontuacao.get(h) < fracaoOcupada));
  const futuros = grade.filter((h) => instanteSlot(dataISO, h) > agora);

  let livresFuturos = futuros.filter((h) => !ocupados.has(h)).length;
  if (futuros.length >= 2 && livresFuturos < 2) {
    futuros
      .filter((h) => ocupados.has(h))
      .sort((a, b) => pontuacao.get(a) - pontuacao.get(b))
      .forEach((h) => {
        if (livresFuturos < 2) { ocupados.delete(h); livresFuturos++; }
      });
  }
  if (futuros.length >= 3 && !futuros.some((h) => ocupados.has(h))) {
    const maiorPontuacao = [...futuros].sort((a, b) => pontuacao.get(b) - pontuacao.get(a))[0];
    ocupados.add(maiorPontuacao);
  }
  return ocupados;
}

/* "Sem preferência": o horário só aparece ocupado se todos os barbeiros
   estiverem ocupados nele; livre se pelo menos um estiver livre. */
function horariosOcupadosDemo(profId, dataISO, agora = new Date()) {
  const barbeiros = PROFISSIONAIS.filter((prof) => prof.id !== "sem-preferencia").map((prof) => prof.id);
  if (barbeiros.includes(profId)) return horariosOcupadosBarbeiroDemo(profId, dataISO, agora);
  const conjuntos = barbeiros.map((id) => horariosOcupadosBarbeiroDemo(id, dataISO, agora));
  return new Set(gradeDoDiaISO(dataISO).filter((h) => conjuntos.every((conjunto) => conjunto.has(h))));
}

function estadoSlotAgenda(profId, dataISO, horario, agora = new Date()) {
  const grade = gradeDoDiaISO(dataISO);
  if (!grade.length || !grade.includes(horario)) return "fechado";
  if (instanteSlot(dataISO, horario) <= agora) return "passado";
  return horariosOcupadosDemo(profId, dataISO, agora).has(horario) ? "ocupado" : "livre";
}
/* AGENDA-DEMO-FIM */

const DIAS_SEMANA_CURTOS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
let semanaAgendaInicio = segundaDaSemanaISO(dataLocalISO(new Date()));

function limitesAgenda() {
  const hojeISO = dataLocalISO(new Date());
  const limiteISO = somarDiasISO(hojeISO, 60); // mesmo limite do campo de data
  return {
    hojeISO,
    limiteISO,
    semanaMinima: segundaDaSemanaISO(hojeISO),
    semanaMaxima: segundaDaSemanaISO(limiteISO)
  };
}

function nomeBarbeiroAgenda() {
  const prof = profissionalSelecionado();
  return prof.id === "sem-preferencia"
    ? "todos os barbeiros (sem preferência)"
    : nomeCurtoProfissional(prof);
}

function fraseBarbeiroAgenda() {
  const prof = profissionalSelecionado();
  return prof.id === "sem-preferencia"
    ? "sem preferência de barbeiro"
    : `com ${nomeCurtoProfissional(prof)}`;
}

function formatarDiaMesCurto(iso) {
  return analisarDataISO(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
}

function renderizarAgenda() {
  const { hojeISO, limiteISO, semanaMinima, semanaMaxima } = limitesAgenda();
  if (semanaAgendaInicio < semanaMinima) semanaAgendaInicio = semanaMinima;
  if (semanaAgendaInicio > semanaMaxima) semanaAgendaInicio = semanaMaxima;

  const profId = campoProfissional.value || "sem-preferencia";
  agendaBarbeiroNome.textContent = nomeBarbeiroAgenda();
  agendaSemPreferencia.hidden = profId !== "sem-preferencia";
  agendaPeriodo.textContent =
    `${formatarDiaMesCurto(semanaAgendaInicio)} a ${formatarDiaMesCurto(somarDiasISO(semanaAgendaInicio, 6))}`;
  agendaSemanaAnterior.disabled = semanaAgendaInicio <= semanaMinima;
  agendaSemanaProxima.disabled = semanaAgendaInicio >= semanaMaxima;

  const agora = new Date();
  agendaGrade.innerHTML = DIAS_SEMANA_CURTOS.map((nomeDia, indice) => {
    const dataISO = somarDiasISO(semanaAgendaInicio, indice);
    const data = analisarDataISO(dataISO);
    const diaMes = `${String(data.getDate()).padStart(2, "0")}/${String(data.getMonth() + 1).padStart(2, "0")}`;
    const cabecalho = `
      <div class="agenda-dia-cabecalho">
        <span class="agenda-dia-nome">${nomeDia}</span>
        <span class="agenda-dia-data">${diaMes}</span>
        ${dataISO === hojeISO ? `<span class="agenda-hoje">Hoje</span>` : ""}
      </div>`;

    if (indice === 6) {
      return `<div class="agenda-dia agenda-dia-fechado">${cabecalho}<p class="agenda-fechado">Fechado</p></div>`;
    }
    if (dataISO > limiteISO) {
      return `<div class="agenda-dia">${cabecalho}<p class="agenda-fora-periodo">Fora do período de agendamento (até 60 dias)</p></div>`;
    }

    const botoes = gradeDoDiaISO(dataISO).map((horario) => {
      const estado = estadoSlotAgenda(profId, dataISO, horario, agora);
      const selecionado = estado === "livre" && campoData.value === dataISO && campoHorario.value === horario;
      const horaTexto = horario.replace(":", "h");
      const estadoTexto = selecionado ? "✓ Selecionado"
        : estado === "livre" ? "Livre"
        : estado === "ocupado" ? "Ocupado" : "Já passou";
      const rotulo = `${formatarDataBR(dataISO)}, às ${horaTexto} — ${selecionado ? "livre e selecionado"
        : estado === "livre" ? "livre"
        : estado === "ocupado" ? "ocupado (demonstrativo)" : "já passou"}`;
      return `<button type="button" class="agenda-slot agenda-slot-${estado}${selecionado ? " selecionado" : ""}"
        data-agenda-data="${dataISO}" data-agenda-horario="${horario}" aria-label="${rotulo}"
        ${estado === "livre" ? `aria-pressed="${selecionado}"` : "disabled"}>
        <span class="agenda-slot-hora">${horaTexto}</span>
        <span class="agenda-slot-estado">${estadoTexto}</span>
      </button>`;
    }).join("");
    return `<div class="agenda-dia${dataISO === hojeISO ? " agenda-dia-hoje" : ""}">${cabecalho}<div class="agenda-slots">${botoes}</div></div>`;
  }).join("");
}

function selecionarSlotAgenda(dataISO, horario) {
  campoData.value = dataISO;
  atualizarHorarios();
  campoHorario.value = horario;
  mostrarErro("");
  atualizarResumo();
  renderizarAgenda();
  agendaFeedback.textContent =
    `Horário selecionado: ${formatarDataBR(dataISO)}, às ${horario.replace(":", "h")}, ${fraseBarbeiroAgenda()}. Complete seus dados abaixo para continuar.`;
  // A grade é redesenhada; devolve o foco ao horário escolhido.
  const botao = agendaGrade.querySelector(`[data-agenda-data="${dataISO}"][data-agenda-horario="${horario}"]`);
  if (botao) botao.focus({ preventScroll: true });
}

/* Trocar o barbeiro redesenha a agenda dele; se o horário já escolhido
   estiver ocupado (demonstrativo) para o novo barbeiro, limpa a seleção. */
function aoTrocarBarbeiroAgenda() {
  const profId = campoProfissional.value || "sem-preferencia";
  let limpou = false;
  if (campoData.value && campoHorario.value &&
      estadoSlotAgenda(profId, campoData.value, campoHorario.value) !== "livre") {
    campoData.value = "";
    campoHorario.value = "";
    limpou = true;
  }
  atualizarHorarios();
  renderizarAgenda();
  atualizarResumo();
  if (limpou) {
    agendaFeedback.textContent =
      `O horário que estava selecionado não está livre na agenda demonstrativa de ${nomeBarbeiroAgenda()}, então a data e o horário foram limpos. Toque num horário livre da semana para escolher de novo.`;
  } else if (campoData.value && campoHorario.value) {
    agendaFeedback.textContent =
      `Agenda atualizada: ${formatarDataBR(campoData.value)}, às ${campoHorario.value.replace(":", "h")}, ${fraseBarbeiroAgenda()}, segue selecionado.`;
  } else {
    agendaFeedback.textContent = "";
  }
}

function sincronizarAgendaComData() {
  if (campoData.value) {
    const { semanaMinima, semanaMaxima } = limitesAgenda();
    let semana = segundaDaSemanaISO(campoData.value);
    if (semana < semanaMinima) semana = semanaMinima;
    if (semana > semanaMaxima) semana = semanaMaxima;
    semanaAgendaInicio = semana;
  }
  renderizarAgenda();
}

function navegarSemanaAgenda(dias, botao) {
  const { semanaMinima, semanaMaxima } = limitesAgenda();
  let destino = somarDiasISO(semanaAgendaInicio, dias);
  if (destino < semanaMinima) destino = semanaMinima;
  if (destino > semanaMaxima) destino = semanaMaxima;
  semanaAgendaInicio = destino;
  renderizarAgenda(); // navegar não apaga a seleção de data/horário
  if (botao.disabled) agendaPeriodo.focus({ preventScroll: true });
}

agendaSemanaAnterior.addEventListener("click", () => navegarSemanaAgenda(-7, agendaSemanaAnterior));
agendaSemanaProxima.addEventListener("click", () => navegarSemanaAgenda(7, agendaSemanaProxima));
agendaGrade.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-agenda-horario]");
  if (!botao || botao.disabled) return;
  selecionarSlotAgenda(botao.dataset.agendaData, botao.dataset.agendaHorario);
});

function formatarDataBR(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}

function atualizarResumo() {
  const item = buscarItem(campoServico.value);
  notaAvaliacao.hidden = !(item && item.gratuita);
  document.getElementById("campoQuandoPagar").hidden = Boolean(item && item.gratuita);
  textoEnviarAgendamento.textContent = item && item.gratuita
    ? "Confirmar avaliação gratuita pelo WhatsApp"
    : quandoPagarSelecionado() === "no-dia"
      ? "Confirmar agendamento — pagar no dia"
      : "Continuar para o pagamento (pagar agora)";
  if (!item) {
    resumoEl.classList.remove("visivel");
    resumoEl.innerHTML = "";
    return;
  }
  let texto = item.gratuita
    ? `Você escolheu <strong>${item.nome}</strong> — <strong>gratuita (R$ 0 demonstrativo, sem pagamento)</strong>`
    : `Você escolheu <strong>${item.nome}</strong> — ${formatarPreco(item.preco)}`;
  texto += `, com <strong>${profissionalSelecionado().nome}</strong>`;
  if (item.cortes) texto += ` (${item.cortes} cortes incluídos por mês, sem cobrança recorrente real nesta demonstração)`;
  if (campoData.value && campoHorario.value) {
    texto += `, com preferência para <strong>${formatarDataBR(campoData.value)} às ${campoHorario.value.replace(":", "h")}</strong>`;
  } else if (campoData.value) {
    texto += `, no dia <strong>${formatarDataBR(campoData.value)}</strong> — agora escolha o horário`;
  } else {
    texto += ` — agora escolha o dia e o horário`;
  }
  if (!item.gratuita) texto += ` — <strong>${rotuloQuandoPagar(item)}</strong>`;
  resumoEl.innerHTML = texto + ".";
  resumoEl.classList.add("visivel");
}

function mostrarErro(mensagem) {
  formErro.textContent = mensagem;
  formErro.hidden = !mensagem;
}

document.getElementById("formAgendar").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const item = buscarItem(campoServico.value);

  if (!item) {
    mostrarErro("Escolha um serviço, combo ou plano do clube para continuar.");
    campoServico.focus();
    return;
  }
  if (!campoData.value) {
    mostrarErro("Escolha a data de preferência.");
    campoData.focus();
    return;
  }
  const [ano, mes, dia] = campoData.value.split("-").map(Number);
  if (new Date(ano, mes - 1, dia).getDay() === 0) {
    mostrarErro("Não atendemos aos domingos. Escolha outro dia, por favor.");
    campoData.focus();
    return;
  }
  if ((campoData.min && campoData.value < campoData.min) ||
      (campoData.max && campoData.value > campoData.max)) {
    mostrarErro("Escolha uma data entre hoje e os próximos 60 dias, por favor.");
    campoData.focus();
    return;
  }
  if (!campoHorario.value) {
    mostrarErro("Escolha um horário livre na agenda da semana ou no campo de horário.");
    campoHorario.focus();
    return;
  }
  if (!gradeDoDiaISO(campoData.value).includes(campoHorario.value)) {
    mostrarErro("Esse horário não faz parte da grade desse dia. Escolha um horário livre na agenda da semana.");
    campoHorario.focus();
    return;
  }
  const estadoEscolhido = estadoSlotAgenda(
    campoProfissional.value || "sem-preferencia", campoData.value, campoHorario.value);
  if (estadoEscolhido === "passado") {
    mostrarErro("Esse horário já passou. Escolha um horário livre mais tarde na agenda da semana.");
    campoHorario.focus();
    return;
  }
  if (estadoEscolhido !== "livre") {
    mostrarErro(`Esse horário aparece como ocupado (demonstrativo) para ${nomeBarbeiroAgenda()}. Escolha um horário livre na agenda da semana.`);
    campoHorario.focus();
    return;
  }
  mostrarErro("");

  const nome = campoNome.value.trim();
  const obs = campoObs.value.trim();
  const linhas = [
    `Olá, Navalha & Brasa Barbearia! ${nome ? `Sou ${nome} e ` : ""}gostaria de agendar:`,
    "",
    `Serviço: ${item.nome} (${item.gratuita ? "gratuita — R$ 0, sem pagamento" : item.clube ? formatarPreco(item.preco) + "/mês demonstrativo" : formatarPreco(item.preco)})`,
    `Barbeiro: ${profissionalSelecionado().nome}`,
    `Data de preferência: ${formatarDataBR(campoData.value)}`,
    `Horário de preferência: ${campoHorario.value.replace(":", "h")}`
  ];
  if (obs) linhas.push(`Observações: ${obs}`);
  if (item.clube) linhas.push("Assinatura demonstrativa: sei que nenhuma cobrança recorrente real é feita nesta página.");
  linhas.push("", "Vi esse horário livre na agenda do site. Podem confirmar? Obrigado!");

  // Guarda a escolha para montar o lembrete na tela de confirmação.
  window.agendamentoDemo = {
    itemId: campoServico.value,
    servico: item.nome,
    profissional: profissionalSelecionado().nome,
    data: formatarDataBR(campoData.value),
    dataISO: campoData.value,
    horario: campoHorario.value.replace(":", "h"),
    nome,
    gratuita: Boolean(item.gratuita)
  };

  const aoEnviarWhats = () => {
      const finais = [...linhas];
      if (window.formaPagamentoDemo) finais.splice(finais.length - 2, 0, `Pagamento: ${window.formaPagamentoDemo}`);
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(finais.join("\n"))}`;
      window.open(url, "_blank", "noopener");
    };
  const aoNovoPedido = () => {
    window.formaPagamentoDemo = "";
    document.getElementById("formAgendar").reset();
    preencherProfissionais(); // favorito salvo volta pré-selecionado, com a agenda dele
    semanaAgendaInicio = limitesAgenda().semanaMinima;
    agendaFeedback.textContent = "";
    atualizarHorarios();
    renderizarAgenda();
    atualizarResumo();
  };

  if (item.gratuita) {
    // Valor zero: nenhuma cobrança, nenhum Pix/cartão — só a confirmação.
    window.formaPagamentoDemo = "Avaliação gratuita (demonstrativo) — sem pagamento";
    abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido);
    return;
  }

  window.quandoPagarDemo = quandoPagarSelecionado();
  if (window.quandoPagarDemo === "no-dia") {
    // Só agenda agora e paga no dia: confirmação direta, sem Pix/cartão.
    window.formaPagamentoDemo =
      `Pagar no dia do atendimento (${formatarPreco(item.preco)}) — nada pago agora (demonstrativo)`;
    abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido, {
      total: item.preco,
      rotulo: window.formaPagamentoDemo,
      titulo: "Agendamento demonstrativo registrado — pagar no dia!",
      aviso: "Você escolheu <strong>pagar no dia do atendimento</strong>: nenhuma etapa de pagamento foi aberta, <strong>nenhum pagamento foi processado</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo — a mensagem já leva essa escolha."
    });
    return;
  }

  // Pagar agora: etapa Pix/cartão demonstrativa antes do WhatsApp.
  abrirPagamentoDemo(item.preco, aoEnviarWhats, aoNovoPedido);
});

[campoServico, campoProfissional, campoData, campoHorario].forEach((campo) => {
  campo.addEventListener("change", () => {
    mostrarErro("");
    if (campo === campoProfissional) {
      aoTrocarBarbeiroAgenda();
      return;
    }
    if (campo === campoData) {
      const { horarioLimpo } = atualizarHorarios();
      sincronizarAgendaComData();
      if (horarioLimpo && campoData.value) {
        agendaFeedback.textContent =
          "O horário anterior não está livre nesse dia na agenda demonstrativa. Toque num horário livre da semana para escolher de novo.";
      }
    }
    if (campo === campoHorario) {
      renderizarAgenda();
      if (campoData.value && campoHorario.value) {
        agendaFeedback.textContent =
          `Horário selecionado: ${formatarDataBR(campoData.value)}, às ${campoHorario.value.replace(":", "h")}, ${fraseBarbeiroAgenda()}.`;
      }
    }
    atualizarResumo();
  });
});

document.querySelectorAll('input[name="quandoPagar"]').forEach((radio) =>
  radio.addEventListener("change", atualizarResumo));

/* ---------- Menu móvel ---------- */
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");
menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", String(aberto));
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
function fecharMenu(devolverFoco) {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
  if (devolverFoco) menuBotao.focus();
}
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => fecharMenu(false));
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("aberto")) fecharMenu(true);
});

/* ---------- Animação de entrada ---------- */
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

/* ---------- Início ---------- */
renderizarFiltros();
renderizarServicos();
renderizarClube();
preencherOpcoesServico();
preencherProfissionais();
configurarDataMinima();
atualizarHorarios();
renderizarAgenda(); // já abre na agenda do barbeiro favorito pré-selecionado

/* ---------- Pagamento demonstrativo ----------
   Simulação visual de checkout: nenhum pagamento real é processado,
   nenhum dado de cartão sai desta página ou fica armazenado.
   Em produção, o pagamento entra por um provedor reconhecido
   (gateway de Pix/cartão), sem armazenar cartão no site. */
const pagamentoDemo = { total: 0, forma: "pix", aoEnviarWhats: null, aoNovoPedido: null, aoConfirmar: null, contexto: "agendamento", focoAnterior: null };
window.formaPagamentoDemo = "";

function pgtoMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function pgtoDesenharQr() {
  const canvas = document.getElementById("pgto-qr");
  const ctx = canvas.getContext("2d");
  const modulos = 25, tamanho = canvas.width / modulos;
  let semente = Math.round(pagamentoDemo.total * 100) + 42;
  const aleatorio = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#111111";
  for (let y = 0; y < modulos; y++) for (let x = 0; x < modulos; x++)
    if (aleatorio() > 0.52) ctx.fillRect(x * tamanho, y * tamanho, tamanho, tamanho);
  // Cantos no estilo dos marcadores de um QR de verdade (só ilustração).
  const marcador = (mx, my) => {
    ctx.fillStyle = "#111"; ctx.fillRect(mx * tamanho, my * tamanho, 7 * tamanho, 7 * tamanho);
    ctx.fillStyle = "#fff"; ctx.fillRect((mx + 1) * tamanho, (my + 1) * tamanho, 5 * tamanho, 5 * tamanho);
    ctx.fillStyle = "#111"; ctx.fillRect((mx + 2) * tamanho, (my + 2) * tamanho, 3 * tamanho, 3 * tamanho);
  };
  marcador(0, 0); marcador(modulos - 7, 0); marcador(0, modulos - 7);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(canvas.width / 2 - 34, canvas.height / 2 - 13, 68, 26);
  ctx.fillStyle = "#b3261e"; ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("DEMO", canvas.width / 2, canvas.height / 2 + 1);
}

function pgtoAtualizarParcelas() {
  const select = document.getElementById("pgto-parcelas");
  select.innerHTML = [1, 2, 3, 4, 5, 6].map((n) =>
    `<option value="${n}">${n}x de ${pgtoMoeda(pagamentoDemo.total / n)}${n === 1 ? " à vista" : " sem juros (demonstrativo)"}</option>`
  ).join("");
}

function pgtoMostrarPainel() {
  const forma = document.querySelector('input[name="pgto-forma"]:checked').value;
  pagamentoDemo.forma = forma;
  ["pix", "cartao", "local"].forEach((f) => {
    document.getElementById(`pgto-painel-${f}`).hidden = f !== forma;
  });
  document.getElementById("pgto-erro").hidden = true;
}

function abrirPagamentoDemo(total, aoEnviarWhats, aoNovoPedido, opcoes) {
  pagamentoDemo.focoAnterior = document.activeElement;
  pagamentoDemo.total = total;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  // Contexto "produtos" reaproveita a mesma etapa demonstrativa para a
  // sacola, sem lembrete de horário nem registro de visita.
  pagamentoDemo.contexto = opcoes && opcoes.contexto === "produtos" ? "produtos" : "agendamento";
  pagamentoDemo.aoConfirmar = opcoes && typeof opcoes.aoConfirmar === "function" ? opcoes.aoConfirmar : null;
  document.getElementById("pgto-total").textContent = pgtoMoeda(total);
  document.getElementById("pgto-etapa").hidden = false;
  document.getElementById("pgto-confirmacao").hidden = true;
  document.querySelector('input[name="pgto-forma"][value="pix"]').checked = true;
  const opcaoLocal = document.querySelector('input[name="pgto-forma"][value="local"]');
  if (opcaoLocal) opcaoLocal.closest("label").hidden = pagamentoDemo.contexto === "agendamento";
  pgtoMostrarPainel();
  pgtoDesenharQr();
  pgtoAtualizarParcelas();
  document.getElementById("pgto-titulo").textContent = "Pagamento";
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  document.getElementById("pgto-titulo").focus();
}

/* Valor zero (avaliação gratuita): confirma sem Pix, cartão ou cobrança. */
function abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido, opcoes) {
  const extras = opcoes || {};
  pagamentoDemo.focoAnterior = document.activeElement;
  pagamentoDemo.total = extras.total || 0;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  pagamentoDemo.contexto = "agendamento";
  pagamentoDemo.aoConfirmar = null;
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  mostrarConfirmacaoDemo(extras.rotulo || "Avaliação gratuita (demonstrativo) — sem pagamento",
    extras.total || 0, !extras.total, extras);
}

/* Tela de confirmação compartilhada (pago demonstrativo ou gratuito). */
function mostrarConfirmacaoDemo(rotulo, total, gratuita, opcoes) {
  const extras = opcoes || {};
  document.getElementById("pgto-numero-pedido").textContent =
    "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("pgto-forma-resumo").textContent = rotulo;
  document.getElementById("pgto-total-resumo").textContent = pgtoMoeda(total);
  const ehProdutos = pagamentoDemo.contexto === "produtos";
  document.getElementById("pgto-confirmacao-titulo").textContent = extras.titulo || (gratuita
    ? "Avaliação gratuita demonstrativa registrada!"
    : ehProdutos
      ? "Sacola demonstrativa confirmada!"
      : "Pedido demonstrativo confirmado!");
  document.getElementById("pgto-confirmacao-aviso").innerHTML = extras.aviso || (gratuita
    ? "Avaliação gratuita demonstrativa: <strong>nenhum pagamento é necessário</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo."
    : ehProdutos
      ? "Isto foi uma simulação: <strong>nenhum pagamento foi processado</strong>, nenhuma venda real foi feita e nenhum produto será enviado. A mensagem da sacola pode ser aberta no WhatsApp fictício abaixo."
      : "Isto foi uma simulação: <strong>nenhum pagamento foi processado</strong> e nenhum pedido real foi enviado.");
  document.getElementById("lembrete").hidden = ehProdutos;
  document.getElementById("retorno").hidden = ehProdutos;
  document.getElementById("pgto-enviar-whats").textContent = ehProdutos
    ? "Enviar sacola pelo WhatsApp (fictício)"
    : "Enviar também pelo WhatsApp";
  if (!ehProdutos) {
    preencherLembreteDemo();
    preencherRetornoDemo();
    salvarUltimaVisitaDemo();
  }
  document.getElementById("pgto-etapa").hidden = true;
  document.getElementById("pgto-confirmacao").hidden = false;
  document.getElementById("pgto-confirmacao-titulo").focus();
}

function pgtoErro(mensagem, campoId) {
  const erro = document.getElementById("pgto-erro");
  erro.textContent = mensagem;
  erro.hidden = false;
  if (campoId) document.getElementById(campoId).focus();
}

function pgtoValidarCartao() {
  const numero = document.getElementById("pgto-cartao-numero").value.replace(/\D/g, "");
  if (numero.length !== 16) { pgtoErro("Confira o número do cartão de teste: são 16 dígitos (ex.: 4242 4242 4242 4242).", "pgto-cartao-numero"); return false; }
  // Conferência de formato (dígito verificador), só para a demonstração parecer real.
  let soma = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(numero[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    soma += d;
  }
  if (soma % 10 !== 0) { pgtoErro("Esse número não passa na conferência de formato. Use o cartão de teste 4242 4242 4242 4242.", "pgto-cartao-numero"); return false; }
  if (document.getElementById("pgto-cartao-nome").value.trim().length < 3) {
    pgtoErro("Informe um nome de teste para o cartão.", "pgto-cartao-nome"); return false;
  }
  const validade = document.getElementById("pgto-cartao-validade").value;
  const partes = validade.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!partes) { pgtoErro("Validade no formato MM/AA, ex.: 12/30.", "pgto-cartao-validade"); return false; }
  const agora = new Date();
  const anoValidade = 2000 + Number(partes[2]);
  if (anoValidade < agora.getFullYear() || (anoValidade === agora.getFullYear() && Number(partes[1]) < agora.getMonth() + 1)) {
    pgtoErro("Essa validade já passou. Use uma data futura de teste, ex.: 12/30.", "pgto-cartao-validade"); return false;
  }
  if (!/^\d{3,4}$/.test(document.getElementById("pgto-cartao-cvv").value.trim())) {
    pgtoErro("CVV com 3 ou 4 dígitos (ex.: 123).", "pgto-cartao-cvv"); return false;
  }
  return true;
}

document.querySelectorAll('input[name="pgto-forma"]').forEach((radio) =>
  radio.addEventListener("change", pgtoMostrarPainel));

document.getElementById("pgto-cartao-numero").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
});
document.getElementById("pgto-cartao-validade").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
});
document.getElementById("pgto-cartao-cvv").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
});

document.getElementById("pgto-copiar").addEventListener("click", async () => {
  const campo = document.getElementById("pgto-codigo-pix");
  try { await navigator.clipboard.writeText(campo.value); }
  catch { campo.select(); document.execCommand("copy"); }
  document.getElementById("pgto-copiar").textContent = "Copiado!";
  setTimeout(() => { document.getElementById("pgto-copiar").textContent = "Copiar"; }, 2000);
});

const PGTO_ROTULOS = { pix: "Pix (demonstrativo)", cartao: "Cartão de crédito (demonstrativo)", local: "Pagar no local / na entrega" };

document.getElementById("pgto-confirmar").addEventListener("click", () => {
  if (pagamentoDemo.forma === "cartao" && !pgtoValidarCartao()) return;
  document.getElementById("pgto-erro").hidden = true;
  let rotulo = PGTO_ROTULOS[pagamentoDemo.forma];
  if (pagamentoDemo.forma === "cartao") {
    const parcelas = document.getElementById("pgto-parcelas").value;
    rotulo += ` em ${parcelas}x de ${pgtoMoeda(pagamentoDemo.total / parcelas)}`;
  }
  if (pagamentoDemo.contexto === "agendamento" && window.quandoPagarDemo === "agora") {
    rotulo = `Pago agora no site — ${rotulo}`;
  }
  window.formaPagamentoDemo = rotulo;
  // Limpa os campos do cartão de teste assim que a simulação termina.
  ["pgto-cartao-numero", "pgto-cartao-nome", "pgto-cartao-validade", "pgto-cartao-cvv"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  mostrarConfirmacaoDemo(rotulo, pagamentoDemo.total, false);
  if (pagamentoDemo.aoConfirmar) pagamentoDemo.aoConfirmar();
});

/* Lembrete do horário: mensagem pronta para o cliente guardar ou
   encaminhar. É demonstrativo — nada é enviado automaticamente. */
function preencherLembreteDemo() {
  const dados = window.agendamentoDemo || {};
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  const texto = [
    `${saudacao} Este é o lembrete do seu horário na Navalha & Brasa Barbearia:`,
    "",
    `Serviço: ${dados.servico || "a confirmar"}`,
    `Barbeiro: ${dados.profissional || "Sem preferência"}`,
    `Data: ${dados.data || "a confirmar"}`,
    `Horário: ${dados.horario || "a confirmar"}`,
    "",
    "Se precisar remarcar, avise com pelo menos 2 horas de antecedência. Até lá!"
  ].join("\n");
  document.getElementById("lembrete-texto").textContent = texto;
  document.getElementById("lembrete-feedback").textContent = "";
  document.getElementById("lembrete-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

/* Retorno demonstrativo: sugestão em 21 dias a partir da data escolhida.
   Nada é enviado automaticamente; a última visita fica só neste navegador. */
function dataRetornoISO(dataISO) {
  const partes = String(dataISO || "").split("-").map(Number);
  if (partes.length !== 3 || partes.some((n) => !Number.isInteger(n))) return "";
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  data.setDate(data.getDate() + 21);
  return dataLocalISO(data);
}

function formatarDataCompleta(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function textoRetornoDemo(dados, retornoISO) {
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  return [
    `${saudacao} Que tal agendar seu retorno na Navalha & Brasa Barbearia?`,
    "",
    `Sugestão de retorno (21 dias depois): ${formatarDataCompleta(retornoISO)}`,
    `Último serviço: ${dados.servico || "a confirmar"}`,
    `Barbeiro: ${dados.profissional || "Sem preferência"}`,
    "",
    "Mensagem demonstrativa: nada foi enviado automaticamente. Responda por aqui para escolher o melhor horário."
  ].join("\n");
}

function preencherRetornoDemo() {
  const dados = window.agendamentoDemo || {};
  const retornoISO = dataRetornoISO(dados.dataISO) || dataRetornoISO(dataLocalISO(new Date()));
  const texto = textoRetornoDemo(dados, retornoISO);
  document.getElementById("retorno-texto").textContent = texto;
  document.getElementById("retorno-feedback").textContent = "";
  document.getElementById("retorno-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function salvarUltimaVisitaDemo() {
  const dados = window.agendamentoDemo || {};
  if (!dados.dataISO) return;
  try {
    localStorage.setItem("navalha-brasa-demo-ultima-visita", JSON.stringify({
      itemId: dados.itemId || "",
      servico: String(dados.servico || "").slice(0, 120),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      dataISO: dados.dataISO,
      retornoISO: dataRetornoISO(dados.dataISO)
    }));
    localStorage.removeItem("navalha-brasa-demo-retorno-dispensado");
  } catch { /* sem armazenamento: o retorno continua visível na confirmação */ }
}

function lerUltimaVisitaDemo() {
  try {
    const dados = JSON.parse(localStorage.getItem("navalha-brasa-demo-ultima-visita") || "null");
    if (!dados || typeof dados !== "object") return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.dataISO || "")) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.retornoISO || "")) return null;
    return {
      itemId: typeof dados.itemId === "string" ? dados.itemId : "",
      servico: String(dados.servico || "seu serviço").slice(0, 120),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      dataISO: dados.dataISO,
      retornoISO: dados.retornoISO
    };
  } catch { return null; }
}

function mostrarAvisoRetorno() {
  const visita = lerUltimaVisitaDemo();
  const aviso = document.getElementById("avisoRetorno");
  if (!visita || !aviso) return;
  try {
    if (localStorage.getItem("navalha-brasa-demo-retorno-dispensado") === visita.retornoISO) return;
  } catch { /* mostra mesmo sem conseguir ler a dispensa */ }
  const hojeISO = dataLocalISO(new Date());
  const quando = visita.retornoISO <= hojeISO
    ? `a sugestão de retorno era para ${formatarDataCompleta(visita.retornoISO)}`
    : `sugerimos retornar por volta de ${formatarDataCompleta(visita.retornoISO)} (21 dias depois da última visita demonstrativa)`;
  document.getElementById("avisoRetornoTexto").textContent =
    `Última visita demonstrativa: ${visita.servico}, com ${visita.profissional}, em ${formatarDataCompleta(visita.dataISO)}. Para manter o visual alinhado, ${quando}.`;
  aviso.hidden = false;
}

document.getElementById("avisoRetornoDispensar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  try {
    if (visita) localStorage.setItem("navalha-brasa-demo-retorno-dispensado", visita.retornoISO);
  } catch { /* dispensa só nesta tela */ }
  document.getElementById("avisoRetorno").hidden = true;
  document.getElementById("agendarTitulo").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("avisoRetornoAgendar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  document.getElementById("avisoRetorno").hidden = true;
  if (visita && buscarItem(visita.itemId)) campoServico.value = visita.itemId;
  const prof = PROFISSIONAIS.find((p) => p.nome === (visita && visita.profissional));
  if (prof) campoProfissional.value = prof.id;
  if (visita) {
    const hojeISO = dataLocalISO(new Date());
    const [ano, mes, dia] = visita.retornoISO.split("-").map(Number);
    const domingo = new Date(ano, mes - 1, dia).getDay() === 0;
    if (visita.retornoISO >= hojeISO && visita.retornoISO <= campoData.max && !domingo) {
      campoData.value = visita.retornoISO;
      atualizarHorarios();
    }
  }
  aoTrocarBarbeiroAgenda(); // agenda do barbeiro do retorno; limpa slot ocupado dele
  sincronizarAgendaComData(); // e a semana exibida acompanha a data do retorno
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
});

document.getElementById("retorno-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("retorno-texto").textContent;
  const feedback = document.getElementById("retorno-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do retorno copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

mostrarAvisoRetorno();

document.getElementById("lembrete-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("lembrete-texto").textContent;
  const feedback = document.getElementById("lembrete-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do lembrete copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

document.getElementById("pgto-enviar-whats").addEventListener("click", () => {
  if (pagamentoDemo.aoEnviarWhats) pagamentoDemo.aoEnviarWhats();
});
document.getElementById("pgto-novo").addEventListener("click", () => {
  document.getElementById("pgto-modal").close();
  if (pagamentoDemo.aoNovoPedido) pagamentoDemo.aoNovoPedido();
});
["pgto-fechar", "pgto-fechar-2"].forEach((id) =>
  document.getElementById(id).addEventListener("click", () =>
    document.getElementById("pgto-modal").close()));
/* Esc fecha o dialog nativamente; ao fechar, o foco volta para quem abriu. */
document.getElementById("pgto-modal").addEventListener("close", () => {
  const anterior = pagamentoDemo.focoAnterior;
  if (anterior && document.contains(anterior)) anterior.focus();
});

/* ---------- Tema claro/escuro ----------
   Sem escolha manual, segue o aparelho (prefers-color-scheme no CSS).
   O botão grava a preferência só neste navegador. */
(() => {
  const botao = document.getElementById("botaoTema");
  const texto = document.getElementById("textoTema");
  const icone = document.getElementById("iconeTema");
  const midia = window.matchMedia("(prefers-color-scheme: dark)");
  function temaAtual() {
    const manual = document.documentElement.dataset.tema;
    if (manual === "claro" || manual === "escuro") return manual;
    return midia.matches ? "escuro" : "claro";
  }
  function refletirTema() {
    const escuro = temaAtual() === "escuro";
    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    texto.textContent = escuro ? "Tema claro" : "Tema escuro";
    icone.textContent = escuro ? "☀" : "☾";
  }
  botao.addEventListener("click", () => {
    const novo = temaAtual() === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem("navalha-brasa-demo-tema", novo); } catch { /* vale só nesta visita */ }
    refletirTema();
  });
  if (midia.addEventListener) midia.addEventListener("change", refletirTema);
  refletirTema();
})();

/* ---------- Movimento cinematográfico ----------
   Entrada em camadas, revelação por rolagem, parallax leve,
   contadores do próprio catálogo e microinterações.
   CSS + JS puro, só transform/opacity, respeitando
   quem prefere menos movimento. */
(() => {
  const CONFIG = {
    titulo: "#heroTitulo",
    heroItens: ".hero-selo, .hero-texto, .hero-acoes, .hero-dados",
    fundoHero: ".hero-imagem",
    conteudoHero: ".hero-conteudo",
    proxima: "#servicos",
    cartoes: ".cartao-servico, .cartao-plano, .cartao-horario",
    grades: ["#gradeServicos", "#gradeClube"],
    revelarExtra: "",
    grupos: [".grade-clube", ".grade-horarios", ".faq"],
    parallaxImagens: ".sobre-painel .painel-arte",
    magneticos: ".botao-primario, .botao-secundario, .servico-agendar, .menu-cta",
    numeros: {
      "num-servicos": SERVICOS.length,
      "num-categorias": new Set(SERVICOS.map((s) => s.categoria)).size,
      "num-planos": PLANOS.length
    },
    escalaHero: 1.18, fatorParallax: 0.14, tetoParallax: 60
  };
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  document.body.classList.add("js-anim");

  const hero = document.querySelector(".hero");
  const titulo = document.querySelector(CONFIG.titulo);
  const fundoHero = CONFIG.fundoHero ? document.querySelector(CONFIG.fundoHero) : null;
  const conteudoHero = CONFIG.conteudoHero ? document.querySelector(CONFIG.conteudoHero) : null;
  const topo = document.querySelector(".topo");

  /* Barra de progresso de leitura */
  const barra = document.createElement("div");
  barra.className = "progresso-leitura";
  barra.setAttribute("aria-hidden", "true");
  document.body.appendChild(barra);

  /* Título revelado palavra por palavra, preservando destaques */
  function dividirTitulo(elemento) {
    let indice = 0;
    const andar = (no) => {
      [...no.childNodes].forEach((filho) => {
        if (filho.nodeType === 3) {
          const fragmento = document.createDocumentFragment();
          filho.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) {
              fragmento.appendChild(document.createTextNode(" "));
            } else {
              const mascara = document.createElement("span");
              mascara.className = "palavra";
              const dentro = document.createElement("span");
              dentro.className = "palavra-dentro";
              dentro.textContent = parte;
              dentro.style.setProperty("--i", indice++);
              mascara.appendChild(dentro);
              fragmento.appendChild(mascara);
            }
          });
          no.replaceChild(fragmento, filho);
        } else if (filho.nodeType === 1 && filho.tagName !== "BR") {
          andar(filho);
        }
      });
    };
    andar(elemento);
  }

  if (titulo) {
    if (reduzido) {
      titulo.classList.add("titulo-cine", "pronto");
    } else {
      dividirTitulo(titulo);
      titulo.classList.add("titulo-cine");
      requestAnimationFrame(() => requestAnimationFrame(() => titulo.classList.add("pronto")));
    }
  }

  /* Camadas do hero em sequência + indicador de rolagem */
  if (hero) {
    hero.classList.add("entrada-hero");
    if (conteudoHero) conteudoHero.classList.remove("revelar");
    document.querySelectorAll(CONFIG.heroItens).forEach((el, i) => {
      el.classList.add("hero-item");
      el.style.setProperty("--atraso", (320 + i * 140) + "ms");
    });
    if (CONFIG.proxima && !reduzido) {
      const indicador = document.createElement("a");
      indicador.className = "indicador-rolagem";
      indicador.href = CONFIG.proxima;
      indicador.setAttribute("aria-label", "Rolar para ver mais");
      indicador.innerHTML = "<span></span>";
      hero.appendChild(indicador);
    }
  }

  /* Mais alvos de revelação e escalonamento dentro dos grupos */
  if (CONFIG.revelarExtra) {
    document.querySelectorAll(CONFIG.revelarExtra).forEach((el) => el.classList.add("revelar"));
  }
  CONFIG.grupos.forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((grupo) => {
      [...grupo.children].forEach((filho, i) => {
        filho.style.setProperty("--atraso", Math.min(i, 8) * 90 + "ms");
      });
    });
  });
  const observadorRevelar = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorRevelar.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" })
    : null;
  document.querySelectorAll(".revelar:not(.visivel)").forEach((el) => {
    if (observadorRevelar) observadorRevelar.observe(el);
    else el.classList.add("visivel");
  });

  /* Cartões: entrada escalonada, inclusive após busca/filtro */
  const observadorCartoes = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target;
          el.classList.add("visivel");
          observadorCartoes.unobserve(el);
          const atraso = parseInt(el.style.getPropertyValue("--atraso"), 10) || 0;
          setTimeout(() => el.classList.add("assentado"), 900 + atraso);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
    : null;

  function prepararCartao(el, i) {
    if (el.classList.contains("anim-cartao")) return;
    el.classList.remove("revelar");
    el.classList.add("anim-cartao");
    el.style.setProperty("--atraso", Math.min(i, 8) * 55 + "ms");
    el.querySelectorAll("button").forEach((b) => b.classList.add("brilho"));
    if (observadorCartoes) observadorCartoes.observe(el);
    else el.classList.add("visivel", "assentado");
  }
  document.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
  CONFIG.grades.forEach((seletor) => {
    const grade = document.querySelector(seletor);
    if (!grade || !("MutationObserver" in window)) return;
    new MutationObserver(() => {
      grade.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
    }).observe(grade, { childList: true });
  });

  /* Contadores com números reais do catálogo */
  function animarContador(el, alvo) {
    if (reduzido) { el.textContent = alvo; return; }
    const inicio = performance.now();
    const duracao = 1300;
    const passo = (agora) => {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(alvo * suave);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  Object.entries(CONFIG.numeros).forEach(([id, alvo]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (reduzido || !("IntersectionObserver" in window)) { el.textContent = alvo; return; }
    const observador = new IntersectionObserver((entradas) => {
      if (entradas[0].isIntersecting) {
        animarContador(el, alvo);
        observador.disconnect();
      }
    }, { threshold: 0.4 });
    observador.observe(el);
  });

  /* Botões com brilho e leve magnetismo no mouse */
  document.querySelectorAll(CONFIG.magneticos).forEach((b) => b.classList.add("brilho"));
  if (ponteiroFino && !reduzido) {
    let atual = null;
    let quadroPendente = false;
    let ultimoEvento = null;
    const mover = () => {
      quadroPendente = false;
      const evento = ultimoEvento;
      if (!evento) return;
      const botao = evento.target.closest(CONFIG.magneticos);
      if (botao !== atual) {
        if (atual) atual.style.transform = "";
        atual = botao;
      }
      if (!botao || botao.disabled) return;
      const caixa = botao.getBoundingClientRect();
      const dx = ((evento.clientX - caixa.left) / caixa.width - 0.5) * 9;
      const dy = ((evento.clientY - caixa.top) / caixa.height - 0.5) * 7;
      botao.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
    };
    document.addEventListener("pointermove", (evento) => {
      ultimoEvento = evento;
      if (!quadroPendente) { quadroPendente = true; requestAnimationFrame(mover); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      if (atual) { atual.style.transform = ""; atual = null; }
    });
  }

  /* Rolagem: progresso, topo, parallax do hero e das imagens */
  const imagensParallax = CONFIG.parallaxImagens
    ? [...document.querySelectorAll(CONFIG.parallaxImagens)]
    : [];
  let heroVisivel = true;
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => { heroVisivel = entradas[0].isIntersecting; })
      .observe(hero);
  }

  function aplicarParallax(agora) {
    const y = window.scrollY;
    if (fundoHero && heroVisivel && y < window.innerHeight * 1.3) {
      const deslocamento = Math.min(y * CONFIG.fatorParallax, CONFIG.tetoParallax);
      const zoom = CONFIG.escalaHero + Math.sin(agora / 9000) * 0.02;
      fundoHero.style.transform =
        `translate3d(0, ${deslocamento.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
    if (conteudoHero && heroVisivel && y < window.innerHeight) {
      conteudoHero.style.transform = `translate3d(0, ${(-y * 0.055).toFixed(1)}px, 0)`;
      conteudoHero.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3);
    }
    imagensParallax.forEach((img) => {
      const caixa = img.getBoundingClientRect();
      if (caixa.bottom < 0 || caixa.top > window.innerHeight) return;
      const centro = (caixa.top + caixa.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translate3d(0, ${(centro * -22).toFixed(1)}px, 0) scale(1.09)`;
    });
  }

  let rolagemPendente = false;
  function aoRolar() {
    if (rolagemPendente) return;
    rolagemPendente = true;
    requestAnimationFrame((agora) => {
      rolagemPendente = false;
      const y = window.scrollY;
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = `scaleX(${maximo > 0 ? Math.min(y / maximo, 1) : 0})`;
      document.documentElement.classList.toggle("rolou-pagina", y > 90);
      if (topo) topo.classList.toggle("rolou", y > 24);
      if (!reduzido) aplicarParallax(agora);
    });
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar, { passive: true });
  aoRolar();

  /* Zoom lento contínuo do fundo do hero, só enquanto ele aparece */
  if (!reduzido && fundoHero) {
    const ciclo = (agora) => {
      if (heroVisivel && !document.hidden) aplicarParallax(agora);
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
  }
})();

/* ---------- Galeria de cortes ilustrativa ----------
   Painéis em gradientes/texturas CSS, rotulados como demonstrativos:
   não são fotos de clientes. Cada estilo pré-seleciona o serviço
   correspondente do catálogo no agendamento. */
document.querySelectorAll("[data-agendar-galeria]").forEach((botao) => {
  botao.addEventListener("click", () => selecionarServico(botao.dataset.agendarGaleria));
});

/* ---------- Quiz rápido: qual corte combina com você ----------
   Cruza estilo, barba e frequência com itens reais do catálogo
   demonstrativo. Não é diagnóstico de cabelo ou pele. */
function sugestaoQuiz(estilo, barba, frequencia) {
  if (frequencia === "frequente") {
    if (estilo === "barba" || barba === "completa") return "clube-classico";
    return "clube-essencial";
  }
  if (estilo === "barba") {
    return frequencia === "mensal" ? "combo-corte-barba" : "barba-toalha-quente";
  }
  if (barba === "completa") {
    if (estilo === "moderno") return "combo-corte-barba";
    if (estilo === "pratico") return "combo-corte-barba";
    return "combo-completo";
  }
  if (estilo === "moderno") return "degrade-navalhado";
  if (estilo === "pratico") return barba === "contorno" ? "acabamento-contorno" : "buzz-maquina";
  // clássico
  return frequencia === "ocasiao" ? "corte-social" : "corte-social";
}

(() => {
  const form = document.getElementById("formQuiz");
  const resultado = document.getElementById("quizResultado");
  const erro = document.getElementById("quizErro");
  if (!form || !resultado) return;
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const ler = (nome) => {
      const marcado = form.querySelector(`input[name="${nome}"]:checked`);
      return marcado ? marcado.value : "";
    };
    const estilo = ler("quiz-estilo");
    const barba = ler("quiz-barba");
    const frequencia = ler("quiz-frequencia");
    if (!estilo || !barba || !frequencia) {
      erro.textContent = "Responda às três perguntas para ver a sugestão.";
      erro.hidden = false;
      resultado.hidden = true;
      const faltante = !estilo ? "quiz-estilo" : !barba ? "quiz-barba" : "quiz-frequencia";
      form.querySelector(`input[name="${faltante}"]`).focus();
      return;
    }
    erro.hidden = true;
    const id = sugestaoQuiz(estilo, barba, frequencia);
    const item = buscarItem(id);
    if (!item) return;
    const detalhe = item.cortes
      ? `${item.cortes} cortes incluídos por mês`
      : `${item.detalhe} de atendimento`;
    const preco = item.clube
      ? `${formatarPreco(item.preco)}/mês (mensalidade demonstrativa, sem cobrança recorrente real)`
      : formatarPreco(item.preco);
    const motivo = item.clube
      ? "Você corta com frequência, então um plano do clube deixa os cortes organizados e o custo por visita menor."
      : "Pelo estilo que você procura e pela sua rotina, este é o serviço do catálogo que melhor se encaixa para começar.";
    resultado.innerHTML = `
      <p>Sugestão para você começar:</p>
      <h3>${item.nome}</h3>
      <p class="quiz-preco">${preco} · ${detalhe}</p>
      <p>${motivo}</p>
      <p>A indicação final é confirmada na conversa com o barbeiro, olhando seu cabelo e o formato do rosto. Nenhum resultado é garantido.</p>
      <button type="button" class="botao botao-primario" id="quizAgendar">Pré-selecionar no agendamento</button>`;
    resultado.hidden = false;
    document.getElementById("quizAgendar").addEventListener("click", () => selecionarServico(id));
  });
})();

/* ---------- Atendimento inicial: orçamento por perguntas rápidas ----------
   Soma os preços do catálogo demonstrativo e monta a mensagem pronta
   para o WhatsApp fictício. Nada é enviado sem o cliente tocar no botão. */
(() => {
  const lista = document.getElementById("orcLista");
  const resumo = document.getElementById("orcResumo");
  const whats = document.getElementById("orcWhats");
  const copiar = document.getElementById("orcCopiar");
  const feedback = document.getElementById("orcFeedback");
  const objetivo = document.getElementById("orcObjetivo");
  const prazo = document.getElementById("orcPrazo");
  const nome = document.getElementById("orcNome");
  if (!lista || !resumo || !whats) return;

  const itens = [
    ...SERVICOS.map((s) => ({ id: s.id, nome: s.nome, preco: s.preco, detalhe: s.duracao })),
    ...PLANOS.map((p) => ({ id: p.id, nome: `Clube ${p.nome} (mensalidade demonstrativa)`, preco: p.preco, detalhe: `${p.cortes} cortes/mês` }))
  ];
  lista.innerHTML = itens.map((item) => `
    <label class="orc-item">
      <span class="orc-item-nome">
        <input type="checkbox" value="${item.id}" data-orc-item>
        <span>${item.nome} <small>(${item.detalhe})</small></span>
      </span>
      <strong>${formatarPreco(item.preco)}</strong>
    </label>`).join("");

  let mensagemAtual = "";
  function atualizarOrcamento() {
    const escolhidos = [...lista.querySelectorAll("[data-orc-item]:checked")]
      .map((caixa) => itens.find((item) => item.id === caixa.value))
      .filter(Boolean);
    feedback.textContent = "";
    if (escolhidos.length === 0) {
      mensagemAtual = "";
      resumo.innerHTML = "<p>Escolha pelo menos um serviço para ver o resumo e o total demonstrativo.</p>";
      whats.href = "#";
      whats.setAttribute("aria-disabled", "true");
      whats.tabIndex = -1;
      copiar.disabled = true;
      return;
    }
    const total = escolhidos.reduce((soma, item) => soma + item.preco, 0);
    resumo.innerHTML = `
      <ul>${escolhidos.map((item) =>
        `<li><span>${item.nome} <small>(${item.detalhe})</small></span><strong>${formatarPreco(item.preco)}</strong></li>`).join("")}
      </ul>
      <p class="orc-total">Total demonstrativo: <strong>${formatarPreco(total)}</strong></p>
      <p>Valor final confirmado na avaliação, sem compromisso.</p>`;
    const linhas = [
      `Olá, Navalha & Brasa Barbearia! ${nome.value.trim() ? `Sou ${nome.value.trim()} e ` : ""}montei um orçamento pelo site:`,
      ""
    ];
    if (objetivo.value) linhas.push(`Procuro: ${objetivo.value}`);
    linhas.push("Serviços escolhidos:");
    escolhidos.forEach((item) => linhas.push(`• ${item.nome} (${item.detalhe}) — ${formatarPreco(item.preco)}`));
    linhas.push(`Total demonstrativo: ${formatarPreco(total)}`);
    if (prazo.value) linhas.push(`Pretendo começar: ${prazo.value}`);
    linhas.push("", "Podem me orientar sobre os próximos passos? Obrigado!");
    mensagemAtual = linhas.join("\n");
    whats.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemAtual)}`;
    whats.setAttribute("aria-disabled", "false");
    whats.removeAttribute("tabindex");
    copiar.disabled = false;
  }
  lista.addEventListener("change", atualizarOrcamento);
  [objetivo, prazo].forEach((campo) => campo.addEventListener("change", atualizarOrcamento));
  nome.addEventListener("input", atualizarOrcamento);
  copiar.addEventListener("click", async () => {
    if (!mensagemAtual) return;
    try {
      await navigator.clipboard.writeText(mensagemAtual);
      feedback.textContent = "Resumo do orçamento copiado.";
    } catch {
      feedback.textContent = "Não foi possível copiar automaticamente — o botão do WhatsApp já leva a mensagem pronta.";
    }
  });
  atualizarOrcamento();
})();

/* ---------- Internet fraca / offline + cache ----------
   Aviso honesto de conexão e registro protegido do service worker:
   só em http(s) — em file:// nada é registrado e a página segue normal. */
(() => {
  const aviso = document.getElementById("avisoConexao");
  function atualizarAvisoConexao() {
    if (!aviso) return;
    const conexao = navigator.connection || {};
    if (!navigator.onLine) {
      aviso.textContent = "Você está sem conexão. Se esta página já foi aberta neste aparelho, a versão salva continua visível; o agendamento pelo WhatsApp precisa de internet.";
      aviso.hidden = false;
    } else if (conexao.saveData || ["slow-2g", "2g"].includes(conexao.effectiveType)) {
      aviso.textContent = "Sua conexão parece fraca. Guardamos o essencial da página neste aparelho para ela abrir mais rápido das próximas vezes.";
      aviso.hidden = false;
    } else {
      aviso.hidden = true;
    }
  }
  window.addEventListener("online", atualizarAvisoConexao);
  window.addEventListener("offline", atualizarAvisoConexao);
  if (navigator.connection && navigator.connection.addEventListener) {
    navigator.connection.addEventListener("change", atualizarAvisoConexao);
  }
  atualizarAvisoConexao();

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* sem cache desta vez: a página continua funcionando normalmente */
      });
    });
  }
})();

/* ---------- Evoluções demonstrativas ----------
   Fila de espera, "meu barbeiro" favorito, benefício de aniversário,
   produtos com sacola e cartão fidelidade digital. Tudo é simulação
   local: os dados ficam salvos apenas neste navegador (localStorage
   validado), nenhum aviso automático real é enviado, nenhuma venda
   real é feita e nenhum benefício real é garantido. */

/* LOGICA-PURA-INICIO */
/* Catálogo fictício demonstrativo de produtos da casa. */
const PRODUTOS = [
  { id: "pomada-fosca", nome: "Pomada fosca modeladora", categoria: "Cabelo", preco: 39,
    descricao: "Pomada fictícia de acabamento fosco para modelar o topo e manter o visual alinhado." },
  { id: "oleo-barba", nome: "Óleo de barba", categoria: "Barba", preco: 34,
    descricao: "Óleo fictício para a rotina de cuidado da barba, com fragrância amadeirada demonstrativa." },
  { id: "balm-barba", nome: "Balm para barba", categoria: "Barba", preco: 32,
    descricao: "Balm fictício para pentear e alinhar os fios da barba no dia a dia." },
  { id: "shampoo-barba-cabelo", nome: "Shampoo cabelo e barba", categoria: "Cabelo", preco: 36,
    descricao: "Shampoo fictício 2 em 1 para a lavagem do cabelo e da barba em casa." },
  { id: "cera-modeladora", nome: "Cera modeladora brilho leve", categoria: "Cabelo", preco: 37,
    descricao: "Cera fictícia de brilho leve para o corte social clássico e o topo alto modelado." },
  { id: "tonico-pos-barba", nome: "Tônico pós-barba", categoria: "Barba", preco: 29,
    descricao: "Tônico fictício para finalizar o ritual da barba desenhada em casa." },
  { id: "pente-madeira", nome: "Pente de madeira para barba", categoria: "Acessórios", preco: 24,
    descricao: "Pente fictício de madeira para desembaraçar e alinhar a barba sem pressa." },
  { id: "kit-viagem", nome: "Kit viagem corte e barba", categoria: "Kits", preco: 69,
    descricao: "Kit fictício com versões mini de pomada, óleo de barba e shampoo para levar na mala." }
];

const FIDELIDADE_TOTAL_CARIMBOS = 10;

/* Favorito válido: precisa ser um barbeiro real do catálogo fictício
   (não vale "sem preferência"). */
function validarBarbeiroFavorito(id, profissionais) {
  if (typeof id !== "string" || id === "sem-preferencia") return "";
  return profissionais.some((prof) => prof.id === id) ? id : "";
}

/* Dia/mês de aniversário sem ano: 29 de fevereiro é aceito. */
function validarDiaMesAniversario(dia, mes) {
  if (!Number.isInteger(dia) || !Number.isInteger(mes)) return false;
  if (mes < 1 || mes > 12) return false;
  const diasNoMes = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mes - 1];
  return dia >= 1 && dia <= diasNoMes;
}

function dataAniversarioNoAno(dia, mes, ano) {
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  const diaAjustado = mes === 2 && dia === 29 && !bissexto ? 28 : dia;
  return { ano, mes, dia: diaAjustado };
}

function diasAteAniversario(dia, mes, hoje) {
  const hojeUTC = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  let candidato = dataAniversarioNoAno(dia, mes, hoje.getFullYear());
  let candidatoUTC = Date.UTC(candidato.ano, candidato.mes - 1, candidato.dia);
  if (candidatoUTC < hojeUTC) {
    candidato = dataAniversarioNoAno(dia, mes, hoje.getFullYear() + 1);
    candidatoUTC = Date.UTC(candidato.ano, candidato.mes - 1, candidato.dia);
  }
  return Math.round((candidatoUTC - hojeUTC) / 86400000);
}

/* Benefício demonstrativo ativo no dia, no mês do aniversário ou
   quando faltam até 30 dias. */
function beneficioAniversario(dia, mes, hoje) {
  const diasRestantes = diasAteAniversario(dia, mes, hoje);
  const mesmoMes = mes === hoje.getMonth() + 1;
  const hojeEhAniversario = diasRestantes === 0;
  const ativo = hojeEhAniversario || mesmoMes || diasRestantes <= 30;
  return {
    ativo,
    hojeEhAniversario,
    mesmoMes,
    diasRestantes,
    codigo: ativo ? "ANIV-BARBA-DEMO" : ""
  };
}

/* Posição simulada da fila (2º a 5º lugar), estável para a mesma
   combinação de barbeiro, serviço, dia e horário. */
function posicaoDemonstrativaFila(chave) {
  const texto = String(chave || "");
  let soma = 0;
  for (let i = 0; i < texto.length; i++) soma += texto.charCodeAt(i) * (i + 1);
  return 2 + (soma % 4);
}

function limitarCarimbosFidelidade(valor, total) {
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return 0;
  return Math.max(0, Math.min(total, Math.trunc(numero)));
}

/* Sacola salva validada contra o catálogo: só produtos existentes,
   quantidade inteira entre 1 e 9. */
function validarSacolaSalva(dados, catalogo) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return {};
  const sacola = {};
  Object.entries(dados).forEach(([id, quantidade]) => {
    if (!catalogo.some((produto) => produto.id === id)) return;
    const qtd = Math.trunc(Number(quantidade));
    if (Number.isFinite(qtd) && qtd >= 1) sacola[id] = Math.min(9, qtd);
  });
  return sacola;
}

function calcularTotaisSacola(sacola, catalogo) {
  const itens = catalogo
    .filter((produto) => Number(sacola[produto.id]) > 0)
    .map((produto) => {
      const quantidade = Math.min(9, Math.trunc(Number(sacola[produto.id])));
      return { produto, quantidade, subtotalLinha: produto.preco * quantidade };
    });
  const quantidadeTotal = itens.reduce((soma, item) => soma + item.quantidade, 0);
  const subtotal = itens.reduce((soma, item) => soma + item.subtotalLinha, 0);
  // Retirada demonstrativa na barbearia: sem frete nesta simulação.
  return { itens, quantidadeTotal, subtotal, total: subtotal };
}

/* Entrada da fila salva validada contra barbeiros, serviços e horários. */
function validarEntradaFila(dados, profissionais, servicos, horarios) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return null;
  if (!profissionais.some((prof) => prof.id === dados.barbeiroId)) return null;
  if (!servicos.some((servico) => servico.id === dados.servicoId)) return null;
  if (!horarios.includes(dados.horario)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.dataISO || "")) return null;
  const [ano, mes, dia] = dados.dataISO.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  if (data.getUTCFullYear() !== ano || data.getUTCMonth() !== mes - 1 || data.getUTCDate() !== dia) return null;
  const posicao = Math.trunc(Number(dados.posicao));
  return {
    nome: typeof dados.nome === "string" ? dados.nome.trim().slice(0, 80) : "",
    barbeiroId: dados.barbeiroId,
    servicoId: dados.servicoId,
    dataISO: dados.dataISO,
    horario: dados.horario,
    posicao: Number.isFinite(posicao) && posicao >= 1 && posicao <= 20 ? posicao : 3
  };
}
/* LOGICA-PURA-FIM */

function lerJSONDemo(chave) {
  try { return JSON.parse(localStorage.getItem(chave) || "null"); } catch { return null; }
}
function salvarJSONDemo(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* segue sem salvar */ }
}
function removerSalvoDemo(chave) {
  try { localStorage.removeItem(chave); } catch { /* segue sem remover */ }
}
function escaparHTMLDemo(texto) {
  return String(texto).replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[caractere]));
}
async function copiarTextoDemo(texto, feedbackEl, mensagemSucesso) {
  try {
    await navigator.clipboard.writeText(texto);
    if (feedbackEl) feedbackEl.textContent = mensagemSucesso;
  } catch {
    if (feedbackEl) feedbackEl.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
}

/* ---------- "Meu barbeiro" favorito ---------- */
function lerBarbeiroFavorito() {
  try {
    return validarBarbeiroFavorito(
      localStorage.getItem("navalha-brasa-demo-barbeiro-favorito"), PROFISSIONAIS);
  } catch { return ""; }
}

const gradeBarbeiros = document.getElementById("gradeBarbeiros");
const favoritoFeedback = document.getElementById("favoritoFeedback");
const favoritoStatus = document.getElementById("favoritoStatus");
const botaoMarcarFavorito = document.getElementById("botaoMarcarFavorito");
const botaoRemoverFavorito = document.getElementById("botaoRemoverFavorito");

function nomeCurtoProfissional(prof) {
  return prof.nome.replace(" (barbeiro demonstrativo)", "");
}

function sincronizarFavoritoUI(mensagem) {
  const favoritoId = lerBarbeiroFavorito();
  const favorito = PROFISSIONAIS.find((prof) => prof.id === favoritoId);
  gradeBarbeiros.querySelectorAll("[data-favorito-barbeiro]").forEach((botao) => {
    const ehFavorito = botao.dataset.favoritoBarbeiro === favoritoId;
    const prof = PROFISSIONAIS.find((p) => p.id === botao.dataset.favoritoBarbeiro);
    botao.setAttribute("aria-pressed", String(ehFavorito));
    botao.classList.toggle("ativo", ehFavorito);
    botao.textContent = ehFavorito
      ? "★ Meu barbeiro — tocar para remover"
      : `Marcar ${nomeCurtoProfissional(prof)} como meu barbeiro`;
  });
  gradeBarbeiros.querySelectorAll("[data-selo-favorito]").forEach((selo) => {
    selo.hidden = selo.dataset.seloFavorito !== favoritoId;
  });
  favoritoStatus.textContent = favorito
    ? `Meu barbeiro: ${nomeCurtoProfissional(favorito)} (salvo neste navegador e pré-selecionado ao abrir o agendamento).`
    : "Nenhum barbeiro favorito salvo neste navegador.";
  botaoRemoverFavorito.hidden = !favorito;
  const selecionado = profissionalSelecionado();
  if (selecionado.id === "sem-preferencia") {
    botaoMarcarFavorito.disabled = true;
    botaoMarcarFavorito.textContent = "Escolha um barbeiro para marcar como favorito";
  } else if (selecionado.id === favoritoId) {
    botaoMarcarFavorito.disabled = true;
    botaoMarcarFavorito.textContent = `${nomeCurtoProfissional(selecionado)} já é o seu barbeiro favorito`;
  } else {
    botaoMarcarFavorito.disabled = false;
    botaoMarcarFavorito.textContent = `Marcar ${nomeCurtoProfissional(selecionado)} como meu barbeiro`;
  }
  if (mensagem) favoritoFeedback.textContent = mensagem;
}

function definirBarbeiroFavorito(id) {
  const valido = validarBarbeiroFavorito(id, PROFISSIONAIS);
  if (!valido) return;
  try { localStorage.setItem("navalha-brasa-demo-barbeiro-favorito", valido); } catch { /* vale só nesta visita */ }
  campoProfissional.value = valido;
  const filaBarbeiro = document.getElementById("filaBarbeiro");
  if (filaBarbeiro) filaBarbeiro.value = valido;
  aoTrocarBarbeiroAgenda(); // agenda da semana passa a ser a do novo favorito
  const prof = PROFISSIONAIS.find((p) => p.id === valido);
  sincronizarFavoritoUI(`${nomeCurtoProfissional(prof)} agora é o seu barbeiro favorito e já vem pré-selecionado no agendamento.`);
}

function removerBarbeiroFavorito() {
  removerSalvoDemo("navalha-brasa-demo-barbeiro-favorito");
  campoProfissional.value = "sem-preferencia";
  aoTrocarBarbeiroAgenda(); // agenda volta a mostrar todos os barbeiros
  sincronizarFavoritoUI("Barbeiro favorito removido deste navegador.");
}

function renderizarBarbeiros() {
  gradeBarbeiros.innerHTML = PROFISSIONAIS
    .filter((prof) => prof.id !== "sem-preferencia")
    .map((prof) => `
    <article class="cartao-barbeiro">
      <span class="selo-destaque" data-selo-favorito="${prof.id}" hidden>Meu barbeiro</span>
      <span class="barbeiro-avatar" aria-hidden="true">${escaparHTMLDemo(nomeCurtoProfissional(prof).charAt(0))}</span>
      <span class="servico-categoria">Barbeiro demonstrativo</span>
      <h3>${escaparHTMLDemo(nomeCurtoProfissional(prof))}</h3>
      <p class="barbeiro-especialidade">${escaparHTMLDemo(prof.especialidade)}</p>
      <p>${escaparHTMLDemo(prof.descricao)}</p>
      <div class="barbeiro-acoes">
        <button type="button" class="botao botao-secundario botao-compacto botao-favorito" data-favorito-barbeiro="${prof.id}" aria-pressed="false">Marcar como meu barbeiro</button>
        <button type="button" class="servico-agendar" data-agendar-barbeiro="${prof.id}">Agendar com ${escaparHTMLDemo(nomeCurtoProfissional(prof))}</button>
      </div>
    </article>`).join("");

  gradeBarbeiros.querySelectorAll("[data-favorito-barbeiro]").forEach((botao) => {
    botao.addEventListener("click", () => {
      if (lerBarbeiroFavorito() === botao.dataset.favoritoBarbeiro) removerBarbeiroFavorito();
      else definirBarbeiroFavorito(botao.dataset.favoritoBarbeiro);
    });
  });
  gradeBarbeiros.querySelectorAll("[data-agendar-barbeiro]").forEach((botao) => {
    botao.addEventListener("click", () => {
      campoProfissional.value = botao.dataset.agendarBarbeiro;
      sincronizarFavoritoUI();
      aoTrocarBarbeiroAgenda(); // agenda da semana já abre a desse barbeiro
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
      campoServico.focus({ preventScroll: true });
    });
  });
}

botaoMarcarFavorito.addEventListener("click", () => definirBarbeiroFavorito(campoProfissional.value));
botaoRemoverFavorito.addEventListener("click", removerBarbeiroFavorito);
campoProfissional.addEventListener("change", () => sincronizarFavoritoUI());

/* ---------- Produtos com sacola demonstrativa ---------- */
const CHAVE_SACOLA = "navalha-brasa-demo-sacola-produtos";
let sacolaDemo = validarSacolaSalva(lerJSONDemo(CHAVE_SACOLA), PRODUTOS);
const gradeProdutos = document.getElementById("gradeProdutos");
const produtosFeedback = document.getElementById("produtosFeedback");
const sacolaContagem = document.getElementById("sacolaContagem");
const botaoAbrirSacola = document.getElementById("botaoAbrirSacola");
const sacolaDialog = document.getElementById("sacolaDialog");
const sacolaItens = document.getElementById("sacolaItens");
const sacolaVazia = document.getElementById("sacolaVazia");
const sacolaTotais = document.getElementById("sacolaTotais");
const sacolaFeedback = document.getElementById("sacolaFeedback");
const sacolaFinalizar = document.getElementById("sacolaFinalizar");
const sacolaWhats = document.getElementById("sacolaWhats");
let focoAnteriorSacola = null;

function mensagemSacolaDemo() {
  const { itens, subtotal, total } = calcularTotaisSacola(sacolaDemo, PRODUTOS);
  const linhas = [
    "Olá, Navalha & Brasa Barbearia! Montei esta sacola demonstrativa pelo site:",
    ""
  ];
  itens.forEach(({ produto, quantidade, subtotalLinha }) => {
    linhas.push(`• ${quantidade}x ${produto.nome} — ${pgtoMoeda(subtotalLinha)}`);
  });
  linhas.push(
    `Subtotal: ${pgtoMoeda(subtotal)}`,
    "Retirada na barbearia (demonstrativo): grátis",
    `Total demonstrativo: ${pgtoMoeda(total)}`,
    "",
    "Sei que é uma demonstração: nenhuma venda real é feita nesta página. Obrigado!"
  );
  return linhas.join("\n");
}

function atualizarSacolaUI(mensagem) {
  const { itens, quantidadeTotal, subtotal, total } = calcularTotaisSacola(sacolaDemo, PRODUTOS);
  sacolaContagem.textContent = String(quantidadeTotal);
  sacolaContagem.setAttribute("aria-label",
    quantidadeTotal === 1 ? "1 item na sacola" : `${quantidadeTotal} itens na sacola`);
  gradeProdutos.querySelectorAll("[data-quantidade-produto]").forEach((selo) => {
    const qtd = sacolaDemo[selo.dataset.quantidadeProduto] || 0;
    selo.hidden = qtd === 0;
    selo.textContent = qtd === 1 ? "1 na sacola" : `${qtd} na sacola`;
  });

  // Preserva o foco nos controles de quantidade ao redesenhar a sacola.
  const ativo = document.activeElement;
  const focoSacola = ativo && sacolaItens.contains(ativo) && ativo.dataset.acaoSacola
    ? { acao: ativo.dataset.acaoSacola, id: ativo.dataset.produtoSacola }
    : null;

  sacolaItens.innerHTML = itens.map(({ produto, quantidade, subtotalLinha }) => `
    <div class="sacola-item">
      <div class="sacola-item-info">
        <strong>${escaparHTMLDemo(produto.nome)}</strong>
        <span>${pgtoMoeda(produto.preco)} cada · marca fictícia demonstrativa</span>
      </div>
      <div class="sacola-quantidade" role="group" aria-label="Quantidade de ${escaparHTMLDemo(produto.nome)}">
        <button type="button" data-acao-sacola="diminuir" data-produto-sacola="${produto.id}" aria-label="Diminuir quantidade de ${escaparHTMLDemo(produto.nome)}">−</button>
        <strong aria-label="Quantidade atual">${quantidade}</strong>
        <button type="button" data-acao-sacola="aumentar" data-produto-sacola="${produto.id}" aria-label="Aumentar quantidade de ${escaparHTMLDemo(produto.nome)}" ${quantidade >= 9 ? "disabled" : ""}>+</button>
      </div>
      <strong class="sacola-item-subtotal">${pgtoMoeda(subtotalLinha)}</strong>
      <button type="button" class="sacola-remover" data-acao-sacola="remover" data-produto-sacola="${produto.id}" aria-label="Remover ${escaparHTMLDemo(produto.nome)} da sacola">Remover</button>
    </div>`).join("");

  sacolaItens.querySelectorAll("[data-acao-sacola]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = botao.dataset.produtoSacola;
      if (botao.dataset.acaoSacola === "aumentar") alterarQuantidadeSacola(id, 1);
      else if (botao.dataset.acaoSacola === "diminuir") alterarQuantidadeSacola(id, -1);
      else removerProdutoSacola(id);
    });
  });

  if (focoSacola && sacolaDialog.open) {
    const equivalente = sacolaItens.querySelector(
      `[data-acao-sacola="${focoSacola.acao}"][data-produto-sacola="${focoSacola.id}"]`);
    if (equivalente && !equivalente.disabled) equivalente.focus();
    else document.getElementById("sacolaTitulo").focus();
  }

  sacolaVazia.hidden = itens.length > 0;
  sacolaTotais.hidden = itens.length === 0;
  document.getElementById("sacolaSubtotal").textContent = pgtoMoeda(subtotal);
  document.getElementById("sacolaTotal").textContent = pgtoMoeda(total);
  sacolaFinalizar.disabled = itens.length === 0;
  if (itens.length === 0) {
    sacolaWhats.href = "#";
    sacolaWhats.setAttribute("aria-disabled", "true");
    sacolaWhats.tabIndex = -1;
  } else {
    sacolaWhats.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemSacolaDemo())}`;
    sacolaWhats.setAttribute("aria-disabled", "false");
    sacolaWhats.removeAttribute("tabindex");
  }
  if (mensagem) {
    produtosFeedback.textContent = mensagem;
    sacolaFeedback.textContent = mensagem;
  }
}

function salvarSacolaDemo() {
  salvarJSONDemo(CHAVE_SACOLA, sacolaDemo);
}

function adicionarProdutoSacola(id) {
  const produto = PRODUTOS.find((p) => p.id === id);
  if (!produto) return;
  const atual = sacolaDemo[id] || 0;
  if (atual >= 9) {
    atualizarSacolaUI(`Quantidade máxima demonstrativa de ${produto.nome} na sacola (9).`);
    return;
  }
  sacolaDemo[id] = atual + 1;
  salvarSacolaDemo();
  atualizarSacolaUI(`${produto.nome} adicionado à sacola demonstrativa.`);
}

function alterarQuantidadeSacola(id, delta) {
  const produto = PRODUTOS.find((p) => p.id === id);
  if (!produto) return;
  const nova = (sacolaDemo[id] || 0) + delta;
  if (nova <= 0) {
    delete sacolaDemo[id];
    salvarSacolaDemo();
    atualizarSacolaUI(`${produto.nome} removido da sacola.`);
    return;
  }
  sacolaDemo[id] = Math.min(9, nova);
  salvarSacolaDemo();
  atualizarSacolaUI(`Quantidade de ${produto.nome} atualizada para ${sacolaDemo[id]}.`);
}

function removerProdutoSacola(id) {
  const produto = PRODUTOS.find((p) => p.id === id);
  delete sacolaDemo[id];
  salvarSacolaDemo();
  atualizarSacolaUI(produto ? `${produto.nome} removido da sacola.` : "Produto removido da sacola.");
}

function renderizarProdutos() {
  gradeProdutos.innerHTML = PRODUTOS.map((produto) => `
    <article class="cartao-produto">
      <span class="selo-destaque" data-quantidade-produto="${produto.id}" hidden></span>
      <span class="produto-arte" aria-hidden="true">${escaparHTMLDemo(produto.nome.charAt(0))}</span>
      <span class="servico-categoria">${escaparHTMLDemo(produto.categoria)} · marca fictícia</span>
      <h3>${escaparHTMLDemo(produto.nome)}</h3>
      <p>${escaparHTMLDemo(produto.descricao)}</p>
      <div class="servico-rodape">
        <div class="servico-preco">
          <strong>${formatarPreco(produto.preco)}</strong>
          <span>preço fictício demonstrativo</span>
        </div>
        <button type="button" class="servico-agendar" data-adicionar-produto="${produto.id}" aria-label="Adicionar ${escaparHTMLDemo(produto.nome)} à sacola">Adicionar</button>
      </div>
    </article>`).join("");
  gradeProdutos.querySelectorAll("[data-adicionar-produto]").forEach((botao) => {
    botao.addEventListener("click", () => adicionarProdutoSacola(botao.dataset.adicionarProduto));
  });
}

botaoAbrirSacola.addEventListener("click", () => {
  focoAnteriorSacola = document.activeElement;
  atualizarSacolaUI();
  if (!sacolaDialog.open) sacolaDialog.showModal();
  document.getElementById("sacolaTitulo").focus();
});
["sacolaFechar", "sacolaContinuar"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => sacolaDialog.close());
});
/* Esc fecha o dialog nativamente; ao fechar, o foco volta para quem abriu. */
sacolaDialog.addEventListener("close", () => {
  const anterior = focoAnteriorSacola;
  if (anterior && document.contains(anterior)) anterior.focus();
});

sacolaFinalizar.addEventListener("click", () => {
  const { itens, total } = calcularTotaisSacola(sacolaDemo, PRODUTOS);
  if (itens.length === 0) return;
  const mensagem = mensagemSacolaDemo();
  const aoEnviarWhats = () => {
    const linhas = mensagem.split("\n");
    if (window.formaPagamentoDemo) {
      linhas.splice(linhas.length - 2, 0, `Pagamento: ${window.formaPagamentoDemo}`);
    }
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
  };
  const aoNovoPedido = () => {
    document.getElementById("produtos").scrollIntoView({ behavior: "smooth" });
  };
  sacolaDialog.close();
  botaoAbrirSacola.focus();
  // Reutiliza a etapa de pagamento demonstrativa existente.
  abrirPagamentoDemo(total, aoEnviarWhats, aoNovoPedido, {
    contexto: "produtos",
    aoConfirmar: () => {
      sacolaDemo = {};
      salvarSacolaDemo();
      atualizarSacolaUI("Compra demonstrativa confirmada: a sacola foi esvaziada e nenhuma venda real foi feita.");
    }
  });
});

/* ---------- Cartão fidelidade digital demonstrativo ---------- */
const CHAVE_FIDELIDADE = "navalha-brasa-demo-cartao-fidelidade";
let carimbosFidelidade = limitarCarimbosFidelidade(
  Number((() => { try { return localStorage.getItem(CHAVE_FIDELIDADE); } catch { return null; } })()),
  FIDELIDADE_TOTAL_CARIMBOS);
const fidelidadeCarimbosEl = document.getElementById("fidelidadeCarimbos");
const fidelidadeBarra = document.getElementById("fidelidadeBarra");
const fidelidadeRecompensa = document.getElementById("fidelidadeRecompensa");

function renderizarFidelidade() {
  fidelidadeCarimbosEl.innerHTML = Array.from({ length: FIDELIDADE_TOTAL_CARIMBOS }, (_, i) =>
    `<span class="fidelidade-carimbo${i < carimbosFidelidade ? " cheio" : ""}">${i < carimbosFidelidade ? "✓" : i + 1}</span>`
  ).join("");
  fidelidadeBarra.setAttribute("aria-valuenow", String(carimbosFidelidade));
  document.getElementById("fidelidadeBarraPreenchimento").style.width =
    `${(carimbosFidelidade / FIDELIDADE_TOTAL_CARIMBOS) * 100}%`;
  document.getElementById("fidelidadeProgressoTexto").textContent =
    carimbosFidelidade === FIDELIDADE_TOTAL_CARIMBOS
      ? `${FIDELIDADE_TOTAL_CARIMBOS} de ${FIDELIDADE_TOTAL_CARIMBOS} carimbos — cartão completo!`
      : `${carimbosFidelidade} de ${FIDELIDADE_TOTAL_CARIMBOS} carimbos — faltam ${FIDELIDADE_TOTAL_CARIMBOS - carimbosFidelidade} para a recompensa demonstrativa`;
  if (carimbosFidelidade === FIDELIDADE_TOTAL_CARIMBOS) {
    fidelidadeRecompensa.innerHTML =
      "<strong>Recompensa fictícia desbloqueada:</strong> acabamento de contorno demonstrativo na próxima visita simulada, com o código demonstrativo <strong>FIDELIDADE-DEMO-10</strong>. É só uma simulação local — nenhuma recompensa real é garantida.";
    fidelidadeRecompensa.hidden = false;
  } else {
    fidelidadeRecompensa.hidden = true;
    fidelidadeRecompensa.innerHTML = "";
  }
  document.getElementById("fidelidadeAdicionar").disabled = carimbosFidelidade >= FIDELIDADE_TOTAL_CARIMBOS;
  document.getElementById("fidelidadeRemover").disabled = carimbosFidelidade <= 0;
  document.getElementById("fidelidadeReiniciar").disabled = carimbosFidelidade <= 0;
}

function definirCarimbosFidelidade(valor) {
  carimbosFidelidade = limitarCarimbosFidelidade(valor, FIDELIDADE_TOTAL_CARIMBOS);
  try { localStorage.setItem(CHAVE_FIDELIDADE, String(carimbosFidelidade)); } catch { /* segue sem salvar */ }
  renderizarFidelidade();
}
document.getElementById("fidelidadeAdicionar").addEventListener("click", () => definirCarimbosFidelidade(carimbosFidelidade + 1));
document.getElementById("fidelidadeRemover").addEventListener("click", () => definirCarimbosFidelidade(carimbosFidelidade - 1));
document.getElementById("fidelidadeReiniciar").addEventListener("click", () => definirCarimbosFidelidade(0));

/* ---------- Benefício de aniversário demonstrativo ---------- */
const CHAVE_ANIVERSARIO = "navalha-brasa-demo-aniversario";
const aniversarioDia = document.getElementById("aniversarioDia");
const aniversarioMes = document.getElementById("aniversarioMes");
const aniversarioErro = document.getElementById("aniversarioErro");
const aniversarioResultado = document.getElementById("aniversarioResultado");
const aniversarioRemover = document.getElementById("aniversarioRemover");

function lerAniversarioSalvo() {
  const dados = lerJSONDemo(CHAVE_ANIVERSARIO);
  if (!dados || typeof dados !== "object") return null;
  const dia = Math.trunc(Number(dados.dia));
  const mes = Math.trunc(Number(dados.mes));
  return validarDiaMesAniversario(dia, mes) ? { dia, mes } : null;
}

function renderizarAniversario() {
  const salvo = lerAniversarioSalvo();
  aniversarioRemover.hidden = !salvo;
  if (!salvo) {
    aniversarioResultado.hidden = true;
    aniversarioResultado.innerHTML = "";
    return;
  }
  aniversarioDia.value = String(salvo.dia);
  aniversarioMes.value = String(salvo.mes);
  const dataTexto = `${String(salvo.dia).padStart(2, "0")}/${String(salvo.mes).padStart(2, "0")}`;
  const beneficio = beneficioAniversario(salvo.dia, salvo.mes, new Date());
  aniversarioResultado.classList.toggle("ativo", beneficio.ativo);
  if (beneficio.ativo) {
    const quando = beneficio.hojeEhAniversario
      ? "Hoje é o seu aniversário nesta demonstração!"
      : beneficio.mesmoMes
        ? "É o mês do seu aniversário nesta demonstração!"
        : `Seu aniversário está próximo: faltam ${beneficio.diasRestantes} ${beneficio.diasRestantes === 1 ? "dia" : "dias"}.`;
    aniversarioResultado.innerHTML =
      `<strong>${quando}</strong> Benefício fictício demonstrativo para ${dataTexto}: acabamento de barba demonstrativo na visita do aniversário, com o código demonstrativo <strong>${beneficio.codigo}</strong>. Nenhum benefício real é garantido.`;
  } else {
    aniversarioResultado.innerHTML =
      `Dia e mês salvos neste navegador: <strong>${dataTexto}</strong>. Faltam ${beneficio.diasRestantes} dias para o aniversário; o benefício fictício demonstrativo aparece aqui no mês do aniversário ou até 30 dias antes. Nenhum benefício real é garantido.`;
  }
  aniversarioResultado.hidden = false;
}

document.getElementById("formAniversario").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dia = Math.trunc(Number(aniversarioDia.value));
  const mes = Math.trunc(Number(aniversarioMes.value));
  if (!validarDiaMesAniversario(dia, mes)) {
    aniversarioErro.textContent = "Confira o dia e o mês do aniversário (só dia e mês, sem ano).";
    aniversarioErro.hidden = false;
    (aniversarioDia.value ? aniversarioMes : aniversarioDia).focus();
    return;
  }
  aniversarioErro.hidden = true;
  salvarJSONDemo(CHAVE_ANIVERSARIO, { dia, mes });
  renderizarAniversario();
});
aniversarioRemover.addEventListener("click", () => {
  removerSalvoDemo(CHAVE_ANIVERSARIO);
  aniversarioDia.value = "";
  aniversarioMes.value = "";
  aniversarioErro.hidden = true;
  renderizarAniversario();
  aniversarioDia.focus();
});

/* ---------- Fila de espera com aviso demonstrativo ---------- */
const CHAVE_FILA = "navalha-brasa-demo-fila-espera";
const HORARIOS_FILA = [...new Set([...HORARIOS_SEMANA, ...HORARIOS_SABADO])];
let filaAtual = validarEntradaFila(lerJSONDemo(CHAVE_FILA), PROFISSIONAIS, SERVICOS, HORARIOS_FILA);
const formFila = document.getElementById("formFila");
const filaNome = document.getElementById("filaNome");
const filaBarbeiro = document.getElementById("filaBarbeiro");
const filaServico = document.getElementById("filaServico");
const filaData = document.getElementById("filaData");
const filaHorario = document.getElementById("filaHorario");
const filaErro = document.getElementById("filaErro");
const filaStatus = document.getElementById("filaStatus");
const filaFeedback = document.getElementById("filaFeedback");
const filaFeedbackGeral = document.getElementById("filaFeedbackGeral");

function atualizarHorariosFila() {
  const valorAnterior = filaHorario.value;
  let horarios = [];
  let aviso = "Escolha…";
  if (filaData.value) {
    const [ano, mes, dia] = filaData.value.split("-").map(Number);
    const diaSemana = new Date(ano, mes - 1, dia).getDay();
    if (diaSemana === 0) aviso = "Domingo não atendemos";
    else horarios = diaSemana === 6 ? HORARIOS_SABADO : HORARIOS_SEMANA;
    if (filaData.value === dataLocalISO(new Date())) {
      const agora = new Date();
      horarios = horarios.filter((h) => {
        const [hh, mm] = h.split(":").map(Number);
        return hh > agora.getHours() || (hh === agora.getHours() && mm > agora.getMinutes());
      });
      if (horarios.length === 0 && diaSemana !== 0) aviso = "Sem horários restantes hoje";
    }
  }
  filaHorario.innerHTML = `<option value="">${aviso}</option>` +
    horarios.map((h) => `<option value="${h}">${h.replace(":", "h")}</option>`).join("");
  if (horarios.includes(valorAnterior)) filaHorario.value = valorAnterior;
  filaHorario.disabled = horarios.length === 0;
}

function mensagemFilaDemo(entrada) {
  const barbeiro = PROFISSIONAIS.find((prof) => prof.id === entrada.barbeiroId);
  const servico = SERVICOS.find((s) => s.id === entrada.servicoId);
  return [
    `Olá, Navalha & Brasa Barbearia! ${entrada.nome ? `Sou ${entrada.nome} e ` : ""}quero entrar na fila de espera demonstrativa:`,
    "",
    `Barbeiro desejado: ${barbeiro ? barbeiro.nome : "Sem preferência"}`,
    `Serviço desejado: ${servico ? servico.nome : "a confirmar"}`,
    `Dia desejado: ${formatarDataBR(entrada.dataISO)}`,
    `Horário desejado: ${entrada.horario.replace(":", "h")}`,
    `Posição demonstrativa na fila: ${entrada.posicao}º lugar`,
    "",
    "Sei que é uma demonstração e que nenhum aviso automático real é enviado. Se abrir uma vaga, podem me avisar por aqui? Obrigado!"
  ].join("\n");
}

function renderizarFila() {
  if (!filaAtual) {
    filaStatus.hidden = true;
    formFila.hidden = false;
    return;
  }
  formFila.hidden = true;
  filaStatus.hidden = false;
  const barbeiro = PROFISSIONAIS.find((prof) => prof.id === filaAtual.barbeiroId);
  const servico = SERVICOS.find((s) => s.id === filaAtual.servicoId);
  const aFrente = filaAtual.posicao - 1;
  document.getElementById("filaPosicao").textContent =
    `Você está em ${filaAtual.posicao}º lugar na fila demonstrativa (${aFrente} ${aFrente === 1 ? "pessoa simulada" : "pessoas simuladas"} à sua frente).`;
  document.getElementById("filaDetalhes").innerHTML = `
    ${filaAtual.nome ? `<div><dt>Nome</dt><dd>${escaparHTMLDemo(filaAtual.nome)}</dd></div>` : ""}
    <div><dt>Barbeiro desejado</dt><dd>${escaparHTMLDemo(barbeiro ? barbeiro.nome : "Sem preferência")}</dd></div>
    <div><dt>Serviço desejado</dt><dd>${escaparHTMLDemo(servico ? servico.nome : "a confirmar")}</dd></div>
    <div><dt>Dia desejado</dt><dd>${escaparHTMLDemo(formatarDataBR(filaAtual.dataISO))}</dd></div>
    <div><dt>Horário desejado</dt><dd>${escaparHTMLDemo(filaAtual.horario.replace(":", "h"))}</dd></div>`;
  const mensagem = mensagemFilaDemo(filaAtual);
  document.getElementById("filaMensagem").textContent = mensagem;
  document.getElementById("filaWhats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

function inicializarFila() {
  filaBarbeiro.innerHTML = PROFISSIONAIS
    .map((prof) => `<option value="${prof.id}">${escaparHTMLDemo(prof.nome)}</option>`)
    .join("");
  filaBarbeiro.value = lerBarbeiroFavorito() || "sem-preferencia";
  filaServico.innerHTML = `<option value="">Escolha um serviço…</option>` + SERVICOS
    .map((s) => `<option value="${s.id}">${escaparHTMLDemo(s.nome)} — ${formatarPreco(s.preco)} (${s.duracao})</option>`)
    .join("");
  const hoje = new Date();
  filaData.min = dataLocalISO(hoje);
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + 60);
  filaData.max = dataLocalISO(limite);
  atualizarHorariosFila();
  renderizarFila();
}

filaData.addEventListener("change", () => {
  filaErro.hidden = true;
  atualizarHorariosFila();
});
formFila.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const mostrarErroFila = (mensagem, campo) => {
    filaErro.textContent = mensagem;
    filaErro.hidden = false;
    campo.focus();
  };
  if (!SERVICOS.some((s) => s.id === filaServico.value)) {
    mostrarErroFila("Escolha o serviço desejado para entrar na fila.", filaServico);
    return;
  }
  if (!filaData.value) {
    mostrarErroFila("Escolha o dia desejado.", filaData);
    return;
  }
  const [ano, mes, dia] = filaData.value.split("-").map(Number);
  if (new Date(ano, mes - 1, dia).getDay() === 0) {
    mostrarErroFila("Não atendemos aos domingos. Escolha outro dia, por favor.", filaData);
    return;
  }
  if (filaData.value < dataLocalISO(new Date())) {
    mostrarErroFila("Escolha um dia de hoje em diante.", filaData);
    return;
  }
  if (!filaHorario.value) {
    mostrarErroFila("Escolha o horário desejado.", filaHorario);
    return;
  }
  filaErro.hidden = true;
  filaAtual = {
    nome: filaNome.value.trim().slice(0, 80),
    barbeiroId: PROFISSIONAIS.some((prof) => prof.id === filaBarbeiro.value)
      ? filaBarbeiro.value : "sem-preferencia",
    servicoId: filaServico.value,
    dataISO: filaData.value,
    horario: filaHorario.value,
    posicao: posicaoDemonstrativaFila(
      `${filaBarbeiro.value}|${filaServico.value}|${filaData.value}|${filaHorario.value}`)
  };
  salvarJSONDemo(CHAVE_FILA, filaAtual);
  filaFeedback.textContent = "Você entrou na fila demonstrativa salva neste navegador. Nenhum aviso automático real será enviado.";
  filaFeedbackGeral.textContent = "";
  renderizarFila();
  document.getElementById("filaStatusTitulo").focus();
});
document.getElementById("filaCopiar").addEventListener("click", () => {
  copiarTextoDemo(document.getElementById("filaMensagem").textContent, filaFeedback,
    "Mensagem de aviso da fila copiada.");
});
document.getElementById("filaSair").addEventListener("click", () => {
  filaAtual = null;
  removerSalvoDemo(CHAVE_FILA);
  formFila.reset();
  filaBarbeiro.value = lerBarbeiroFavorito() || "sem-preferencia";
  atualizarHorariosFila();
  filaFeedback.textContent = "";
  renderizarFila();
  filaFeedbackGeral.textContent = "Você saiu da fila demonstrativa. Pode entrar de novo quando quiser.";
  filaServico.focus();
});

/* ---------- Início das evoluções demonstrativas ---------- */
renderizarBarbeiros();
sincronizarFavoritoUI();
renderizarProdutos();
atualizarSacolaUI();
renderizarFidelidade();
renderizarAniversario();
inicializarFila();

/* ---------- Pagar agora / pagar no dia + área do profissional ----------
   No agendamento, a escolha "pagar agora" abre a etapa Pix/cartão
   demonstrativa existente; "pagar no dia" pula essa etapa e confirma
   direto, com a escolha no resumo, na confirmação e no WhatsApp
   fictício. A área "Meu dia" é demonstrativa: clientes, produtos e
   totais são fictícios, gerados de forma determinística a partir da
   mesma agenda demonstrativa da semana (horários ocupados = clientes
   do dia), sem dado real e sem lembrete automático. */
/* MEU-DIA-LOGICA-INICIO */
const MEU_DIA_CLIENTES = ["Marcos (cliente fictício)", "Felipe (cliente fictício)", "André (cliente fictício)", "Bruno (cliente fictício)", "Caio (cliente fictício)", "Rodrigo (cliente fictício)", "Vinícius (cliente fictício)", "Leonardo (cliente fictício)", "Gabriel (cliente fictício)", "Rafael M. (cliente fictício)"];

function quandoPagarSelecionado() {
  const marcado = document.querySelector('input[name="quandoPagar"]:checked');
  return marcado && marcado.value === "no-dia" ? "no-dia" : "agora";
}
function rotuloQuandoPagar(item) {
  if (!item || item.gratuita) return "";
  return quandoPagarSelecionado() === "no-dia"
    ? `pagar no dia do atendimento (${formatarPreco(item.preco)}), sem pagar agora`
    : "pagar agora no site (Pix ou cartão demonstrativo)";
}
function meuDiaHash(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
function meuDiaIndice(semente, total) {
  return Math.min(total - 1, Math.floor(meuDiaHash(semente) * total));
}
/* Monta o dia fictício do profissional: atendimentos nos horários
   ocupados da agenda demonstrativa, produtos vendidos pelo site e
   totais. Função pura (recebe catálogos e o conjunto de ocupados),
   para poder ser testada isolada. */
function montarMeuDiaDemo(profId, dataISO, grade, ocupados, servicos, produtos, clientes) {
  const atendimentos = grade.map((horario) => {
    if (!ocupados.has(horario)) return { horario, livre: true };
    const semente = `${profId}|${dataISO}|${horario}`;
    const servico = servicos[meuDiaIndice(`${semente}|servico`, servicos.length)];
    return {
      horario,
      livre: false,
      cliente: clientes[meuDiaIndice(`${semente}|cliente`, clientes.length)],
      servico: servico.nome,
      duracao: servico.duracao || "",
      preco: servico.preco,
      pagoAgora: meuDiaHash(`${semente}|pagamento`) < 0.55
    };
  });
  const vendidos = [];
  if (grade.length && produtos.length) {
    const quantidadeItens = 2 + meuDiaIndice(`${profId}|${dataISO}|produtos`, 3); // 2 a 4 itens
    const usados = new Set();
    for (let i = 0; i < quantidadeItens; i++) {
      let indice = meuDiaIndice(`${profId}|${dataISO}|produto|${i}`, produtos.length);
      while (usados.has(indice)) indice = (indice + 1) % produtos.length;
      usados.add(indice);
      const produto = produtos[indice];
      const quantidade = 1 + meuDiaIndice(`${profId}|${dataISO}|qtd|${i}`, 2); // 1 ou 2
      vendidos.push({ nome: produto.nome, quantidade, preco: produto.preco, subtotal: produto.preco * quantidade });
    }
  }
  const totalServicos = atendimentos.reduce((soma, a) => soma + (a.livre ? 0 : a.preco), 0);
  const totalProdutos = vendidos.reduce((soma, p) => soma + p.subtotal, 0);
  const pagoAgora = atendimentos.reduce((soma, a) => soma + (!a.livre && a.pagoAgora ? a.preco : 0), 0);
  return {
    atendimentos,
    produtos: vendidos,
    totalServicos,
    totalProdutos,
    totalDia: totalServicos + totalProdutos,
    pagoAgora,
    aReceberNoDia: totalServicos - pagoAgora,
    ocupados: atendimentos.filter((a) => !a.livre).length,
    livres: atendimentos.filter((a) => a.livre).length
  };
}

/* Controle financeiro demonstrativo: resume uma lista de dias fictícios
   (montados por montarMeuDiaDemo) em faturamento de serviços +
   produtos, já pago (serviços pagos agora no site + produtos vendidos
   pelo site) e a receber no dia. Função pura, testável isolada. */
function resumirFinanceiroDemo(dias) {
  const resumo = { total: 0, servicos: 0, produtos: 0, jaPago: 0, aReceber: 0, atendimentos: 0, itensProdutos: 0 };
  (dias || []).forEach((dia) => {
    if (!dia) return;
    resumo.servicos += dia.totalServicos || 0;
    resumo.produtos += dia.totalProdutos || 0;
    resumo.jaPago += (dia.pagoAgora || 0) + (dia.totalProdutos || 0);
    resumo.aReceber += dia.aReceberNoDia || 0;
    resumo.atendimentos += dia.ocupados || 0;
    resumo.itensProdutos += (dia.produtos || []).reduce((soma, p) => soma + (p.quantidade || 0), 0);
  });
  resumo.total = resumo.servicos + resumo.produtos;
  return resumo;
}
/* Entradas agrupadas por serviço e por produto num conjunto de dias
   fictícios, ordenadas da maior para a menor entrada. */
function entradasPorItemDemo(dias) {
  const servicos = new Map();
  const produtos = new Map();
  (dias || []).forEach((dia) => {
    if (!dia) return;
    (dia.atendimentos || []).forEach((a) => {
      if (a.livre) return;
      const atual = servicos.get(a.servico) || { nome: a.servico, quantidade: 0, total: 0 };
      atual.quantidade += 1;
      atual.total += a.preco || 0;
      servicos.set(a.servico, atual);
    });
    (dia.produtos || []).forEach((p) => {
      const atual = produtos.get(p.nome) || { nome: p.nome, quantidade: 0, total: 0 };
      atual.quantidade += p.quantidade || 0;
      atual.total += p.subtotal || 0;
      produtos.set(p.nome, atual);
    });
  });
  const ordenar = (mapa) => [...mapa.values()].sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome));
  return { servicos: ordenar(servicos), produtos: ordenar(produtos) };
}
/* Estoque demonstrativo: quantidade inicial fictícia por produto (na
   ordem do catálogo, já com itens baixos e acabando para demonstrar o
   aviso), estoque mínimo e estado a partir da quantidade atual. */
const ESTOQUE_MINIMO_DEMO = 5;
const ESTOQUE_INICIAL_DEMO = [16, 3, 10, 2, 20, 6, 12, 1];
function estoqueInicialDemo(produtos) {
  const estoque = {};
  (produtos || []).forEach((produto, indice) => {
    estoque[produto.id] = ESTOQUE_INICIAL_DEMO[indice % ESTOQUE_INICIAL_DEMO.length];
  });
  return estoque;
}
function estadoEstoqueDemo(quantidade, minimo = ESTOQUE_MINIMO_DEMO) {
  const qtd = Number(quantidade);
  if (!Number.isInteger(qtd) || qtd <= 0) return { chave: "sem-estoque", rotulo: "Sem estoque (demonstrativo)" };
  if (qtd <= 2) return { chave: "acabando", rotulo: "Acabando — repor logo (demonstrativo)" };
  if (qtd <= minimo) return { chave: "baixo", rotulo: "Estoque baixo (demonstrativo)" };
  return { chave: "ok", rotulo: "Estoque ok (demonstrativo)" };
}
function estoqueValidadoDemo(bruto, produtos) {
  const inicial = estoqueInicialDemo(produtos);
  if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) return inicial;
  const limpo = {};
  (produtos || []).forEach((produto) => {
    const qtd = Number(bruto[produto.id]);
    limpo[produto.id] = Number.isInteger(qtd) && qtd >= 0 && qtd <= 999 ? qtd : inicial[produto.id];
  });
  return limpo;
}
/* MEU-DIA-LOGICA-FIM */

(() => {
  const selectProf = document.getElementById("meuDiaProfissional");
  const chipsProf = document.getElementById("meuDiaProfissionais");
  const campoDia = document.getElementById("meuDiaData");
  if (!selectProf || !chipsProf || !campoDia) return;
  const resumo = document.getElementById("meuDiaResumo");
  const cartoes = document.getElementById("meuDiaCartoes");
  const lembrete = document.getElementById("meuDiaLembrete");
  const agendaEl = document.getElementById("meuDiaAgenda");
  const produtosEl = document.getElementById("meuDiaProdutos");
  const totaisEl = document.getElementById("meuDiaTotais");
  const profissionais = PROFISSIONAIS.filter((prof) => prof.id !== "sem-preferencia");
  const hojeISO = dataLocalISO(new Date());
  const limiteMinISO = somarDiasISO(hojeISO, -7);
  const limiteMaxISO = somarDiasISO(hojeISO, 60);

  selectProf.innerHTML = profissionais
    .map((prof) => `<option value="${prof.id}">${prof.nome}</option>`).join("");
  const favorito = typeof lerBarbeiroFavorito === "function" ? lerBarbeiroFavorito() : "";
  selectProf.value = profissionais.some((prof) => prof.id === favorito) ? favorito : profissionais[0].id;
  campoDia.min = limiteMinISO;
  campoDia.max = limiteMaxISO;
  campoDia.value = hojeISO;

  function nomeCurto(prof) {
    return prof.nome.split(" — ")[0].split(" (")[0];
  }

  const periodosEl = document.getElementById("meuDiaPeriodos");
  const graficoEl = document.getElementById("meuDiaGrafico");
  const graficoResumoEl = document.getElementById("meuDiaGraficoResumo");
  const entradasServicosEl = document.getElementById("meuDiaEntradasServicos");
  const entradasProdutosEl = document.getElementById("meuDiaEntradasProdutos");
  const estoqueResumoEl = document.getElementById("meuDiaEstoqueResumo");
  const estoqueListaEl = document.getElementById("meuDiaEstoqueLista");
  const estoqueFeedbackEl = document.getElementById("meuDiaEstoqueFeedback");
  const CHAVE_ESTOQUE_DEMO = "navalha-brasa-demo-estoque";
  function lerEstoqueDemo() {
    try { return estoqueValidadoDemo(JSON.parse(localStorage.getItem(CHAVE_ESTOQUE_DEMO) || "null"), PRODUTOS); }
    catch { return estoqueInicialDemo(PRODUTOS); }
  }
  let estoqueDemo = lerEstoqueDemo();
  function salvarEstoqueDemo() {
    try { localStorage.setItem(CHAVE_ESTOQUE_DEMO, JSON.stringify(estoqueDemo)); } catch { /* vale só nesta visita */ }
  }
  function diaFinanceiroDemo(profId, dataISO) {
    const grade = gradeDoDiaISO(dataISO);
    const ocupados = grade.length ? horariosOcupadosDemo(profId, dataISO, new Date()) : new Set();
    return montarMeuDiaDemo(profId, dataISO, grade, ocupados, SERVICOS, PRODUTOS, MEU_DIA_CLIENTES);
  }
  function diasEntreDemo(inicioISO, quantidadeDias) {
    return Array.from({ length: quantidadeDias }, (_, i) => somarDiasISO(inicioISO, i));
  }
  function cartaoPeriodoDemo(titulo, periodoTexto, resumoFinanceiro) {
    return `<article class="meu-dia-periodo">
      <h4>${titulo}</h4>
      <p class="meu-dia-periodo-quando">${periodoTexto}</p>
      <strong class="meu-dia-periodo-total">${formatarPreco(resumoFinanceiro.total)}</strong>
      <dl class="meu-dia-totais">
        <div><dt>Serviços</dt><dd>${formatarPreco(resumoFinanceiro.servicos)}</dd></div>
        <div><dt>Produtos pelo site</dt><dd>${formatarPreco(resumoFinanceiro.produtos)}</dd></div>
        <div><dt>Já pago</dt><dd>${formatarPreco(resumoFinanceiro.jaPago)}</dd></div>
        <div><dt>A receber no dia</dt><dd>${formatarPreco(resumoFinanceiro.aReceber)}</dd></div>
        <div><dt>Atendimentos</dt><dd>${resumoFinanceiro.atendimentos}</dd></div>
      </dl>
    </article>`;
  }
  function listaEntradasDemo(itens, unidade) {
    if (!itens.length) return `<li class="meu-dia-vazio">Nenhuma entrada demonstrativa neste mês.</li>`;
    const maior = Math.max(...itens.map((item) => item.total), 1);
    return itens.map((item) => `<li class="meu-dia-entrada">
      <span class="meu-dia-entrada-nome">${item.nome}<small>${item.quantidade} ${unidade}</small></span>
      <span class="meu-dia-entrada-barra" aria-hidden="true"><span style="width:${Math.max(4, Math.round((item.total / maior) * 100))}%"></span></span>
      <strong>${formatarPreco(item.total)}</strong>
    </li>`).join("");
  }
  function renderizarFinanceiroDemo(prof, dataISO, diaSelecionado) {
    if (!periodosEl) return;
    const inicioSemana = segundaDaSemanaISO(dataISO);
    const datasSemana = diasEntreDemo(inicioSemana, 7);
    const diasSemana = datasSemana.map((iso) => diaFinanceiroDemo(prof.id, iso));
    const [ano, mes] = dataISO.split("-").map(Number);
    const primeiroDoMes = `${ano}-${String(mes).padStart(2, "0")}-01`;
    const diasNoMes = new Date(ano, mes, 0).getDate();
    const diasMes = diasEntreDemo(primeiroDoMes, diasNoMes).map((iso) => diaFinanceiroDemo(prof.id, iso));
    const nomeMes = new Date(ano, mes - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    periodosEl.innerHTML = [
      cartaoPeriodoDemo("Faturamento diário", formatarDataBR(dataISO), resumirFinanceiroDemo([diaSelecionado])),
      cartaoPeriodoDemo("Faturamento semanal", `${formatarDataBR(inicioSemana)} a ${formatarDataBR(somarDiasISO(inicioSemana, 6))}`, resumirFinanceiroDemo(diasSemana)),
      cartaoPeriodoDemo("Faturamento mensal", nomeMes, resumirFinanceiroDemo(diasMes))
    ].join("");
    const nomesDias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const totaisSemana = diasSemana.map((dia) => dia.totalDia);
    const maiorDia = Math.max(...totaisSemana, 1);
    graficoEl.innerHTML = datasSemana.map((iso, indice) => {
      const total = totaisSemana[indice];
      const altura = total > 0 ? Math.max(6, Math.round((total / maiorDia) * 100)) : 0;
      return `<div class="meu-dia-barra${iso === dataISO ? " selecionado" : ""}">
        <span class="meu-dia-barra-valor">${total > 0 ? formatarPreco(total) : "fechado"}</span>
        <span class="meu-dia-barra-trilho" aria-hidden="true"><span style="height:${altura}%"></span></span>
        <span class="meu-dia-barra-dia">${nomesDias[indice]}<small>${iso.slice(8, 10)}/${iso.slice(5, 7)}</small></span>
      </div>`;
    }).join("");
    const melhorIndice = totaisSemana.indexOf(Math.max(...totaisSemana));
    graficoResumoEl.textContent = `Semana demonstrativa de ${nomeCurto(prof)}: melhor dia ${nomesDias[melhorIndice]} (${formatarDataBR(datasSemana[melhorIndice])}), com ${formatarPreco(totaisSemana[melhorIndice])} fictícios entre serviços e produtos. Domingo é fechado.`;
    const entradas = entradasPorItemDemo(diasMes);
    entradasServicosEl.innerHTML = listaEntradasDemo(entradas.servicos, "atendimento(s) no mês");
    entradasProdutosEl.innerHTML = listaEntradasDemo(entradas.produtos, "unidade(s) no mês");
  }
  function renderizarEstoqueDemo(diaSelecionado) {
    if (!estoqueListaEl) return;
    const vendidosHoje = new Map((diaSelecionado.produtos || []).map((p) => [p.nome, p.quantidade]));
    const alertas = PRODUTOS.filter((produto) => estadoEstoqueDemo(estoqueDemo[produto.id]).chave !== "ok");
    estoqueResumoEl.textContent = alertas.length
      ? `Aviso demonstrativo: ${alertas.length} produto(s) com estoque baixo, acabando ou sem estoque — ${alertas.map((p) => p.nome).join(", ")}.`
      : "Nenhum aviso de estoque nesta demonstração: todos os produtos estão acima do mínimo fictício.";
    estoqueListaEl.innerHTML = PRODUTOS.map((produto) => {
      const quantidade = estoqueDemo[produto.id];
      const estado = estadoEstoqueDemo(quantidade);
      const vendidos = vendidosHoje.get(produto.nome) || 0;
      return `<li class="meu-dia-estoque-item ${estado.chave}">
        <span class="meu-dia-estoque-nome">${produto.nome}<small>${formatarPreco(produto.preco)} · mínimo demonstrativo: ${ESTOQUE_MINIMO_DEMO} un.${vendidos ? ` · ${vendidos} vendido(s) no dia selecionado (fictício)` : ""}</small></span>
        <span class="meu-dia-estoque-qtd"><strong>${quantidade}</strong> un.<small class="meu-dia-estoque-estado">${estado.rotulo}</small></span>
        <span class="meu-dia-estoque-botoes">
          <button type="button" class="botao botao-secundario botao-compacto" data-estoque-entrada="${produto.id}" aria-label="Registrar entrada demonstrativa de 1 unidade de ${produto.nome}">Entrada +1</button>
          <button type="button" class="botao botao-secundario botao-compacto" data-estoque-saida="${produto.id}" aria-label="Registrar saída demonstrativa de 1 unidade de ${produto.nome}"${quantidade <= 0 ? " disabled" : ""}>Saída −1</button>
        </span>
      </li>`;
    }).join("");
    estoqueListaEl.querySelectorAll("[data-estoque-entrada], [data-estoque-saida]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const id = botao.dataset.estoqueEntrada || botao.dataset.estoqueSaida;
        const produto = PRODUTOS.find((p) => p.id === id);
        if (!produto) return;
        const delta = botao.dataset.estoqueEntrada ? 1 : -1;
        estoqueDemo[id] = Math.max(0, Math.min(999, (estoqueDemo[id] || 0) + delta));
        salvarEstoqueDemo();
        estoqueFeedbackEl.textContent = `${delta > 0 ? "Entrada" : "Saída"} demonstrativa registrada: ${produto.nome} agora tem ${estoqueDemo[id]} unidade(s) fictícias neste navegador.`;
        renderizarEstoqueDemo(diaSelecionado);
      });
    });
  }
  const botaoRestaurarEstoque = document.getElementById("meuDiaEstoqueRestaurar");
  if (botaoRestaurarEstoque) {
    botaoRestaurarEstoque.addEventListener("click", () => {
      estoqueDemo = estoqueInicialDemo(PRODUTOS);
      salvarEstoqueDemo();
      estoqueFeedbackEl.textContent = "Quantidades demonstrativas restauradas neste navegador.";
      renderizarMeuDia();
    });
  }
  function renderizarChips() {
    chipsProf.innerHTML = profissionais.map((prof) =>
      `<button type="button" class="meu-dia-profissional-botao" data-meu-dia-prof="${prof.id}" aria-pressed="${prof.id === selectProf.value}">${nomeCurto(prof)}</button>`
    ).join("");
    chipsProf.querySelectorAll("[data-meu-dia-prof]").forEach((botao) => {
      botao.addEventListener("click", () => {
        selectProf.value = botao.dataset.meuDiaProf;
        renderizarMeuDia();
      });
    });
  }
  function renderizarMeuDia() {
    const prof = profissionais.find((p) => p.id === selectProf.value) || profissionais[0];
    selectProf.value = prof.id;
    if (!campoDia.value || campoDia.value < limiteMinISO) campoDia.value = limiteMinISO;
    if (campoDia.value > limiteMaxISO) campoDia.value = limiteMaxISO;
    const dataISO = campoDia.value;
    const grade = gradeDoDiaISO(dataISO);
    const ocupados = grade.length ? horariosOcupadosDemo(prof.id, dataISO, new Date()) : new Set();
    const dia = montarMeuDiaDemo(prof.id, dataISO, grade, ocupados, SERVICOS, PRODUTOS, MEU_DIA_CLIENTES);
    const dataTexto = formatarDataBR(dataISO);
    renderizarChips();
    document.getElementById("meuDiaAnterior").disabled = dataISO <= limiteMinISO;
    document.getElementById("meuDiaProximo").disabled = dataISO >= limiteMaxISO;

    if (!grade.length) {
      resumo.textContent = `${nomeCurto(prof)} — ${dataTexto}: fechado neste dia (demonstrativo).`;
      cartoes.innerHTML = "";
      lembrete.textContent = "Dia de descanso: nenhum atendimento na agenda demonstrativa.";
      agendaEl.innerHTML = `<li class="meu-dia-vazio">Fechado — sem atendimentos demonstrativos neste dia.</li>`;
      produtosEl.innerHTML = `<li class="meu-dia-vazio">Nenhum produto vendido pelo site neste dia (fictício).</li>`;
      totaisEl.innerHTML = `<div><dt>Total do dia (demonstrativo)</dt><dd>${formatarPreco(0)}</dd></div>`;
      renderizarFinanceiroDemo(prof, dataISO, dia);
      renderizarEstoqueDemo(dia);
      return;
    }

    const agora = new Date();
    const ehHoje = dataISO === hojeISO;
    const proximo = dia.atendimentos.find((a) => !a.livre && (!ehHoje || (() => {
      const [hh, mm] = a.horario.split(":").map(Number);
      return hh > agora.getHours() || (hh === agora.getHours() && mm > agora.getMinutes());
    })()));
    resumo.textContent = `${nomeCurto(prof)} — ${dataTexto}: ${dia.ocupados} atendimento(s) demonstrativo(s) e ${dia.livres} horário(s) livre(s).`;
    cartoes.innerHTML = [
      [String(dia.ocupados), "atendimentos no dia (fictícios)"],
      [String(dia.livres), "horários livres"],
      [formatarPreco(dia.totalServicos), "em serviços (demonstrativo)"],
      [formatarPreco(dia.totalProdutos), "em produtos pelo site (fictício)"],
      [formatarPreco(dia.totalDia), "total do dia (demonstrativo)"]
    ].map(([valor, rotulo]) => `<div class="meu-dia-cartao"><strong>${valor}</strong><span>${rotulo}</span></div>`).join("");
    lembrete.innerHTML = proximo
      ? `<strong>Lembrete do próximo atendimento (demonstrativo):</strong> ${proximo.horario.replace(":", "h")} — ${proximo.cliente}, ${proximo.servico} (${proximo.duracao}), ${proximo.pagoAgora ? "já pago agora no site" : "pagar no dia"}. Nada é enviado automaticamente nesta demonstração.`
      : ehHoje
        ? "<strong>Lembrete (demonstrativo):</strong> nenhum atendimento restante hoje nesta agenda fictícia."
        : "<strong>Lembrete (demonstrativo):</strong> nenhum atendimento neste dia na agenda fictícia.";

    agendaEl.innerHTML = dia.atendimentos.map((a) => a.livre
      ? `<li class="meu-dia-atendimento livre"><span class="meu-dia-hora">${a.horario.replace(":", "h")}</span><span class="meu-dia-detalhe"><strong>Horário livre</strong><small>pode receber agendamento pelo site</small></span></li>`
      : `<li class="meu-dia-atendimento${proximo && a.horario === proximo.horario ? " proximo" : ""}"><span class="meu-dia-hora">${a.horario.replace(":", "h")}</span><span class="meu-dia-detalhe"><strong>${a.cliente}</strong><small>${a.servico} · ${a.duracao} · ${formatarPreco(a.preco)}</small><small class="${a.pagoAgora ? "meu-dia-selo-pago" : "meu-dia-selo-dia"}">${a.pagoAgora ? "Pago agora no site (demonstrativo)" : "Pagar no dia (demonstrativo)"}</small></span></li>`
    ).join("");
    produtosEl.innerHTML = dia.produtos.length
      ? dia.produtos.map((p) => `<li class="meu-dia-produto"><span>${p.quantidade}× ${p.nome}</span><strong>${formatarPreco(p.subtotal)}</strong></li>`).join("")
      : `<li class="meu-dia-vazio">Nenhum produto vendido pelo site neste dia (fictício).</li>`;
    totaisEl.innerHTML = `
      <div><dt>Serviços do dia</dt><dd>${formatarPreco(dia.totalServicos)}</dd></div>
      <div><dt>Já pago agora no site</dt><dd>${formatarPreco(dia.pagoAgora)}</dd></div>
      <div><dt>A receber no dia</dt><dd>${formatarPreco(dia.aReceberNoDia)}</dd></div>
      <div><dt>Produtos vendidos pelo site</dt><dd>${formatarPreco(dia.totalProdutos)}</dd></div>
      <div><dt>Total do dia (demonstrativo)</dt><dd>${formatarPreco(dia.totalDia)}</dd></div>`;
    renderizarFinanceiroDemo(prof, dataISO, dia);
    renderizarEstoqueDemo(dia);
  }

  selectProf.addEventListener("change", renderizarMeuDia);
  campoDia.addEventListener("change", renderizarMeuDia);
  document.getElementById("meuDiaAnterior").addEventListener("click", () => {
    campoDia.value = somarDiasISO(campoDia.value || hojeISO, -1);
    renderizarMeuDia();
  });
  document.getElementById("meuDiaProximo").addEventListener("click", () => {
    campoDia.value = somarDiasISO(campoDia.value || hojeISO, 1);
    renderizarMeuDia();
  });
  document.getElementById("meuDiaHoje").addEventListener("click", () => {
    campoDia.value = hojeISO;
    renderizarMeuDia();
  });
  renderizarMeuDia();
})();
