import React, { useState, useMemo } from 'react';
import { Terminal, Sparkles, Play, RotateCcw, Brain, Activity, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { soundFX } from '../utils/audio';

// Tool 1: Self-Attention Matrix Simulator
const AttentionExplorer: React.FC = () => {
  const sampleSentences = [
    'The transformer model attends to semantic tokens',
    'Kalyan engineers low latency multimodal voice agents',
    'Self attention captures long range token dependencies',
  ];

  const [inputSentence, setInputSentence] = useState(sampleSentences[0]);
  const [activeHead, setActiveHead] = useState<number>(0);
  const [hoveredCell, setHoveredCell] = useState<{ q: string; k: string; weight: number } | null>(null);

  const tokens = useMemo(() => inputSentence.trim().split(/\s+/).slice(0, 8), [inputSentence]);

  // Compute procedural attention weights based on token relationships & active head
  const attentionMatrix = useMemo(() => {
    const n = tokens.length;
    const matrix: number[][] = [];

    for (let i = 0; i < n; i++) {
      const row: number[] = [];
      let rowSum = 0;

      for (let j = 0; j < n; j++) {
        let score = 0;
        if (activeHead === 0) {
          // Positional decay head
          const dist = Math.abs(i - j);
          score = Math.exp(-dist * 0.8) + (i === j ? 1.2 : 0);
        } else if (activeHead === 1) {
          // Semantic correlation head
          const lenDiff = Math.abs(tokens[i].length - tokens[j].length);
          score = Math.max(0.2, 2.0 - lenDiff * 0.3) + (j === 0 ? 0.8 : 0);
        } else if (activeHead === 2) {
          // First-token & global pooling head
          score = (j === 0 || j === n - 1 ? 1.5 : 0.3) + Math.random() * 0.2;
        } else {
          // Cross-token forward attention
          score = j >= i ? 1.2 : 0.1;
        }
        row.push(score);
        rowSum += score;
      }

      // Softmax normalization
      matrix.push(row.map((val) => Number((val / rowSum).toFixed(3))));
    }
    return matrix;
  }, [tokens, activeHead]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
            Input Prompt Tokens
          </label>
          <div className="flex flex-wrap gap-2">
            {sampleSentences.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  soundFX.playClick();
                  setInputSentence(s);
                }}
                className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                  inputSentence === s
                    ? 'bg-[#FF3333] border-[#FF3333] text-white'
                    : 'bg-[#140405] border-white/10 text-zinc-400 hover:text-white'
                }`}
              >
                Prompt {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-Head Selector */}
        <div>
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
            Attention Head Subspace
          </label>
          <div className="flex items-center gap-1.5">
            {['Positional', 'Semantic', 'Global Pool', 'Causal'].map((headName, hIdx) => (
              <button
                key={hIdx}
                onClick={() => {
                  soundFX.playClick();
                  setActiveHead(hIdx);
                }}
                className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-colors ${
                  activeHead === hIdx
                    ? 'bg-[#FF3333]/25 border-[#FF3333] text-[#FF3333] font-bold'
                    : 'bg-[#0e0304] border-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                H{hIdx + 1}: {headName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap Matrix Display */}
      <div className="bg-[#0a0203] p-4 sm:p-6 rounded-2xl border border-[#FF3333]/20 overflow-x-auto">
        <div className="min-w-[420px]">
          {/* Column Header (Keys) */}
          <div className="flex items-center ml-24 mb-2">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mr-2">Keys (K):</span>
            <div className="flex gap-1.5">
              {tokens.map((token, kIdx) => (
                <div key={kIdx} className="w-10 sm:w-12 text-center text-[10px] font-mono text-zinc-400 truncate">
                  {token}
                </div>
              ))}
            </div>
          </div>

          {/* Matrix Rows (Queries) */}
          <div className="space-y-1.5">
            {tokens.map((qToken, qIdx) => (
              <div key={qIdx} className="flex items-center">
                {/* Row label (Query) */}
                <div className="w-24 text-right pr-3 text-[11px] font-mono text-zinc-300 truncate">
                  {qToken}
                </div>

                {/* Cells */}
                <div className="flex gap-1.5">
                  {attentionMatrix[qIdx]?.map((weight, kIdx) => {
                    const kToken = tokens[kIdx];
                    return (
                      <div
                        key={kIdx}
                        onMouseEnter={() => {
                          soundFX.playHover();
                          setHoveredCell({ q: qToken, k: kToken, weight });
                        }}
                        className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg flex items-center justify-center font-mono text-[10px] cursor-pointer transition-transform hover:scale-110 border border-white/5"
                        style={{
                          backgroundColor: `rgba(255, 51, 51, ${Math.max(0.08, weight * 1.3)})`,
                          color: weight > 0.35 ? '#FFFFFF' : '#A39999',
                        }}
                      >
                        {weight}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cell Inspector Bar */}
      <div className="p-3 rounded-xl bg-[#140405] border border-white/10 flex items-center justify-between text-xs font-mono">
        {hoveredCell ? (
          <div className="flex items-center gap-3">
            <span className="text-zinc-400">
              Query: <span className="text-white font-bold">&quot;{hoveredCell.q}&quot;</span>
            </span>
            <span className="text-[#FF3333]">&rarr;</span>
            <span className="text-zinc-400">
              Key: <span className="text-white font-bold">&quot;{hoveredCell.k}&quot;</span>
            </span>
            <span className="ml-3 px-2 py-0.5 rounded bg-[#FF3333]/20 text-[#FF3333] font-bold">
              Weight: {hoveredCell.weight}
            </span>
          </div>
        ) : (
          <span className="text-zinc-400">Hover over any matrix cell to inspect token attention routing</span>
        )}
        <span className="text-[10px] text-zinc-400 hidden sm:inline-block">Formula: softmax(QKᵀ / √dₖ)</span>
      </div>
    </div>
  );
};

// Tool 2: 3D Vector Embedding Space & Cosine Metric
const VectorSpaceExplorer: React.FC = () => {
  const vectors = [
    { name: 'Self-Attention', x: 0.85, y: 0.78, z: 0.92, category: 'Transformer' },
    { name: 'FeedForward', x: 0.75, y: 0.65, z: 0.80, category: 'Transformer' },
    { name: 'FastAPI Stream', x: -0.80, y: 0.25, z: -0.40, category: 'Backend' },
    { name: 'Docker Runtime', x: -0.88, y: 0.10, z: -0.55, category: 'Backend' },
    { name: 'Eigenfaces PCA', x: 0.30, y: -0.85, z: 0.60, category: 'Math/CV' },
    { name: 'ANN Perceptron', x: 0.45, y: -0.70, z: 0.72, category: 'Math/CV' },
    { name: 'Voice RAG Agent', x: 0.60, y: 0.82, z: -0.15, category: 'GenAI' },
    { name: 'LangGraph Cycle', x: 0.70, y: 0.88, z: -0.05, category: 'GenAI' },
  ];

  const [selectedA, setSelectedA] = useState(vectors[0]);
  const [selectedB, setSelectedB] = useState(vectors[1]);

  const cosineSimilarity = useMemo(() => {
    const dot = selectedA.x * selectedB.x + selectedA.y * selectedB.y + selectedA.z * selectedB.z;
    const magA = Math.sqrt(selectedA.x ** 2 + selectedA.y ** 2 + selectedA.z ** 2);
    const magB = Math.sqrt(selectedB.x ** 2 + selectedB.y ** 2 + selectedB.z ** 2);
    return (dot / (magA * magB)).toFixed(4);
  }, [selectedA, selectedB]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Token A Selector */}
        <div className="bg-[#0f0304] p-4 rounded-xl border border-white/5">
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
            Vector Node A
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {vectors.map((v) => (
              <button
                key={v.name}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedA(v);
                }}
                className={`text-left px-3 py-2 rounded-lg text-xs font-mono border transition-all ${
                  selectedA.name === v.name
                    ? 'bg-[#FF3333] border-[#FF3333] text-white font-bold'
                    : 'bg-[#160406] border-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>

        {/* Token B Selector */}
        <div className="bg-[#0f0304] p-4 rounded-xl border border-white/5">
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
            Vector Node B
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {vectors.map((v) => (
              <button
                key={v.name}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedB(v);
                }}
                className={`text-left px-3 py-2 rounded-lg text-xs font-mono border transition-all ${
                  selectedB.name === v.name
                    ? 'bg-[#B71919] border-[#FF3333] text-white font-bold'
                    : 'bg-[#160406] border-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cosine Distance Telemetry HUD */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#180406] via-[#240608] to-[#180406] border border-[#FF3333]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#FF3333] uppercase tracking-widest mb-1">
            COSINE SIMILARITY METRIC:
          </div>
          <div className="text-3xl sm:text-4xl font-display font-black text-white flex items-baseline gap-2">
            <span>{cosineSimilarity}</span>
            <span className="text-xs font-mono text-zinc-400">
              {Number(cosineSimilarity) > 0.75 ? 'HIGH COHESION' : Number(cosineSimilarity) > 0.2 ? 'MODERATE OVERLAP' : 'ORTHOGONAL / DIVERGENT'}
            </span>
          </div>
        </div>

        <div className="text-right text-xs font-mono text-zinc-400 space-y-1">
          <div>A Coordinates: ({selectedA.x}, {selectedA.y}, {selectedA.z})</div>
          <div>B Coordinates: ({selectedB.x}, {selectedB.y}, {selectedB.z})</div>
        </div>
      </div>
    </div>
  );
};

// Tool 3: Autonomous ReAct Agent Loop Simulator
const AgentSimulator: React.FC = () => {
  const steps = [
    {
      stage: 'USER OBJECTIVE',
      content: 'Synthesize optimal hybrid retrieval architecture for low-latency voice RAG pipeline.',
      status: 'INPUT_RECEIVED',
    },
    {
      stage: 'THOUGHT 1 (Reasoning)',
      content: 'Audio latency budget is under 200ms. Standard dense search alone misses rare acronyms. I must query local vector index with dense + BM25 hybrid fusion.',
      status: 'PLANNING',
    },
    {
      stage: 'ACTION 1 (Tool Call)',
      content: 'call_tool("vector_search", { query: "hybrid BM25 dense fusion latency", k: 5, rerank: true })',
      status: 'EXECUTING',
    },
    {
      stage: 'OBSERVATION 1',
      content: 'Retrieved 5 chunks from Qdrant in 18ms. Cross-encoder reranked top 2 chunks with 0.94 semantic confidence.',
      status: 'INGESTED',
    },
    {
      stage: 'SYNTHESIS & ANSWER',
      content: 'Generated streaming markdown pipeline spec: FastEmbed -> Qdrant HNSW -> Reciprocal Rank Fusion -> Whisper output.',
      status: 'COMPLETED',
    },
  ];

  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  const handleNext = () => {
    soundFX.playClick();
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx((prev) => prev + 1);
    } else {
      setCurrentStepIdx(0);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step Progress Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-[#FF3333]" />
          <span className="text-xs font-mono text-white">
            ReAct Agent State Machine (Step {currentStepIdx + 1} of {steps.length})
          </span>
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF3333] hover:bg-[#ff4d4d] text-white text-xs font-mono uppercase font-bold transition-transform hover:scale-105"
        >
          <span>{currentStepIdx === steps.length - 1 ? 'Restart Cycle' : 'Step Next'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Steps Flow Timeline */}
      <div className="space-y-3">
        {steps.map((step, idx) => {
          const isPassed = idx <= currentStepIdx;
          const isCurrent = idx === currentStepIdx;
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#220709] border-[#FF3333] shadow-[0_0_20px_rgba(255,51,51,0.25)]'
                  : isPassed
                  ? 'bg-[#120304] border-white/10 opacity-75'
                  : 'bg-[#0a0203] border-white/5 opacity-30'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono text-[#FF3333] uppercase tracking-wider font-bold">
                  {step.stage}
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                  {step.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-zinc-200">
                {step.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const InteractiveAILab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'attention' | 'vector' | 'agent'>('attention');

  return (
    <section id="ai-lab" className="relative py-28 bg-[#080102] border-t border-[#FF3333]/15 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#B71919]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF3333]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>04 // IN-BROWSER PLAYGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
            Interactive <span className="text-[#FF3333]">AI Laboratory</span>.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-sans max-w-2xl">
            Live client-side simulators demonstrating the algorithmic principles behind Kalyan&apos;s architectures: Self-Attention matrices, 3D vector embeddings, and autonomous agent cycles.
          </p>
        </div>

        {/* Experiment Navigation Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => {
              soundFX.playClick();
              setActiveTab('attention');
            }}
            onMouseEnter={() => soundFX.playHover()}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all border ${
              activeTab === 'attention'
                ? 'bg-[#FF3333] border-[#FF3333] text-white shadow-[0_0_20px_rgba(255,51,51,0.35)] font-bold'
                : 'bg-[#140405] border-white/10 text-zinc-400 hover:text-white hover:border-[#FF3333]/40'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>1. Self-Attention Matrix</span>
          </button>

          <button
            onClick={() => {
              soundFX.playClick();
              setActiveTab('vector');
            }}
            onMouseEnter={() => soundFX.playHover()}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all border ${
              activeTab === 'vector'
                ? 'bg-[#FF3333] border-[#FF3333] text-white shadow-[0_0_20px_rgba(255,51,51,0.35)] font-bold'
                : 'bg-[#140405] border-white/10 text-zinc-400 hover:text-white hover:border-[#FF3333]/40'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>2. 3D Vector Embedding Space</span>
          </button>

          <button
            onClick={() => {
              soundFX.playClick();
              setActiveTab('agent');
            }}
            onMouseEnter={() => soundFX.playHover()}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all border ${
              activeTab === 'agent'
                ? 'bg-[#FF3333] border-[#FF3333] text-white shadow-[0_0_20px_rgba(255,51,51,0.35)] font-bold'
                : 'bg-[#140405] border-white/10 text-zinc-400 hover:text-white hover:border-[#FF3333]/40'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>3. Autonomous ReAct Agent Loop</span>
          </button>
        </div>

        {/* Experiment Active Panel */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-[#FF3333]/25 relative">
          {activeTab === 'attention' && <AttentionExplorer />}
          {activeTab === 'vector' && <VectorSpaceExplorer />}
          {activeTab === 'agent' && <AgentSimulator />}
        </div>

      </div>
    </section>
  );
};
