import React, { useState } from 'react';
import {
  Menu, X, ArrowUpRight, ArrowRight, ClipboardCheck, Bug, Braces,
  Github, Linkedin, Mail, CheckCircle2, FileText, ShieldCheck,
  ChevronLeft, ChevronRight
} from 'lucide-react';

// Endereços profissionais e validação oficial da certificação.
const GITHUB_URL = 'https://github.com/qa-camilamendes';
const LINKEDIN_URL = 'https://www.linkedin.com/in/qa-camilamendes/';
const CERT_VERIFY_URL = 'https://bcr.bstqb.org.br/cert?field_certificado_numero_value=26-CTFL-16405-BR&field_certificado_nome_value=Camila+Mendes';

const services = [
  {
    icon: ClipboardCheck,
    title: 'Testes funcionais',
    text: 'Planejamento de cenários, técnicas de caixa-preta, critérios de aceitação e documentação para avaliar comportamentos esperados.'
  },
  {
    icon: Braces,
    title: 'Testes de API',
    text: 'Validação de endpoints, métodos HTTP, contratos, códigos de resposta e cenários positivos e negativos.'
  },
  {
    icon: Bug,
    title: 'Gestão de defeitos',
    text: 'Registro de bugs com passos para reprodução, severidade, prioridade, ambiente e evidências verificáveis.'
  }
];

const projects = [
  {
    label: 'ESTUDO DE CASO 01',
    title: 'QA do próprio portfólio',
    desc: 'Matriz de requisitos, cenários de navegação, responsividade e validação do formulário. Execuções e evidências serão publicadas após validação.',
    tag: 'Web · Funcional · Responsivo',
    href: GITHUB_URL
  },
  {
    label: 'ESTUDO DE CASO 02',
    title: 'API de adoção de animais',
    desc: 'Projeto de API REST para apoiar futuros estudos de testes de endpoints, validação de respostas e cenários de integração.',
    tag: 'API REST · Java · Spring Boot',
    href: GITHUB_URL
  },
  {
    label: 'EVOLUÇÃO DO LABORATÓRIO',
    title: 'Automação e relatórios',
    desc: 'Próxima etapa planejada: suíte de testes E2E, integração contínua e relatórios de execução com resultados reais.',
    tag: 'Playwright · CI (planejado)',
    href: GITHUB_URL
  }
];

const education = [
  {
    course: 'Engenharia de Software',
    institution: 'Universidade Paranaense (UNIPAR)',
    period: 'Fevereiro de 2025 – Dezembro de 2028 · Em andamento',
    description: 'Desenvolvimento de software, programação, estruturas de dados e qualidade de sistemas.'
  },
  {
    course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    institution: 'Pontifícia Universidade Católica do Paraná (PUCPR)',
    period: '2020 – 2022 · Concluído',
    description: 'Programação, desenvolvimento de aplicações web e metodologias ágeis.'
  },
  {
    course: 'Bacharelado em Psicologia',
    institution: 'Universidade Paranaense (UNIPAR)',
    period: '2014 – 2018 · Concluído',
    description: 'Comportamento humano, análise crítica, comunicação e tomada de decisão.'
  }
];

// Cabeçalho fixo com navegação para as seções do portfólio.
function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ['Início', '#inicio'],
    ['Especialidades', '#especialidades'],
    ['Projetos', '#projetos'],
    ['Sobre', '#sobre'],
    ['Formação', '#formacao'],
    ['Contato', '#contato']
  ];

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="brand" href="#inicio" aria-label="Camila Mendes, início" onClick={() => setOpen(false)}>
          CM<span className="brand-dot">.</span>
          <span className="brand-label">QUALITY ASSURANCE</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav id="primary-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Navegação principal">
          {links.map(([name, url]) => (
            <a key={url} href={url} onClick={() => setOpen(false)}>{name}</a>
          ))}
          <a className="nav-social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Linkedin size={16} /> LinkedIn
          </a>
          <a className="nav-cta" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

// Apresentação principal.
function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-accent" />
      <div className="container hero-content">
        <span className="eyebrow"><span className="eyebrow-line" /> OLÁ, SOU CAMILA MENDES</span>
        <h1>Qualidade em cada <em>detalhe.</em><br />Confiança em cada entrega.</h1>
        <p>
          Profissional de tecnologia, certificada <strong>ISTQB® CTFL</strong> e estudante
          de Engenharia de Software. Transformo análise, curiosidade e pensamento crítico
          em experiências digitais melhores.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projetos">Explorar projetos <ArrowRight size={17} /></a>
          <a className="btn btn-outline" href="#sobre">Conheça minha trajetória</a>
        </div>
        <div className="hero-foot">
          <span><CheckCircle2 size={16} /> ISTQB® CTFL Certified</span>
          <span><CheckCircle2 size={16} /> Software Quality Assurance</span>
        </div>
      </div>
      <div className="hero-index">01 / QUALIDADE</div>
    </section>
  );
}

