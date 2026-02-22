import { create } from 'zustand';

interface Position {
  x: number;
  z: number;
}

interface GameState {
  playerPosition: Position;
  monsterPosition: Position;
  goalPosition: Position;
  walls: Position[];
  gameStatus: 'playing' | 'won' | 'lost';
  movePlayer: (dx: number, dz: number) => void;
  moveMonster: () => void;
  checkCollision: (pos: Position) => boolean;
  checkWin: () => void;
  checkLose: () => void;
  resetGame: () => void;
}

const GRID_SIZE = 10;

// Generate walls for the maze
const generateWalls = (): Position[] => {
  const walls: Position[] = [];
  
  // Border walls
  for (let i = 0; i < GRID_SIZE; i++) {
    walls.push({ x: i, z: 0 });
    walls.push({ x: i, z: GRID_SIZE - 1 });
    walls.push({ x: 0, z: i });
    walls.push({ x: GRID_SIZE - 1, z: i });
  }
  
  // Internal walls to create a simple maze
  walls.push({ x: 2, z: 2 });
  walls.push({ x: 2, z: 3 });
  walls.push({ x: 2, z: 4 });
  walls.push({ x: 4, z: 2 });
  walls.push({ x: 5, z: 2 });
  walls.push({ x: 6, z: 2 });
  walls.push({ x: 6, z: 3 });
  walls.push({ x: 6, z: 4 });
  walls.push({ x: 6, z: 5 });
  walls.push({ x: 3, z: 6 });
  walls.push({ x: 4, z: 6 });
  walls.push({ x: 5, z: 6 });
  walls.push({ x: 7, z: 7 });
  walls.push({ x: 8, z: 7 });
  
  return walls;
};

const initialWalls = generateWalls();

export const useGameStore = create<GameState>((set, get) => ({
  playerPosition: { x: 1, z: 1 },
  monsterPosition: { x: 8, z: 8 },
  goalPosition: { x: 8, z: 1 },
  walls: initialWalls,
  gameStatus: 'playing',

  checkCollision: (pos: Position) => {
    const { walls } = get();
    
    // Check boundaries
    if (pos.x < 0 || pos.x >= GRID_SIZE || pos.z < 0 || pos.z >= GRID_SIZE) {
      return true;
    }
    
    // Check walls
    return walls.some(wall => wall.x === pos.x && wall.z === pos.z);
  },

  movePlayer: (dx: number, dz: number) => {
    const { playerPosition, checkCollision, moveMonster, checkWin, checkLose, gameStatus } = get();
    
    if (gameStatus !== 'playing') return;
    
    const newPos = {
      x: playerPosition.x + dx,
      z: playerPosition.z + dz,
    };
    
    if (!checkCollision(newPos)) {
      set({ playerPosition: newPos });
      
      // Move monster after player moves
      setTimeout(() => {
        moveMonster();
        checkWin();
        checkLose();
      }, 100);
    }
  },

  moveMonster: () => {
    const { monsterPosition, playerPosition, checkCollision, gameStatus } = get();
    
    if (gameStatus !== 'playing') return;
    
    // Simple AI: move towards player
    const dx = playerPosition.x - monsterPosition.x;
    const dz = playerPosition.z - monsterPosition.z;
    
    let newPos = { ...monsterPosition };
    
    // Prioritize moving in the direction with greater distance
    if (Math.abs(dx) > Math.abs(dz)) {
      newPos.x += dx > 0 ? 1 : -1;
      if (checkCollision(newPos)) {
        newPos = { ...monsterPosition };
        newPos.z += dz > 0 ? 1 : -1;
      }
    } else {
      newPos.z += dz > 0 ? 1 : -1;
      if (checkCollision(newPos)) {
        newPos = { ...monsterPosition };
        newPos.x += dx > 0 ? 1 : -1;
      }
    }
    
    if (!checkCollision(newPos)) {
      set({ monsterPosition: newPos });
    }
  },

  checkWin: () => {
    const { playerPosition, goalPosition } = get();
    if (playerPosition.x === goalPosition.x && playerPosition.z === goalPosition.z) {
      set({ gameStatus: 'won' });
    }
  },

  checkLose: () => {
    const { playerPosition, monsterPosition } = get();
    if (playerPosition.x === monsterPosition.x && playerPosition.z === monsterPosition.z) {
      set({ gameStatus: 'lost' });
    }
  },

  resetGame: () => {
    set({
      playerPosition: { x: 1, z: 1 },
      monsterPosition: { x: 8, z: 8 },
      goalPosition: { x: 8, z: 1 },
      walls: initialWalls,
      gameStatus: 'playing',
    });
  },
}));
