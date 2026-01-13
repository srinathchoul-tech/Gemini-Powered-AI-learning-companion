import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trophy, Timer } from 'lucide-react';

interface MemoryCard {
  id: number;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

// --- Neural Network Puzzle types ---
interface Node {
  id: string;
  layer: 'input' | 'hidden' | 'output';
  label: string;
}

interface Connection {
  from: string;
  to: string;
}

const nodes: Node[] = [
  { id: 'i1', layer: 'input', label: 'Input 1' },
  { id: 'i2', layer: 'input', label: 'Input 2' },
  { id: 'h1', layer: 'hidden', label: 'Hidden 1' },
  { id: 'h2', layer: 'hidden', label: 'Hidden 2' },
  { id: 'o1', layer: 'output', label: 'Output 1' },
];

const correctConnections: Connection[] = [
  { from: 'i1', to: 'h1' },
  { from: 'i1', to: 'h2' },
  { from: 'i2', to: 'h1' },
  { from: 'i2', to: 'h2' },
  { from: 'h1', to: 'o1' },
  { from: 'h2', to: 'o1' },
];

// --- Neural Network Puzzle Component ---
function NeuralNetworkPuzzle() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [message, setMessage] = useState('');

  const handleNodeClick = (node: Node) => {
    if (!selectedNode) {
      setSelectedNode(node);
      setMessage(`Selected ${node.label}. Now select a node to connect.`);
    } else {
      if (selectedNode.id === node.id) {
        setMessage('Cannot connect a node to itself.');
        setSelectedNode(null);
        return;
      }
      const layerOrder = ['input', 'hidden', 'output'];
      if (layerOrder.indexOf(node.layer) <= layerOrder.indexOf(selectedNode.layer)) {
        setMessage('Connections must go forward from input → hidden → output.');
        setSelectedNode(null);
        return;
      }
      const newConnection = { from: selectedNode.id, to: node.id };
      if (connections.find(c => c.from === newConnection.from && c.to === newConnection.to)) {
        setMessage('Connection already exists.');
        setSelectedNode(null);
        return;
      }
      const newConnections = [...connections, newConnection];
      setConnections(newConnections);
      setSelectedNode(null);
      setMessage(`Connected ${selectedNode.label} to ${node.label}.`);

      // Check solution
      if (newConnections.length === correctConnections.length) {
        const isCorrect = correctConnections.every(c =>
          newConnections.some(nc => nc.from === c.from && nc.to === c.to)
        );
        if (isCorrect) {
          setMessage('🎉 Puzzle solved! You built the neural network correctly!');
        } else {
          setMessage('Connections complete but incorrect. Try resetting.');
        }
      }
    }
  };

