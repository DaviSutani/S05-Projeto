// App Inatel
// React (telas), HTML e CSS

const { useState, useEffect } = React;

// ===================== RESERVA DE ARMÁRIO =====================

// objeto do usuário
const usuario = { nome: "Davi", matricula: "123456", pendencia: false, acessibilidade: true };

// lista objetos de armários
const armarios = [
  { id: 1, formato: "padrao", status: true, acessivel: false },
  { id: 2, formato: "padrao", status: true, acessivel: false },
  { id: 3, formato: "padrao", status: true, acessivel: false },
  { id: 4, formato: "padrao", status: false, acessivel: true },
  { id: 5, formato: "padrao", status: false, acessivel: true },
  { id: 6, formato: "duplo", status: true, acessivel: true },
  { id: 7, formato: "duplo", status: false, acessivel: true },
  { id: 8, formato: "duplo", status: false, acessivel: true },  
];


function reservarArmario() {
  
  let tipoSelecionado = document.getElementById("tipoArmario").value;
  
  let armariosDisponiveis = armarios.filter(a => a.formato === tipoSelecionado && a.status === true &&
    
    usuario.acessibilidade === a.acessivel);
  
  if (armariosDisponiveis.length === 0) {
  document.getElementById("resultado").innerText = `Olá, ${usuario.nome}! Nenhum armário disponível para o tipo   selecionado.`;
    return;
  }
  
  let armarioSorteado = armariosDisponiveis[Math.floor(Math.random() * armariosDisponiveis.length)];
  
  const dataHoraReserva = new Date();
  
  const dataHoraEntrega = new Date(dataHoraReserva.getTime() + 24 * 60 * 60 * 1000);
  
  function formatarDataHora(data) {
    return data.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
  
  let armarioEmprestado = armarios.find(armario => armario.id === armarioSorteado.id);
  
  armarioEmprestado.status = false;
  
  armarioEmprestado.dataReserva = formatarDataHora(dataHoraReserva);
  
  armarioEmprestado.dataEntrega = formatarDataHora(dataHoraEntrega);
  
  usuario.pendencia = true;
  
document.getElementById("resultado").innerText = 
  `Olá, ${usuario.nome}! O armário ${armarioSorteado.id} foi reservado com sucesso!\n` +
  `Data e hora da reserva: ${armarioEmprestado.dataReserva}\n` +
  `Data e hora de entrega: ${armarioEmprestado.dataEntrega}`;
  
  console.log("Usuário:", usuario);
  console.log("Armários:", armarios);
}

// ===================== COMPONENTE DE AULAS =====================

const AULAS = [
  {
    "id": 1,
    "disciplina": "S05 - Interface Homem-máquina",
    "data": "ter",
    "horario": "10:00",
    "local": "P1-S17",
    "prova_alert": false,
    "prova": "12/05",
    "frequencia": "10/20",
    "nota": "9"
  },
  {
    "id": 2,
    "disciplina": "E01 - Circuitos Elétricos em Corrente Contínua",
    "data": "ter",
    "horario": "10:00",
    "local": "P1-S17",
    "prova_alert": true,
    "prova": "12/05",
    "frequencia": "10/20",
    "nota": "5"
  },
  {
    "id": 3,
    "disciplina": "M04 - Álgebra e Geometria Analítica",
    "data": "ter",
    "horario": "10:00",
    "local": "P1-S17",
    "prova_alert": true,
    "prova": "12/05",
    "frequencia": "10/20",
    "nota": "7"
  }
];

class AulasComponent extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.hoje = "ter";
    }
  
    connectedCallback() {
      this.loadData();
    }
  
    async loadData() {
      try {
        const aulas = AULAS;
        this.render(aulas);
      } catch (error) {
        console.error('Erro ao carregar os dados das aulas:', error);
      }
    }
    
    render(aulas) {
      const aulasDia = aulas.filter(a => a.data === this.hoje);
  
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'style.css';
      this.shadowRoot.appendChild(link); 
  
      this.shadowRoot.innerHTML += `
        <div>
          ${aulasDia.map(a => {
            const avaliador = a.nota;
            let style_cor;

            if (avaliador < 6){
              style_cor = "var(--nota_vermelha)";
            }
            if  (avaliador >= 6 && avaliador < 8){
              style_cor = "var(--nota_laranja)";
            }
            if (avaliador >= 8){
              style_cor = "var(--nota_verde)";
            }


            let provaDisplay = a.prova_alert ? '' : 'display: none;';
            return `
              <div class="comp-aula">
                <div class="lable-prova p_lable" style="${provaDisplay}">PROVA: <b>${a.prova}</b></div>
                <div class="titulo_aula">${a.disciplina}</div>
                <p class="p">Local e Horário: <b>${a.local} - ${a.horario}</b></p>
                <div class="lables">
                  <div class="lable-frequencia p_lable">FALTAS: <b>${a.frequencia}</b></div>
                  <div class="lable-nota p_lable" style="background-color: ${style_cor}">CR: <b>${a.nota}</b></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }
  
  customElements.define('aulas-component', AulasComponent);

