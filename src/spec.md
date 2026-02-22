# Toilet Escape - 3D Game Specification

## Overview
A browser-based 3D game where the player must navigate a grid-based maze to reach the toilet while avoiding a monster that chases them.

## Game Type
3D game

## Game Mechanics

### Grid System
- 10x10 grid-based game area
- 3D-style tiles with simple lighting
- Fixed camera positioned above the grid with slight perspective

### Game Objects
- **Player**: Blue cube that moves on the grid
- **Monster**: Red cube that automatically chases the player
- **Goal**: Green cube representing the toilet
- **Walls**: Gray blocks that prevent movement

### Controls
- Arrow keys control player movement
- Player moves one grid space per key press
- Monster automatically moves one step toward the player after each player move

### Game Rules
- Player wins by reaching the toilet (green cube)
- Player loses if the monster catches them (occupies same grid space)
- Walls block movement for both player and monster

### User Interface
- Game instructions displayed: "Reach the toilet! Avoid the monster"
- Win message: "You reached the toilet! WINNER!"
- Game over message: "Monster caught you! Game Over"

### Visual Features
- 3D rendering using Three.js
- Ambient lighting for the scene
- Fixed camera angle from above with perspective view

## Technical Requirements
- All game state managed in the frontend
- No backend data persistence required
- Real-time 3D rendering and movement
- Keyboard input handling for player controls
- Automatic monster AI movement