  const handleReset = () => {
    setConnections([]);
    setSelectedNode(null);
    setMessage('');
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Neural Network Puzzle (Intermediate)</h1>

      <p className="mb-4">
        Build and train neural networks in this engaging puzzle game! Connect the nodes from left to right.
      </p>

      <div className="flex justify-between mb-8">
        {['input', 'hidden', 'output'].map(layer => (
          <div key={layer} className="flex flex-col items-center gap-6">
            <h2 className="font-semibold mb-4 capitalize">{layer} layer</h2>
            {nodes.filter(n => n.layer === layer).map(node => (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                className={`w-24 h-12 rounded-lg border-2 flex items-center justify-center cursor-pointer
                  ${selectedNode?.id === node.id ? 'border-indigo-600 bg-indigo-100' : 'border-gray-400'}
                `}
              >
                {node.label}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Connections:</h3>
        {connections.length === 0 ? (
          <p>No connections yet. Click a node, then another node to connect.</p>
        ) : (
          <ul className="list-disc pl-5">
            {connections.map((conn, idx) => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              return (
                <li key={idx}>
                  {fromNode?.label} → {toNode?.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {message && (
        <div className="mb-6 p-3 bg-indigo-100 text-indigo-700 rounded">{message}</div>
      )}

      <button
        onClick={handleReset}
        className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700 transition"
      >
        Reset Puzzle
      </button>
    </div>
  );
}

// --- Memory Match Component (your original) ---
function MemoryMatch() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(0);

  const aiConcepts = [
    '🤖 Neural', '🧠 Network', '📊 Data', '📈 Learning',
    '🎯 Model', '🔄 Train', '🎲 Random', '💡 Deep'
  ];

  useEffect(() => {
    const shuffledCards = [...aiConcepts, ...aiConcepts]
      .sort(() => Math.random() - 0.5)
      .map((content, index) => ({
        id: index,
        content,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
  }, []);

  useEffect(() => {
    let interval: number;
    if (!gameOver) {
      interval = window.setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameOver]);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isMatched || cards[id].isFlipped) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [firstCard, secondCard] = newFlippedCards;

      if (cards[firstCard].content === cards[secondCard].content) {
        newCards[firstCard].isMatched = true;
        newCards[secondCard].isMatched = true;
        setCards(newCards);
        setMatchedPairs(prev => prev + 1);
        setFlippedCards([]);

        if (matchedPairs + 1 === aiConcepts.length) {
          setGameOver(true);
        }
      } else {
        setTimeout(() => {
          newCards[firstCard].isFlipped = false;
          newCards[secondCard].isFlipped = false;
          setCards(newCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRestart = () => {
    const shuffledCards = [...aiConcepts, ...aiConcepts]
      .sort(() => Math.random() - 0.5)
      .map((content, index) => ({
        id: index,
        content,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimer(0);
    setGameOver(false);
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Memory Match: AI Concepts</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <Timer className="h-5 w-5 text-gray-600 mr-2" />
                <span className="text-gray-600">{formatTime(timer)}</span>
              </div>
              <div className="flex items-center">
                <Trophy className="h-5 w-5 text-gray-600 mr-2" />
                <span className="text-gray-600">Moves: {moves}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-6">
            {cards.map(card => (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`aspect-square rounded-lg text-3xl flex items-center justify-center transition-all duration-300 ${
                  card.isFlipped || card.isMatched
                    ? 'bg-indigo-100 rotate-0'
                    : 'bg-indigo-600 rotate-180'
                }`}
                disabled={gameOver}
              >
                {(card.isFlipped || card.isMatched) && card.content}
              </button>
            ))}
          </div>

          {gameOver && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-indigo-600 mb-4">
                Congratulations! 🎉
              </h2>
              <p className="text-gray-600 mb-6">
                You completed the game in {moves} moves and {formatTime(timer)}!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleRestart}
                  className="bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Play Again
                </button>
                <button
                  onClick={() => navigate('/games')}
                  className="bg-gray-100 text-gray-700 py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Back to Games
                </button>
              </div>
            </div>
          )}
          {!gameOver && (
            <div className="text-center">
              <button
                onClick={handleRestart}
                className="bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Restart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PythonQuest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const questions = [
    {
      prompt: 'What is the output of: print(2 + 3 * 4)?',
      options: ['20', '14', '24', 'None of these'],
      answer: '14',
    },
    {
      prompt: 'Which keyword is used to define a function in Python?',
      options: ['def', 'func', 'function', 'define'],
      answer: 'def',
    },
    {
      prompt: 'What data type is the result of: 3 / 2 in Python 3?',
      options: ['int', 'float', 'str', 'bool'],
      answer: 'float',
    },
    {
      prompt: 'How do you insert COMMENTS in Python code?',
      options: ['// This is a comment', '# This is a comment', '/* This is a comment */', '-- This is a comment'],
      answer: '# This is a comment',
    },
  ];

  const handleAnswer = (option: string) => {
    if (option === questions[currentQuestion].answer) {
      setScore(prev => prev + 1);
    }
    if (currentQuestion + 1 === questions.length) {
      setCompleted(true);
    } else {
      setCurrentQuestion(prev => prev + 1);
      setUserAnswer('');
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setCompleted(false);
    setUserAnswer('');
  };

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Python Quest: Code & Conquer</h1>

      {!completed ? (
        <>
          <p className="mb-4 text-lg">{questions[currentQuestion].prompt}</p>
          <div className="flex flex-col gap-3">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-6 text-gray-700">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </>
      ) : (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Game Over 🎉</h2>
          <p className="mb-4">You scored {score} out of {questions.length}.</p>
          <button
            onClick={handleRestart}
            className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700 transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}


interface Block {
  id: string;
  hash: string;
  prevHash: string | null;
}

interface Link {
  from: string; // id of the block with prevHash
  to: string;   // id of the block with hash matching prevHash
}

const blocks: Block[] = [
  { id: 'b1', hash: '0001', prevHash: null },
  { id: 'b2', hash: '0002', prevHash: '0001' },
  { id: 'b4', hash: '0004', prevHash: '0003' },
  { id: 'b3', hash: '0003', prevHash: '0002' },
  { id: 'b5', hash: '0005', prevHash: '0004' },
];

function BlockchainBuilder() {
  const [selectedBlock, setSelectedBlock] = React.useState<Block | null>(null);
  const [links, setLinks] = React.useState<Link[]>([]);
  const [message, setMessage] = React.useState('');

  const handleBlockClick = (block: Block) => {
    if (!selectedBlock) {
      setSelectedBlock(block);
      setMessage(`Selected block with hash ${block.hash}. Select the block it references (previous block).`);
    } else {
      if (selectedBlock.id === block.id) {
        setMessage('Cannot link a block to itself.');
        setSelectedBlock(null);
        return;
      }

      // The link is from selectedBlock (the one with prevHash) to block (the one with hash)
      // Validate if selectedBlock.prevHash matches block.hash
      if (selectedBlock.prevHash !== block.hash) {
        setMessage(`Invalid connection: Block's prevHash (${selectedBlock.prevHash}) does not match selected block's hash (${block.hash}).`);
        setSelectedBlock(null);
        return;
      }

      // Check if this link already exists
      if (links.find(l => l.from === selectedBlock.id && l.to === block.id)) {
        setMessage('This connection already exists.');
        setSelectedBlock(null);
        return;
      }

      const newLinks = [...links, { from: selectedBlock.id, to: block.id }];
      setLinks(newLinks);
      setSelectedBlock(null);
      setMessage(`Connected block ${selectedBlock.hash} to block ${block.hash}.`);

      // Check if blockchain is fully connected and valid
      if (newLinks.length === blocks.length - 1) {
        // Verify full chain: each block except genesis has one correct link
        const isValidChain = blocks.every(block => {
          if (block.prevHash === null) return true; // Genesis block
          return newLinks.some(link => {
            return link.from === block.id && blocks.find(b => b.id === link.to)?.hash === block.prevHash;
          });
        });
        if (isValidChain) {
          setMessage('🎉 Blockchain built successfully! All blocks are connected properly.');
        } else {
          setMessage('Chain connections complete but invalid. Try resetting.');
        }
      }
    }
  };

  const handleReset = () => {
    setLinks([]);
    setSelectedBlock(null);
    setMessage('');
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Blockchain Builder</h1>
      <p className="mb-4">
        Build a valid blockchain by connecting blocks. Select a block, then select the block it references (the previous block).
      </p>

      <div className="flex flex-wrap gap-4 mb-6">
        {blocks.map(block => (
          <button
            key={block.id}
            onClick={() => handleBlockClick(block)}
            className={`border-2 rounded-lg py-4 px-6 cursor-pointer
              ${selectedBlock?.id === block.id ? 'border-green-600 bg-green-100' : 'border-gray-400'}
            `}
          >
            <div><strong>Block ID:</strong> {block.id}</div>
            <div><strong>Hash:</strong> {block.hash}</div>
            <div><strong>Prev Hash:</strong> {block.prevHash ?? 'None (Genesis)'}</div>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Connections:</h3>
        {links.length === 0 ? (
          <p>No connections yet. Select a block, then its referenced block to connect.</p>
        ) : (
          <ul className="list-disc pl-5">
            {links.map(({ from, to }, idx) => {
              const fromBlock = blocks.find(b => b.id === from);
              const toBlock = blocks.find(b => b.id === to);
              return (
                <li key={idx}>
                  Block {fromBlock?.hash} → references Block {toBlock?.hash}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {message && (
        <div className="mb-6 p-3 bg-green-100 text-green-700 rounded">{message}</div>
      )}

      <button
        onClick={handleReset}
        className="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 transition"
      >
        Reset Blockchain
      </button>
    </div>
  );
}

// --- Main exported component that selects game by id param ---
export function GameDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <>
      <div className="p-4 max-w-4xl mx-auto flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">AI Games Hub</h1>
        <div className="flex gap-2">
          <button
            onClick={() => navigate('/game/memory-match')}
            className={`py-1 px-3 rounded ${id === 'memory-match' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Memory Match
          </button>
          <button
            onClick={() => navigate('/game/neural-network-puzzle')}
            className={`py-1 px-3 rounded ${id === 'neural-network-puzzle' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Neural Network Puzzle
          </button>
          <button
          onClick={() => navigate('/game/python-quest')}
          className={`py-1 px-3 rounded ${id === 'python-quest' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
          Python Quest
          </button>
          <button
            onClick={() => navigate('/game/blockchain-builder')}
            className={`py-1 px-3 rounded ${id === 'blockchain-builder' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
            >
          Blockchain Builder
          </button>

          <button
            onClick={() => navigate('/games')}
            className="py-1 px-3 rounded bg-gray-300 hover:bg-gray-400"
          >
          
            Back to Games
          </button>
        </div>
      </div>

      {id === 'memory-match' && <MemoryMatch />}
      {id === 'neural-network-puzzle' && <NeuralNetworkPuzzle />}
      {id === 'python-quest' && <PythonQuest />}
      { id === 'blockchain-builder' && <BlockchainBuilder /> }

      {!id && (
        <div className="text-center p-8 text-gray-600">
          Select a game above to start playing!
        </div>
      )}
    </>
  );
}