// ===================== VAGAS E OPORTUNIDADES =====================
// Vagas e Oportunidades — nova funcionalidade do App Inatel (feita em React)
// Segue o wireframe entregue:
// Login → Início → Vagas → Detalhes da Vaga → Candidatura Enviada → Minhas Candidaturas
// e o Diagrama de Classes: Aluno —— Candidatura (0..* / 0..*) —— Vaga

const VAGAS = [
  {
    "id": 1,
    "titulo": "Estágio em Software Embarcado",
    "empresa": "Inatel Competence Center",
    "tipo": "estagio",
    "area": "Sistemas Embarcados",
    "modalidade": "Presencial",
    "local": "Santa Rita do Sapucaí - MG",
    "bolsa": 1200,
    "cargaHoraria": "20h semanais",
    "periodoMinimo": 1,
    "prazo": "2027-02-27",
    "requisitos": [
      "Ensino técnico em eletrônica, informática ou mecatrônica",
      "C ou C++",
      "Noções de microcontroladores"
    ]
  },
  {
    "id": 2,
    "titulo": "Iniciação Científica Júnior em IoT",
    "empresa": "Laboratório de Hardware - Inatel",
    "tipo": "ic",
    "area": "Internet das Coisas",
    "modalidade": "Presencial",
    "local": "Campus Inatel - Prédio 1",
    "bolsa": 700,
    "cargaHoraria": "12h semanais",
    "periodoMinimo": 1,
    "prazo": "2027-01-30",
    "requisitos": [
      "Interesse em pesquisa",
      "Programação básica",
      "Disponibilidade no período da tarde"
    ]
  },
  {
    "id": 3,
    "titulo": "Monitoria do Laboratório de Eletrônica",
    "empresa": "Pró-Reitoria de Graduação - Inatel",
    "tipo": "monitoria",
    "area": "Eletrônica",
    "modalidade": "Presencial",
    "local": "Campus Inatel - Prédio 2",
    "bolsa": 450,
    "cargaHoraria": "8h semanais",
    "periodoMinimo": 1,
    "prazo": "2027-02-10",
    "requisitos": [
      "Experiência com bancada e instrumentos de medição",
      "Boa comunicação",
      "Disponibilidade em dois horários de laboratório"
    ]
  },
  {
    "id": 4,
    "titulo": "Estágio em Desenvolvimento Back-end",
    "empresa": "Inatel Competence Center",
    "tipo": "estagio",
    "area": "Software",
    "modalidade": "Híbrido",
    "local": "Santa Rita do Sapucaí - MG",
    "bolsa": 1600,
    "cargaHoraria": "30h semanais",
    "periodoMinimo": 4,
    "prazo": "2027-02-20",
    "requisitos": [
      "Java ou Python",
      "Banco de dados SQL",
      "Git e versionamento"
    ]
  },
  {
    "id": 5,
    "titulo": "Iniciação Científica em Visão Computacional",
    "empresa": "Laboratório de IA - Inatel",
    "tipo": "ic",
    "area": "Inteligência Artificial",
    "modalidade": "Presencial",
    "local": "Campus Inatel - Prédio 2",
    "bolsa": 800,
    "cargaHoraria": "20h semanais",
    "periodoMinimo": 3,
    "prazo": "2027-01-25",
    "requisitos": [
      "Python",
      "Álgebra linear",
      "Inglês técnico para leitura de artigos"
    ]
  },
  {
    "id": 6,
    "titulo": "Monitoria de Algoritmos e Estrutura de Dados",
    "empresa": "Pró-Reitoria de Graduação - Inatel",
    "tipo": "monitoria",
    "area": "Software",
    "modalidade": "Presencial",
    "local": "Campus Inatel - Prédio 1",
    "bolsa": 450,
    "cargaHoraria": "8h semanais",
    "periodoMinimo": 3,
    "prazo": "2027-02-05",
    "requisitos": [
      "Aprovação na disciplina de Algoritmos",
      "C++",
      "Didática para tirar dúvidas"
    ]
  },
  {
    "id": 7,
    "titulo": "Estágio em Ciência de Dados",
    "empresa": "Agrosul Analytics",
    "tipo": "estagio",
    "area": "Dados",
    "modalidade": "Remoto",
    "local": "Remoto - Brasil",
    "bolsa": 1700,
    "cargaHoraria": "30h semanais",
    "periodoMinimo": 6,
    "prazo": "2027-03-01",
    "requisitos": [
      "Python e pandas",
      "Estatística",
      "Visualização de dados"
    ]
  },
  {
    "id": 8,
    "titulo": "Estágio em Suporte de TI",
    "empresa": "Linear Equipamentos",
    "tipo": "estagio",
    "area": "Infraestrutura",
    "modalidade": "Presencial",
    "local": "Santa Rita do Sapucaí - MG",
    "bolsa": 1100,
    "cargaHoraria": "20h semanais",
    "periodoMinimo": 1,
    "prazo": "2026-10-30",
    "requisitos": [
      "Ensino técnico em informática",
      "Redes básicas",
      "Atendimento ao usuário"
    ]
  },
  {
    "id": 9,
    "titulo": "Monitoria de Introdução à Programação",
    "empresa": "Pró-Reitoria de Graduação - Inatel",
    "tipo": "monitoria",
    "area": "Software",
    "modalidade": "Presencial",
    "local": "Campus Inatel - Prédio 1",
    "bolsa": 450,
    "cargaHoraria": "8h semanais",
    "periodoMinimo": 1,
    "prazo": "2026-09-30",
    "requisitos": [
      "Lógica de programação",
      "C ou Python"
    ]
  }
];

