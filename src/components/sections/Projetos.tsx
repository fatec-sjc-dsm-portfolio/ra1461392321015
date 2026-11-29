import { useState } from 'react';
import { PROJETOS_DADOS } from '@/data/portfolioData';
import { type Projeto, type TipoProjeto } from '@/types/portfolio';
import { GraduationCap, Briefcase, Code } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { ProjetoModal } from '@/components/sections/ProjetoModal';

export function Projetos() {
  const [filtro, setFiltro] = useState<TipoProjeto | 'todos'>('todos');
  const [projetoSelecionado, setProjetoSelecionado] = useState<Projeto | null>(null);

  const projetosFiltrados = filtro === 'todos' 
    ? PROJETOS_DADOS 
    : PROJETOS_DADOS.filter(p => p.type === filtro);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Cabeçalho */}
      <div className="text-center space-y-3 mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-white">
          Projetos & <span className="text-brand-neon">Entregáveis</span>
        </h2>
        <p className="font-body text-brand-text max-w-2xl mx-auto text-sm sm:text-base">
          Projetos integradores (APIs FATEC) com foco em métodos ágeis e engenharia de software, lado a lado com soluções comerciais e pessoais.
        </p>

        {/* Botões de Filtro (Abas) */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          <button
            onClick={() => setFiltro('todos')}
            className={`px-4 py-2 rounded-lg font-heading text-sm font-medium transition-all ${
              filtro === 'todos'
                ? 'bg-brand-neon text-brand-dark shadow-md'
                : 'bg-brand-card text-brand-text hover:text-brand-white border border-slate-800'
            }`}
          >
            Todos ({PROJETOS_DADOS.length})
          </button>
          
          <button
            onClick={() => setFiltro('academic')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-sm font-medium transition-all ${
              filtro === 'academic'
                ? 'bg-brand-neon text-brand-dark shadow-md'
                : 'bg-brand-card text-brand-text hover:text-brand-white border border-slate-800'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Acadêmicos (APIs FATEC)
          </button>

          <button
            onClick={() => setFiltro('personal')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-sm font-medium transition-all ${
              filtro === 'personal'
                ? 'bg-brand-neon text-brand-dark shadow-md'
                : 'bg-brand-card text-brand-text hover:text-brand-white border border-slate-800'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Pessoais & Comerciais
          </button>
        </div>
      </div>

      {/* Grid de Cards de Projetos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projetosFiltrados.map((projeto) => (
          <div
            key={projeto.id}
            className="group rounded-xl bg-brand-card border border-slate-800/80 overflow-hidden hover:border-brand-neon/40 transition-all flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              
              {/* Header do Card (Badge de tipo + Semestre + Título) */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider ${
                      projeto.type === 'academic'
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}
                  >
                    {projeto.type === 'academic' ? 'FATEC SJC' : 'Projeto / Freelance'}
                  </span>

                  {projeto.type === 'academic' && projeto.semestre && (
                    <span className="inline-block px-2.5 py-0.5 rounded text-xs font-medium bg-brand-dark/80 text-brand-neon border border-brand-neon/20">
                      {projeto.semestre}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-bold text-brand-white group-hover:text-brand-neon transition-colors">
                  {projeto.title}
                </h3>
              </div>

              {/* Descrição curta */}
              <p className="font-body text-sm text-brand-text line-clamp-3 leading-relaxed">
                {projeto.description}
              </p>

              {/* Tecnologias Utilizadas */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {projeto.tecnologias.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-brand-dark/60 text-xs font-mono text-slate-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Ações do Card */}
            <div className="p-6 pt-0 border-t border-slate-800/50 flex items-center justify-between mt-4">
              <button
                onClick={() => setProjetoSelecionado(projeto)}
                className="text-xs font-heading font-semibold text-brand-neon hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Code className="w-3.5 h-3.5" />
                Ver detalhes e contribuição
              </button>

              <a
                href={projeto.repositorio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-brand-white transition-colors"
                aria-label="Repositório no GitHub"
              >
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Utilizando o Componente Modal Separado */}
      <ProjetoModal 
        projeto={projetoSelecionado} 
        onClose={() => setProjetoSelecionado(null)} 
      />

    </div>
  );
}

export default Projetos;