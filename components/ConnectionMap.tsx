
import React, { useState } from 'react';
import { EntityNode, EntityLink } from '../types';

const INITIAL_NODES: EntityNode[] = [
  { id: '1', label: 'VDM_LEAK', type: 'PERSON', x: 200, y: 150 },
  { id: '2', label: 'MINISTRY_OF_POWER', type: 'ORG', x: 400, y: 100 },
  { id: '3', label: 'LAGOS_PORT', type: 'LOC', x: 500, y: 300 },
  { id: '4', label: 'SHELL_CORP_99', type: 'ORG', x: 100, y: 350 },
  { id: '5', label: 'SEC_DIRECTOR_X', type: 'PERSON', x: 350, y: 400 },
];

const INITIAL_LINKS: EntityLink[] = [
  { source: '1', target: '2', relation: 'EXPOSED' },
  { source: '2', target: '3', relation: 'FUNDED' },
  { source: '3', target: '4', relation: 'LAUNDERED_VIA' },
  { source: '4', target: '5', relation: 'OWNED_BY' },
  { source: '5', target: '1', relation: 'SURVEILLED' },
];

const ConnectionMap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null);

  return (
    <div className="relative w-full h-[500px] bg-black border border-red-900/30 overflow-hidden cursor-crosshair group">
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <div className="text-[10px] font-mono text-red-600 uppercase tracking-widest mb-1">INTEL_GRAPH_ACTIVE</div>
        <div className="text-[8px] font-mono text-gray-500">REALTIME_CONNECTION_VISUALIZER v1.0</div>
      </div>

      <svg className="w-full h-full">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="20" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#4a0000" />
          </marker>
        </defs>

        {/* Connections */}
        {INITIAL_LINKS.map((link, i) => {
          const s = INITIAL_NODES.find(n => n.id === link.source)!;
          const t = INITIAL_NODES.find(n => n.id === link.target)!;
          return (
            <g key={i} className="group/link">
              <line 
                x1={s.x} y1={s.y} x2={t.x} y2={t.y} 
                stroke="#4a0000" strokeWidth="1" 
                markerEnd="url(#arrowhead)"
                className="group-hover/link:stroke-red-600 transition-colors"
              />
              <text 
                x={(s.x + t.x) / 2} y={(s.y + t.y) / 2} 
                className="fill-gray-700 text-[8px] font-mono opacity-0 group-hover/link:opacity-100 transition-opacity"
              >
                {link.relation}
              </text>
            </g>
          );
        })}

        {/* Nodes */}
        {INITIAL_NODES.map((node) => (
          <g 
            key={node.id} 
            className="cursor-pointer"
            onClick={() => setSelectedNode(node)}
          >
            <circle 
              cx={node.x} cy={node.y} r="12" 
              className={`fill-black stroke-red-900 stroke-2 hover:stroke-red-500 transition-all ${selectedNode?.id === node.id ? 'stroke-red-500 r-14' : ''}`}
            />
            <text 
              x={node.x} y={node.y + 25} 
              textAnchor="middle" 
              className="fill-gray-400 font-mono text-[9px] uppercase tracking-tighter"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      {selectedNode && (
        <div className="absolute bottom-4 right-4 w-64 bg-zinc-950/90 border border-red-900 p-4 shadow-2xl backdrop-blur-sm z-30">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-black text-red-600 text-sm tracking-tighter">{selectedNode.label}</h4>
            <button onClick={() => setSelectedNode(null)} className="text-gray-500 hover:text-white">&times;</button>
          </div>
          <p className="text-[10px] font-mono text-gray-400 mb-3">TYPE: {selectedNode.type}</p>
          <p className="text-[11px] font-mono text-gray-500 leading-tight">
            Node status: ACTIVE. Linked to {INITIAL_LINKS.filter(l => l.source === selectedNode.id || l.target === selectedNode.id).length} other entities in the current dataset.
          </p>
          <button className="mt-4 w-full border border-red-900 text-[9px] font-mono text-red-500 py-1 hover:bg-red-900 hover:text-white transition-all">
            REQUEST_FULL_DOSSIER
          </button>
        </div>
      )}
    </div>
  );
};

export default ConnectionMap;