// ===================== CLASSES (Diagrama de Classes) =====================

class Vaga {
  constructor(dados) {
    this.id = dados.id;
    this.titulo = dados.titulo;
    this.empresa = dados.empresa;
    this.tipo = dados.tipo;
    this.area = dados.area;
    this.local = dados.local;
    this.bolsa = dados.bolsa;
    this.periodoMinimo = dados.periodoMinimo;
    this.prazo = dados.prazo; // 'AAAA-MM-DD'
    // informações que aparecem em Detalhes da Vaga (wireframe)
    this.modalidade = dados.modalidade;
    this.cargaHoraria = dados.cargaHoraria;
    this.requisitos = dados.requisitos;
  }

  consultarInformacoes() {
    return `${this.empresa} · ${this.modalidade} · ${this.local}`;
  }

  prazoEncerrado() {
    return new Date(`${this.prazo}T23:59:59`) < new Date();
  }

  // compatível = o aluno já está no período mínimo e as inscrições estão abertas
  verificarCompatibilidade(aluno) {
    return aluno.periodo >= this.periodoMinimo && !this.prazoEncerrado();
  }

  motivoIncompatibilidade(aluno) {
    if (this.prazoEncerrado()) return "Inscrições encerradas";
    if (aluno.periodo < this.periodoMinimo) return `A partir do ${this.periodoMinimo}º período`;
    return "";
  }
}