// Áreas de atuação e estudos em qualidade de software.
function Services() {
  return (
    <section className="section services" id="especialidades">
      <div className="container">
        <div className="section-head centered">
          <span className="eyebrow">MINHAS ESPECIALIDADES</span>
          <h2>Uma abordagem cuidadosa<br />para <em>cada teste.</em></h2>
          <p>
            Qualidade de software começa com boas perguntas, requisitos claros e atenção aos detalhes.
            Estas são as frentes que desenvolvo na minha jornada em QA.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{index + 1}</span>
                <div className="service-icon"><Icon size={29} strokeWidth={1.7} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="card-rule" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Carrossel dos projetos profissionais e acadêmicos.
function Projects() {
  const [index, setIndex] = useState(0);
  const previous = () => setIndex((current) => (current + projects.length - 1) % projects.length);
  const next = () => setIndex((current) => (current + 1) % projects.length);

  return (
    <section className="section projects" id="projetos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">PROJETOS & ESTUDOS DE CASO</span>
          <h2>O processo também<br /><em>faz parte do resultado.</em></h2>
          <p>
            Projetos para demonstrar não apenas o que construo, mas como planejo, documento
            e avalio a qualidade. Os materiais em desenvolvimento estão identificados.
          </p>
        </div>
        <div className="project-carousel">
          <div className="project-viewport">
            <div className="project-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {projects.map((project, i) => (
                <article className="project-card" key={project.title} aria-hidden={i !== index}>
                  <div className="project-top">
                    <span className="project-label">{project.label}</span>
                    <span className="project-counter">0{i + 1} / 03</span>
                  </div>
                  <div className="project-glyph">
                    {i === 0 ? <ClipboardCheck size={38} /> : i === 1 ? <Braces size={38} /> : <ShieldCheck size={38} />}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-bottom">
                    <span className="project-tag">{project.tag}</span>
                    <a href={project.href} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1} aria-label={`Abrir referência de ${project.title}`}>
                      <ArrowUpRight size={22} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="carousel-controls">
            <button type="button" onClick={previous} aria-label="Projeto anterior"><ChevronLeft size={20} /></button>
            <span>{String(index + 1).padStart(2, '0')} <span className="muted">/ 03</span></span>
            <button type="button" onClick={next} aria-label="Próximo projeto"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Trajetória e competências transferíveis para QA.
function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container about-grid">
        <div className="about-monogram" aria-hidden="true">
          <span>CM.</span>
          <small>QA / QUALITY</small>
        </div>
        <div>
          <span className="eyebrow">ALÉM DOS TESTES</span>
          <h2>Curiosidade técnica.<br /><em>Olhar humano.</em></h2>
          <p>
            Sou formada em Análise e Desenvolvimento de Sistemas, curso Engenharia de Software
            e tenho certificação ISTQB® CTFL. Minha experiência com suporte técnico, ERP,
            SQL e integrações me ensinou a investigar problemas, compreender fluxos
            e comunicar soluções com clareza.
          </p>
          <p>
            Agora direciono essa experiência para Quality Assurance, aprofundando testes manuais,
            testes de API e automação. Este portfólio é um espaço vivo para documentar
            aprendizados e resultados reais.
          </p>
          <div className="about-links">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Github size={18} /> Meu GitHub <ArrowUpRight size={15} /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} /></a>
            <a href="#contato"><Mail size={18} /> Entre em contato <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Formação acadêmica e certificação CTFL com validação no BSTQB.
function Education() {
  return (
    <section className="section education" id="formacao">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FORMAÇÃO & CERTIFICAÇÕES</span>
          <h2>Conhecimento que fortalece <em>cada entrega.</em></h2>
          <p>
            Minha trajetória reúne formação em tecnologia, compreensão do comportamento humano
            e certificação internacional em testes.
          </p>
        </div>
        <div className="education-grid">
          <div className="education-history">
            <h3>Formação acadêmica</h3>
            {education.map((item) => (
              <article className="education-item" key={item.course}>
                <span className="education-marker" aria-hidden="true" />
                <div>
                  <h4>{item.course}</h4>
                  <strong>{item.institution}</strong>
                  <span className="education-period">{item.period}</span>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="education-certification">
            <div className="certificate-preview-icon" aria-hidden="true"><ShieldCheck size={45} /></div>
            <span className="eyebrow">CERTIFICAÇÃO PROFISSIONAL</span>
            <h3>ISTQB® Certified Tester Foundation Level</h3>
            <p>
              Certificação CTFL emitida pelo BSTQB®, após aprovação no exame de
              16 de novembro de 2026. Reconhecida internacionalmente.
            </p>
            <div className="certification-meta">
              <span>BSTQB®</span>
              <span>16/11/2026</span>
              <span>CTFL</span>
            </div>
            <div className="certification-actions">
              <a className="btn btn-primary" href={CERT_VERIFY_URL} target="_blank" rel="noopener noreferrer">
                Verificar no BSTQB <ArrowUpRight size={17} />
              </a>
              <a className="btn btn-outline" href="/certificado-ctfl-camila-mendes.pdf" target="_blank" rel="noopener noreferrer">
                Visualizar certificado <FileText size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Formulário de contato integrado à função Netlify/Resend.
function Contact() {
  const [state, setState] = useState('idle');
  const [message, setMessage] = useState('');

  function handleChange() {
    if (state !== 'sending') {
      setState('idle');
      setMessage('');
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending') return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState('sending');
    setMessage('');

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Não foi possível enviar a mensagem.');
      }
      form.reset();
      setState('success');
      setMessage('Mensagem enviada! Obrigada pelo contato.');
    } catch (error) {
      setState('error');
      setMessage(error.message || 'Erro ao enviar. Tente novamente.');
    }
  }

  return (
    <section className="section contact" id="contato">
      <div className="container contact-layout">
        <div className="contact-intro">
          <span className="eyebrow">VAMOS CONVERSAR?</span>
          <h2>Entre em <em>contato.</em></h2>
          <p>
            Quer conversar sobre qualidade de software, oportunidades em QA ou trocar ideias
            sobre tecnologia? Ficarei feliz em receber sua mensagem.
          </p>
          <div className="contact-note">
            <Mail size={19} />
            <span>Preencha o formulário e sua mensagem será encaminhada com segurança.</span>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} onChange={handleChange}>
          <label htmlFor="contact-name">Seu nome</label>
          <input id="contact-name" name="name" type="text" placeholder="Como posso te chamar?" minLength={2} maxLength={100} required />

          <label htmlFor="contact-email">Seu melhor e-mail</label>
          <input id="contact-email" name="email" type="email" placeholder="voce@exemplo.com" maxLength={254} required />

          <label htmlFor="contact-message">Sua mensagem</label>
          <textarea id="contact-message" name="message" placeholder="Conte um pouco sobre o motivo do contato..." minLength={10} maxLength={3000} rows={5} required />

          {/* Campo oculto para reduzir submissões automatizadas. */}
          <div className="hidden-hp" aria-hidden="true">
            <label htmlFor="company">Empresa (deixe vazio)</label>
            <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button className="btn btn-primary form-submit" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Enviando...' : 'Enviar mensagem'} <ArrowRight size={17} />
          </button>
          {message && <p className="form-feedback" role="status" aria-live="polite">{message}</p>}
        </form>
      </div>
    </section>
  );
}

// Rodapé e links profissionais.
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#inicio">CM<span className="brand-dot">.</span></a>
          <p>Quality Assurance Portfolio<br />Qualidade, propósito e evolução contínua.</p>
          <div className="socials">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
            <a href="#contato" aria-label="Contato"><Mail size={19} /></a>
          </div>
        </div>
        <div>
          <h3>Navegação</h3>
          <a href="#inicio">Início</a>
          <a href="#especialidades">Especialidades</a>
          <a href="#sobre">Sobre mim</a>
          <a href="#formacao">Formação</a>
        </div>
        <div>
          <h3>Portfólio</h3>
          <a href="#projetos">Projetos</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#contato">Contato</a>
        </div>
        <div>
          <h3>Qualidade</h3>
          <a href="#especialidades">Testes funcionais</a>
          <a href="#especialidades">Testes de API</a>
          <a href="#projetos">Estudos de caso</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Camila Mendes. Todos os direitos reservados.</span>
          <span>Feito com dedicação, café e atenção aos detalhes. ♡</span>
        </div>
      </div>
    </footer>
  );
}

// Composição das seções do site.
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
