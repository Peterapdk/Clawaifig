
import React, { useState, useCallback } from 'react';
import { 
  ReactFlow, 
  Background, 
  Controls, 
  MiniMap, 
  addEdge, 
  Connection, 
  Edge, 
  Node, 
  Position,
  Handle,
  applyNodeChanges,
  applyEdgeChanges,
  OnNodesChange,
  OnEdgesChange,
} from '@xyflow/react';
import { Zap, Brain, Send, Save, Plus } from 'lucide-react';

const initialNodes: Node[] = [
  { 
    id: '1', 
    type: 'trigger', 
    position: { x: 50, y: 50 }, 
    data: { label: 'Telegram: /start', type: 'trigger' } 
  },
  { 
    id: '2', 
    type: 'llm', 
    position: { x: 350, y: 50 }, 
    data: { label: 'OpenAI GPT-4 Agent', type: 'llm' } 
  },
  { 
    id: '3', 
    type: 'action', 
    position: { x: 650, y: 50 }, 
    data: { label: 'Reply: Welcome msg', type: 'action' } 
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', animated: true },
];

const NodeComponent: React.FC<{ data: any; icon: any; color: string }> = ({ data, icon: Icon, color }) => (
  <div className={`w-48 glass rounded-xl border border-white/10 overflow-hidden`}>
    <div className={`px-3 py-2 ${color} flex items-center gap-2 border-b border-white/10`}>
      <Icon className="w-4 h-4 text-white" />
      <span className="text-xs font-bold text-white uppercase tracking-wider">{data.type}</span>
    </div>
    <div className="p-3 bg-slate-900/50">
      <p className="text-xs text-slate-200 font-medium">{data.label}</p>
    </div>
    <Handle type="target" position={Position.Left} className="w-2 h-2 bg-cyan-400" />
    <Handle type="source" position={Position.Right} className="w-2 h-2 bg-cyan-400" />
  </div>
);

const TriggerNode = (props: any) => <NodeComponent {...props} icon={Zap} color="bg-orange-500" />;
const LLMNode = (props: any) => <NodeComponent {...props} icon={Brain} color="bg-cyan-500" />;
const ActionNode = (props: any) => <NodeComponent {...props} icon={Send} color="bg-green-500" />;

const nodeTypes = {
  trigger: TriggerNode,
  llm: LLMNode,
  action: ActionNode,
};

const NodeEditor: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [],
  );

  return (
    <div className="w-full h-full relative">
      <div className="absolute top-6 left-6 z-10 flex gap-3">
        <button className="flex items-center gap-2 bg-slate-900/80 glass px-4 py-2 rounded-lg border border-cyan-500/20 text-cyan-400 text-sm font-bold hover:bg-cyan-500/10 transition-colors">
          <Plus className="w-4 h-4" /> Add Block
        </button>
        <button className="flex items-center gap-2 bg-cyan-500 glass px-4 py-2 rounded-lg text-slate-950 text-sm font-bold hover:bg-cyan-400 transition-colors neon-glow">
          <Save className="w-4 h-4" /> Save Graph
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#1e293b" variant={'dots' as any} />
        <Controls />
        <MiniMap 
          style={{ backgroundColor: '#0f172a', border: '1px solid #22d3ee20' }} 
          maskColor="rgba(34, 211, 238, 0.05)"
          nodeColor={(n) => {
            if (n.type === 'trigger') return '#f97316';
            if (n.type === 'llm') return '#06b6d4';
            if (n.type === 'action') return '#22c55e';
            return '#334155';
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default NodeEditor;