class Aluno {
  constructor(matricula, nome, curso, periodo) {
    this.matricula = matricula;
    this.nome = nome;
    this.curso = curso;
    this.periodo = periodo;
    // candidaturas anteriores (vagas já encerradas)
    this.candidaturas = [
      { vagaId: 8, data: new Date(2026, 9, 21, 14, 32), status: "Entrevista" },
      { vagaId: 9, data: new Date(2026, 8, 12, 10, 5), status: "Não selecionado" },
    ];
  }

  async consultarVagas() {
    return LISTA_VAGAS;
  }

  filtrarVagas(tipo, area) {
    return LISTA_VAGAS.filter(
      (v) => (tipo === "todos" || v.tipo === tipo) && (area === "todas" || v.area === area)
    );
  }

  candidaturaDa(vaga) {
    return this.candidaturas.find((c) => c.vagaId === vaga.id);
  }

  candidatar(vaga) {
    if (!vaga.verificarCompatibilidade(this)) throw new Error("Pré-requisitos não atendidos");
    if (this.candidaturaDa(vaga)) throw new Error("Você já se candidatou a esta vaga");
    this.candidaturas.unshift({ vagaId: vaga.id, data: new Date(), status: "Em análise" });
  }
}

// vagas cadastradas, como objetos da classe Vaga
const LISTA_VAGAS = VAGAS.map((dados) => new Vaga(dados));

// ===================== FUNÇÕES DE APOIO =====================

const TIPOS = { estagio: "Estágio", ic: "Iniciação Científica", monitoria: "Monitoria" };

const formatarData = (iso) => {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
};

const formatarDataHoraVaga = (data) =>
  data.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

const formatarBolsa = (valor) => `R$ ${valor.toLocaleString("pt-BR")}`;

const classeStatus = (status) =>
  status === "Em análise" ? "lable-status" : status === "Entrevista" ? "lable-status lable-cheia" : "lable-status lable-cinza";

// ===================== ÍCONES =====================

const Icone = ({ d }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONES = {
  inicio: "M3 11l9-7 9 7M5 10v10h14V10",
  aulas: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
  vagas: "M3 7h18v13H3zM9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18",
  perfil: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5",
  voltar: "M15 18l-6-6 6-6",
  seta: "M9 18l6-6-6-6",
};

// ===================== COMPONENTES =====================

function Topo({ titulo, voltar }) {
  return (
    <header className="topo">
      {voltar && (
        <button className="topo-voltar" onClick={voltar} aria-label="Voltar">
          <Icone d={ICONES.voltar} />
        </button>
      )}
      <h1>{titulo}</h1>
    </header>
  );
}

function BarraInferior({ tela, irPara }) {
  const itens = [
    { id: "inicio", nome: "Início" },
    { id: "aulas", nome: "Aulas" },
    { id: "vagas", nome: "Vagas" },
    { id: "perfil", nome: "Perfil" },
  ];
  return (
    <nav className="barra-inferior">
      {itens.map((item) => (
        <button key={item.id} className={tela === item.id ? "ativo" : ""} onClick={() => irPara(item.id)}>
          <Icone d={ICONES[item.id]} />
          {item.nome}
        </button>
      ))}
    </nav>
  );
}

function Lables({ vaga, aluno }) {
  const compativel = vaga.verificarCompatibilidade(aluno);
  return (
    <div className="lables">
      <div className="lable-tipo p_lable">{TIPOS[vaga.tipo].toUpperCase()}</div>
      {compativel ? (
        <div className="lable-compativel p_lable">COMPATÍVEL</div>
      ) : (
        <div className="lable-incompativel p_lable">NÃO COMPATÍVEL</div>
      )}
    </div>
  );
}

// ===================== TELAS =====================

function Login({ entrar }) {
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e) {
    e.preventDefault();
    if (!/^\d+$/.test(matricula.trim())) return setErro("Digite sua matrícula (somente números).");
    if (senha.length < 4) return setErro("A senha deve ter pelo menos 4 caracteres.");
    entrar(matricula.trim());
  }

  return (
    <div className="tela-login">
      <form className="container login" onSubmit={enviar}>
        <div className="login-logo">Inatel</div>
        <h2>App Inatel</h2>
        <label htmlFor="matricula">Matrícula</label>
        <input id="matricula" inputMode="numeric" placeholder="Ex.: 123456" value={matricula} onChange={(e) => { setMatricula(e.target.value); setErro(""); }} />
        <label htmlFor="senha">Senha</label>
        <input id="senha" type="password" placeholder="Ex.: inatel" value={senha} onChange={(e) => { setSenha(e.target.value); setErro(""); }} />
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button type="submit" className="botao">Entrar</button>
        <div className="exemplo">
          <p>Para testar, use:</p>
          <p>Matrícula: <b>123456</b> · Senha: <b>inatel</b></p>
          <button type="button" onClick={() => { setMatricula("123456"); setSenha("inatel"); setErro(""); }}>Preencher exemplo</button>
        </div>
      </form>
    </div>
  );
}

