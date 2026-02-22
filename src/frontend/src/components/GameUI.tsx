import { useGameStore } from '../lib/gameStore';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { RotateCcw, Trophy, Skull } from 'lucide-react';

export function GameUI() {
  const { gameStatus, resetGame } = useGameStore();

  return (
    <>
      {/* Instructions */}
      <div className="absolute top-4 left-4 right-4 md:left-auto md:right-4 md:w-80">
        <Card className="bg-slate-900/90 border-purple-500/30 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-purple-100 flex items-center gap-2">
              <span className="text-2xl">🚽</span>
              Toilet Escape
            </CardTitle>
            <CardDescription className="text-purple-200/80">
              Reach the toilet! Avoid the monster
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-purple-100/90">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span>You (Blue cube)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Monster (Red cube)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Toilet (Green cube)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-500 rounded"></div>
              <span>Wall (Gray blocks)</span>
            </div>
            <div className="pt-2 border-t border-purple-500/30">
              <p className="font-semibold">Controls:</p>
              <p>Use Arrow Keys to move</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Win/Lose Modal */}
      {gameStatus === 'won' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <Card className="w-96 bg-gradient-to-br from-green-900/95 to-emerald-900/95 border-green-500/50 shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Trophy className="w-20 h-20 text-yellow-400" />
              </div>
              <CardTitle className="text-3xl text-green-100">
                You reached the toilet!
              </CardTitle>
              <CardDescription className="text-2xl font-bold text-yellow-300 mt-2">
                WINNER!
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button
                onClick={resetGame}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {gameStatus === 'lost' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <Card className="w-96 bg-gradient-to-br from-red-900/95 to-rose-900/95 border-red-500/50 shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Skull className="w-20 h-20 text-red-400" />
              </div>
              <CardTitle className="text-3xl text-red-100">
                Monster caught you!
              </CardTitle>
              <CardDescription className="text-2xl font-bold text-red-300 mt-2">
                Game Over
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button
                onClick={resetGame}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
