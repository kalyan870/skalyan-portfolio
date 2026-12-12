import React, { useState } from 'react';
import { Project, ProjectArchitectureNode } from '../data/projectsData';
import { X, Network, Cpu, Database, Server, Smartphone, CheckCircle, ArrowRight } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ project, onClose }) => {
  const [selectedNode, setSelectedNode] = useState<ProjectArchitectureNode | null>(
    project ? project.architecture.nodes[0] : null
  );

  if (!project) return null;

  const getNodeIcon = (type: ProjectArchitectureNode['type']) => {
    switch (type) {
      case 'client':
        return Smartphone;
      case 'gateway':
        return Server;
      case 'model':
        return Cpu;
      case 'db':
        return Database;
      default:
        return CheckCircle;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0d0304] border border-[#FF3333]/30 rounded-2xl shadow-[0_0_80px_rgba(255,51,51,0.25)] flex flex-col overflow-hidden">
        
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-[#FF3333]/20 flex items-center justify-between bg-[#120405]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#FF3333]/15 text-[#FF3333] border border-[#FF3333]/30">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#FF3333] tracking-widest uppercase">
                  SYSTEM ARCHITECTURE SPECIFICATION
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-white">{project.title}</h3>
            </div>
          </div>

          <button
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#FF3333]/20 border border-white/10 hover:border-[#FF3333]/40 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Architecture Overview */}
          <div className="bg-[#140405] p-4 rounded-xl border border-white/5">
            <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
              Data Pipeline &amp; Routing Overview
            </h4>
            <p className="text-sm font-sans text-zinc-300 leading-relaxed">
              {project.architecture.description}
            </p>
          </div>

          {/* Interactive Node Map */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                Pipeline Nodes (Click any node to inspect details)
              </span>
              <span className="text-xs font-mono text-[#FF3333]">
                {project.architecture.nodes.length} Micro-Stages
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {project.architecture.nodes.map((node, index) => {
                const Icon = getNodeIcon(node.type);
                const isSelected = selectedNode?.id === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedNode(node);
                    }}
                    onMouseEnter={() => soundFX.playHover()}
                    className={`p-4 rounded-xl cursor-pointer border transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#220709] border-[#FF3333] shadow-[0_0_20px_rgba(255,51,51,0.25)]'
                        : 'bg-[#120304] border-white/5 hover:border-[#FF3333]/30 hover:bg-[#160406]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#FF3333]">0{index + 1}</span>
                        <Icon className="w-4 h-4 text-[#FF3333]" />
                      </div>
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                        {node.type}
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm text-white">{node.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Node Details Box */}
          {selectedNode && (
            <div className="bg-[#180507] p-5 rounded-xl border border-[#FF3333]/30 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF3333] animate-ping" />
                <h5 className="font-display font-bold text-sm text-white">
                  Active Node: {selectedNode.label}
                </h5>
              </div>
              <p className="text-xs sm:text-sm font-sans text-zinc-300 leading-relaxed">
                {selectedNode.description}
              </p>
            </div>
          )}

          {/* Data Flow Sequences */}
          <div>
            <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">
              Data Flow Sequences &amp; Protocols
            </h4>
            <div className="space-y-2">
              {project.architecture.edges.map((edge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-xs font-mono p-2.5 rounded-lg bg-[#0b0203] border border-white/5 text-zinc-300"
                >
                  <span className="text-zinc-400 uppercase font-semibold">{edge.from}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF3333] shrink-0" />
                  <span className="text-white font-semibold">{edge.to}</span>
                  <span className="ml-auto text-[10px] text-[#FF3333] px-2 py-0.5 rounded bg-[#FF3333]/10 border border-[#FF3333]/20">
                    {edge.protocol}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-[#120405] border-t border-[#FF3333]/20 flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-400">Verified GitHub Implementation</span>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick()}
            className="px-4 py-2 rounded-lg bg-[#FF3333] hover:bg-[#ff4d4d] text-white text-xs font-mono uppercase font-bold tracking-wider transition-colors"
          >
            Inspect GitHub Source
          </a>
        </div>

      </div>
    </div>
  );
};