function Inicio({ compativeis, irPara }) {
  return (
    <>
      <Topo titulo={`Olá, ${usuario.nome}!`} />
      <main className="conteudo">
        <h3 className="secao">Aulas de hoje</h3>
        <div className="container">
          <aulas-component id="componente"></aulas-component>
        </div>

        {/* Reserva de Armário (script.js) */}
        <div className="container">
          <h2>Reserva de Armário</h2>
          <label htmlFor="tipoArmario">Selecione o tipo de armário:</label>
          <select id="tipoArmario">
            <option value="padrao">Padrão</option>
            <option value="duplo">Duplo</option>
          </select>
          <button onClick={() => reservarArmario()}>Reservar</button>
          <p id="resultado"></p>
        </div>

        <div className="container card-vagas" role="button" tabIndex="0" onClick={() => irPara("vagas")} onKeyDown={(e) => e.key === "Enter" && irPara("vagas")}>
          <div>
            <h2>Vagas e Oportunidades</h2>
            <p className="p">Estágios, iniciações científicas e monitorias</p>
            <div className="lables">
              <div className="lable-compativel p_lable">{compativeis === null ? "..." : `${compativeis} COMPATÍVEIS`}</div>
            </div>
          </div>
          <Icone d={ICONES.seta} />
        </div>
      </main>
    </>
  );
}

function Aulas({ voltar }) {
  return (
    <>
      <Topo titulo="Aulas" voltar={voltar} />
      <main className="conteudo">
        <div className="container">
          <aulas-component></aulas-component>
        </div>
      </main>
    </>
  );
}

