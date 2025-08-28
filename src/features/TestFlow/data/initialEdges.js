import edgeAttributes from './edgeAttributes';

const initialEdges = [
  {
    id: 'incoming-call',
    source: 'incomingCall',
    sourceHandle: 'incoming-call:source:incomingCall',
    target: 'node-2',
    targetHandle: 'start:target:node-2',
    type: 'smoothstep',
    style: {
      type: edgeAttributes.type,
      stroke: edgeAttributes.stroke,
      strokeWidth: edgeAttributes.strokeWidth,
    },
    sourceIndex: 0,
  },
];

export default initialEdges;
