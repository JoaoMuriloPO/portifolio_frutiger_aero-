import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experiencia {
  cargo: string;
  empresa: string;
  periodo: string;
  selo?: string;
  destaque?: string;
  pontos: string[];
  tecnologias: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="exp-viewport">
      <div class="container exp-container">

        <div class="exp-header">
          <span class="aero-tag">TRAJETÓRIA PROFISSIONAL</span>
          <h2 class="exp-title">Experiência</h2>
        </div>

        <div class="exp-grid">
          <article class="exp-card aero-panel" *ngFor="let e of experiencias; let i = index" [class.atual]="i === 0">
            <div class="exp-top">
              <div>
                <h3>{{ e.cargo }}</h3>
                <p class="exp-empresa">{{ e.empresa }}</p>
              </div>
              <div class="exp-meta">
                <span class="exp-selo" *ngIf="e.selo">{{ e.selo }}</span>
                <span class="exp-periodo">{{ e.periodo }}</span>
              </div>
            </div>

            <ul class="exp-pontos">
              <li *ngFor="let p of e.pontos">{{ p }}</li>
            </ul>

            <div class="exp-rodape">
              <div class="exp-techs">
                <span *ngFor="let t of e.tecnologias">{{ t }}</span>
              </div>
              <span class="exp-destaque" *ngIf="e.destaque">{{ e.destaque }}</span>
            </div>
            <div class="exp-gloss"></div>
          </article>
        </div>

      </div>
    </section>
  `,
  styles: [`
    .exp-viewport { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 110px 0 60px; }
    .exp-container { max-width: 1200px; width: 95%; }

    .exp-header { margin-bottom: 30px; }
    .aero-tag { font-size: 0.75rem; font-weight: 900; color: #22D3EE; letter-spacing: 4px; display: block; margin-bottom: 6px; }
    .exp-title { margin: 0; font-size: 2.8rem; color: #fff; font-weight: 900; letter-spacing: -1px; line-height: 1; }

    .exp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }

    .exp-card {
      position: relative; overflow: hidden; border-radius: 32px; padding: 28px 30px;
      background: rgba(15, 23, 42, 0.45); backdrop-filter: blur(40px) saturate(1.8);
      border: 2px solid rgba(255, 255, 255, 0.18); display: flex; flex-direction: column; gap: 16px;
      transition: transform .3s, border-color .3s;
    }
    .exp-card:hover { transform: translateY(-4px); border-color: rgba(255,255,255,0.35); }
    .exp-card.atual { border-color: rgba(34, 211, 238, 0.55); box-shadow: 0 0 40px rgba(34, 211, 238, 0.15); }

    .exp-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
    .exp-top h3 { margin: 0; color: #fff; font-size: 1.2rem; font-weight: 900; line-height: 1.2; }
    .exp-empresa { margin: 4px 0 0; color: #22D3EE; font-weight: 800; font-size: 0.9rem; }
    .exp-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
    .exp-periodo { color: rgba(255,255,255,0.7); font-size: 0.8rem; font-weight: 700; white-space: nowrap; }
    .exp-selo {
      font-size: 0.65rem; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;
      padding: 4px 10px; border-radius: 999px; color: #4ade80;
      background: rgba(74, 222, 128, 0.15); border: 1px solid rgba(74, 222, 128, 0.45);
    }

    .exp-pontos { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; }
    .exp-pontos li { color: rgba(255,255,255,0.85); font-size: 0.88rem; line-height: 1.45; }
    .exp-pontos li::marker { color: #22D3EE; }

    .exp-rodape { margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .exp-techs { display: flex; flex-wrap: wrap; gap: 6px; }
    .exp-techs span {
      font-size: 0.7rem; font-weight: 800; color: #fff; padding: 4px 10px; border-radius: 10px;
      background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
    }
    .exp-destaque { font-size: 0.75rem; font-weight: 900; color: #22D3EE; }

    .exp-gloss {
      position: absolute; top: 0; left: 0; width: 100%; height: 50px; pointer-events: none;
      background: linear-gradient(to bottom, rgba(255,255,255,0.08), transparent);
    }

    @media (max-width: 900px) {
      .exp-grid { grid-template-columns: 1fr; }
      .exp-top { flex-direction: column; }
      .exp-meta { align-items: flex-start; flex-direction: row; }
    }
  `]
})
export class ExperienceComponent {
  // Fonte: currículo de QA (versão atualizada)
  experiencias: Experiencia[] = [
    {
      cargo: 'Analista de Qualidade de Software Jr',
      empresa: 'iLAB Quality Brasil',
      periodo: '05/2026 – atual',
      selo: 'Atual',
      destaque: '+5 projetos · +5 equipes',
      pontos: [
        'Casos e cenários de teste a partir de histórias de usuário e critérios de aceite',
        'Testes funcionais, de regressão e smoke, com evidências e defeitos reportados no Jira',
        'Automação E2E com Cypress e Robot Framework (BDD/Gherkin) executada em pipeline de CI',
        'Testes de API REST com Postman: status code, contrato e payload',
      ],
      tecnologias: ['Cypress', 'Robot Framework', 'Gherkin', 'Postman', 'Jira'],
    },
    {
      cargo: 'Estagiário de Qualidade de Software',
      empresa: 'iLAB Quality Brasil',
      periodo: '02/2026 – 05/2026',
      selo: 'Efetivado',
      pontos: [
        'Formação em QA: plano de testes, gestão de defeitos, métricas ágeis, DevOps e LGPD',
        'Prática de automação com Cypress, Robot Framework e BDD com Cucumber',
        'Execução de testes manuais e apoio na automação E2E; efetivado ao final do estágio',
      ],
      tecnologias: ['Cypress', 'Robot Framework', 'Cucumber', 'Git'],
    },
    {
      cargo: 'Estagiário em Desenvolvimento Full-Stack',
      empresa: 'CI&T',
      periodo: '03/2025 – 12/2025',
      pontos: [
        'MVP que evoluiu para produto usado internamente pela empresa, em squad ágil',
        'Interfaces em ReactJS e TypeScript e APIs REST em Node.js',
        'Integração com a API do Kanbanize e validação de dados de APIs externas',
      ],
      tecnologias: ['ReactJS', 'TypeScript', 'Node.js', 'APIs REST'],
    },
    {
      cargo: 'Desenvolvedor Web Freelancer',
      empresa: 'Autônomo',
      periodo: '10/2024 – 12/2024',
      pontos: [
        'Aplicações web com ReactJS, JavaScript e TypeScript',
        'Bots e automações para Discord integrados a APIs',
      ],
      tecnologias: ['ReactJS', 'JavaScript', 'Node.js'],
    },
  ];
}