function Vagas({ aluno, vagas, erro, filtros, setFiltros, abrirVaga, voltar }) {
  const { tipo, area, somenteCompativeis } = filtros;
  const mudar = (campo, valor) => setFiltros({ ...filtros, [campo]: valor });

  if (erro) return (<><Topo titulo="Vagas e Oportunidades" voltar={voltar} /><main className="conteudo"><p className="erro">{erro}</p></main></>);
  if (!vagas) return (<><Topo titulo="Vagas e Oportunidades" voltar={voltar} /><main className="conteudo"><p className="p">Carregando vagas...</p></main></>);

  const areas = [...new Set(vagas.map((v) => v.area))].sort();
  let filtradas = aluno.filtrarVagas(tipo, area);
  if (somenteCompativeis) filtradas = filtradas.filter((v) => v.verificarCompatibilidade(aluno));
  const texto = somenteCompativeis
    ? `${filtradas.length} ${filtradas.length === 1 ? "vaga compatível" : "vagas compatíveis"}`
    : `${filtradas.length} ${filtradas.length === 1 ? "vaga" : "vagas"}`;

  return (
    <>
      <Topo titulo="Vagas e Oportunidades" voltar={voltar} />
      <main className="conteudo">
        <div className="filtros">
          <select value={tipo} onChange={(e) => mudar("tipo", e.target.value)} aria-label="Tipo">
            <option value="todos">Tipo</option>
            {Object.entries(TIPOS).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
          </select>
          <select value={area} onChange={(e) => mudar("area", e.target.value)} aria-label="Área">
            <option value="todas">Área</option>
            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <label className="combina">
          <input type="checkbox" checked={somenteCompativeis} onChange={(e) => mudar("somenteCompativeis", e.target.checked)} />
          Só o que combina comigo
        </label>
        <p className="contador">{texto}</p>

        {filtradas.length === 0 && <p className="p">Nenhuma vaga encontrada com esses filtros.</p>}

        <div className="lista-vagas">
          {filtradas.map((vaga) => (
            <div key={vaga.id} className="container card-vaga" role="button" tabIndex="0" onClick={() => abrirVaga(vaga)} onKeyDown={(e) => e.key === "Enter" && abrirVaga(vaga)}>
              <div className="titulo_aula">{vaga.titulo}</div>
              <p className="p">{vaga.consultarInformacoes()}</p>
              <Lables vaga={vaga} aluno={aluno} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

function DetalheVaga({ aluno, vaga, candidatar, voltar }) {
  const compativel = vaga.verificarCompatibilidade(aluno);
  const candidatura = aluno.candidaturaDa(vaga);

  return (
    <>
      <Topo titulo="Detalhes da Vaga" voltar={voltar} />
      <main className="conteudo">
        <div className="container">
          <div className="detalhe-topo">
            <div className="detalhe-imagem"><Icone d={ICONES.vagas} /></div>
            <div>
              <h2>{vaga.titulo}</h2>
              <p className="p">{vaga.empresa}</p>
              <Lables vaga={vaga} aluno={aluno} />
            </div>
          </div>

          <h4>Local e modalidade</h4>
          <p className="p">{vaga.modalidade} · {vaga.local}</p>
          <h4>Bolsa e carga horária</h4>
          <p className="p">{formatarBolsa(vaga.bolsa)} · {vaga.cargaHoraria}</p>
          <h4>Prazo de inscrição</h4>
          <p className="p">{formatarData(vaga.prazo)}</p>
          <h4>Requisitos</h4>
          <ul>
            {vaga.requisitos.map((r) => <li key={r}>{r}</li>)}
            <li>A partir do {vaga.periodoMinimo}º período</li>
          </ul>
        </div>

        <div className="acao">
          {candidatura ? (
            <button className="botao" disabled>Candidatura enviada em {formatarDataHoraVaga(candidatura.data)}</button>
          ) : compativel ? (
            <button className="botao" onClick={() => candidatar(vaga)}>Candidatar-se</button>
          ) : (
            <>
              <button className="botao" disabled>Pré-requisitos não atendidos</button>
              <p className="erro">Motivo: {vaga.motivoIncompatibilidade(aluno)}</p>
            </>
          )}
        </div>
      </main>
    </>
  );
}

function CandidaturaEnviada({ aluno, vaga, irPara }) {
  const candidatura = aluno.candidaturaDa(vaga);
  return (
    <>
      <Topo titulo="Candidatura" />
      <main className="conteudo">
        <div className="container enviada">
          <div className="check">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </div>
          <h2>Candidatura enviada!</h2>
          <p className="p">Sua candidatura para <b>{vaga.titulo}</b> foi enviada para {vaga.empresa}.</p>
          <div className="resumo">
            <p className="p">Data e hora <b>{formatarDataHoraVaga(candidatura.data)}</b></p>
            <p className="p">Status <span className={classeStatus(candidatura.status)}>{candidatura.status.toUpperCase()}</span></p>
          </div>
        </div>
        <button className="botao" onClick={() => irPara("perfil")}>Minhas candidaturas</button>
        <button className="botao botao-branco" onClick={() => irPara("vagas")}>Voltar às vagas</button>
      </main>
    </>
  );
}

function MinhasCandidaturas({ aluno, vagas, voltar }) {
  return (
    <>
      <Topo titulo="Minhas Candidaturas" voltar={voltar} />
      <main className="conteudo">
        {!vagas && <p className="p">Carregando...</p>}
        {vagas && aluno.candidaturas.map((c) => {
          const vaga = vagas.find((v) => v.id === c.vagaId);
          return (
            <div key={c.vagaId} className="container">
              <div className="titulo_aula">{vaga.titulo}</div>
              <p className="p">{vaga.empresa}</p>
              <p className="p">Enviada em <b>{formatarDataHoraVaga(c.data)}</b></p>
              <span className={classeStatus(c.status)}>{c.status.toUpperCase()}</span>
            </div>
          );
        })}
      </main>
    </>
  );
}

// ===================== APP =====================

// Login salvo (HTA 1.1): ao recarregar a página o aluno continua logado.
// Fica salvo só enquanto a aba estiver aberta.
function lerLoginSalvo() {
  try {
    return sessionStorage.getItem("matricula");
  } catch {
    return null;
  }
}

function salvarLogin(matricula) {
  try {
    sessionStorage.setItem("matricula", matricula);
  } catch {
    // sem armazenamento: o login vale só até recarregar
  }
}

function criarAluno(matricula) {
  usuario.matricula = matricula;
  return new Aluno(Number(matricula), usuario.nome, "Engenharia de Software", 1);
}

function App() {
  const [aluno, setAluno] = useState(() => {
    const salva = lerLoginSalvo();
    return salva ? criarAluno(salva) : null;
  });
  const [tela, setTela] = useState("inicio");
  const [vagas, setVagas] = useState(null);
  const [erro, setErro] = useState("");
  const [vagaAberta, setVagaAberta] = useState(null);
  const [filtros, setFiltros] = useState({ tipo: "todos", area: "todas", somenteCompativeis: true });
  const [, atualizar] = useState(0);

  // carrega as vagas depois do login
  useEffect(() => {
    if (!aluno) return;
    aluno.consultarVagas()
      .then(setVagas)
      .catch((e) => setErro(e.message));
  }, [aluno]);

  function entrar(matricula) {
    salvarLogin(matricula);
    setAluno(criarAluno(matricula));
  }

  function irPara(nome) {
    setTela(nome);
    window.scrollTo(0, 0);
  }

  function abrirVaga(vaga) {
    setVagaAberta(vaga);
    irPara("detalhe");
  }

  function candidatar(vaga) {
    try {
      aluno.candidatar(vaga);
      atualizar((n) => n + 1);
      irPara("enviada");
    } catch (e) {
      setErro(e.message);
    }
  }

  if (!aluno) return <Login entrar={entrar} />;

  const compativeis = vagas ? vagas.filter((v) => v.verificarCompatibilidade(aluno)).length : null;
  const voltarInicio = () => irPara("inicio");

  let conteudo;
  if (tela === "inicio") conteudo = <Inicio compativeis={compativeis} irPara={irPara} />;
  if (tela === "aulas") conteudo = <Aulas voltar={voltarInicio} />;
  if (tela === "vagas") conteudo = <Vagas aluno={aluno} vagas={vagas} erro={erro} filtros={filtros} setFiltros={setFiltros} abrirVaga={abrirVaga} voltar={voltarInicio} />;
  if (tela === "detalhe") conteudo = <DetalheVaga aluno={aluno} vaga={vagaAberta} candidatar={candidatar} voltar={() => irPara("vagas")} />;
  if (tela === "enviada") conteudo = <CandidaturaEnviada aluno={aluno} vaga={vagaAberta} irPara={irPara} />;
  if (tela === "perfil") conteudo = <MinhasCandidaturas aluno={aluno} vagas={vagas} voltar={voltarInicio} />;

  return (
    <div className="app">
      {conteudo}
      {tela !== "enviada" && tela !== "detalhe" && <BarraInferior tela={tela} irPara={irPara} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
