import React from 'react';

const Projects = () => {
  // Array de objetos com seus projetos
  const projects = [
    {
      id: 1,
      title: "E-commerce Dashboard",
      description: "Dashboard administrativo com React e Chart.js",
      tech: ["React", "Chart.js", "CSS Modules"],
      link: "https://github.com/seuusuario/projeto1"
    },
    {
      id: 2,
      title: "API de Clima",
      description: "Aplicação que consome API OpenWeather",
      tech: ["JavaScript", "Fetch API", "HTML/CSS"],
      link: "https://github.com/seuusuario/projeto2"
    },
    {
      id: 3,
      title: "Todo List App",
      description: "Gerenciador de tarefas com localStorage",
      tech: ["React", "Hooks", "UUID"],
      link: "https://github.com/seuusuario/projeto3"
    }
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Meus Projetos</h2>
      <div style={styles.grid}>
        {projects.map(project => (
          <div key={project.id} style={styles.card}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div style={styles.techs}>
              {project.tech.map((tech, idx) => (
                <span key={idx} style={styles.techBadge}>{tech}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              Ver projeto →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '40px 20px', backgroundColor: '#f5f5f5' },
  title: { textAlign: 'center', fontSize: '2rem', marginBottom: '30px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' },
  card: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  techs: { display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '15px 0' },
  techBadge: { backgroundColor: '#007bff', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }
};

export default Projects;
import React from 'react';

const Header = () => {
  return (
    <header style={styles.header}>
      <h1>Meu Portfólio React</h1>
      <nav>
        <a href="#sobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
};

const styles = {
  header: { backgroundColor: '#282c34', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
};

export default Header;

import React from 'react';
import Header from './components/Header';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './styles.css';

function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="sobre" style={{ padding: '40px', textAlign: 'center' }}>
          <h2>Sobre Mim</h2>
          <p>Desenvolvedor front-end apaixonado por React e interfaces modernas.</p>
        </section>
        <Projects />
        <section id="contato" style={{ padding: '40px', textAlign: 'center' }}>
          <h2>Contato</h2>
          <p>Email: seuemail@exemplo.com</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2024 Meu Portfólio - Todos os direitos reservados</p>
    </footer>
  );
};

const styles = {
  footer: { backgroundColor: '#282c34', color: 'white', textAlign: 'center', padding: '20px', marginTop: '40px' }
};

export default Footer;