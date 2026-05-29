import './App.css'
import backgroundImage from './assets/aboutme.webp';
import GamesImage from './assets/breakout.png'
import SnaketheGame from './assets/itchio.png'
import Tic from './assets/tic.png'
import Three from './assets/bg-3d.png'
import  Weather from './assets/weather.png'
import  Plane from './assets/Plane-Ride.png'
import Chip8 from './assets/Screenshot from 2026-05-29 15-28-07.png'

export default function Header() {
  return (
    <>
      {/* SECTION 1: INTRO & STACK */}
      <div 
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-start px-10 md:px-20" 
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div> 
        <div className="relative z-10 flex flex-col gap-12 max-w-3xl">
          <div>
            <h1 className="text-white text-7xl font-bold leading-tight">Welcome to my Portfolio</h1>
            <div className="text-white text-sm mt-4 space-y-4 opacity-90">
              <p>Hello I'm Jon Ejupi and Welcome to my website.</p>
              <p>
                I'm a programmer and Web Developer. I've created a lot of projects including 
                a Weather App, a Breakout Retro game, and most impressive: a 3D software Engine 
                in Vanilla JavaScript.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-white text-5xl font-bold">My Stack</h2>
            <div className="text-white text-sm mt-4 space-y-2">
              <p className="font-semibold text-blue-400">Technologies I know:</p>
              <p className="leading-relaxed opacity-90">
                HTML, CSS, Bootstrap, Tailwindcss, JavaScript, TypeScript, React, Phaser, 
                3D/2D Mathematics, Node.js, Supabase, PostgreSQL and SQLite.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: GAMES (The horizontal card list) */}
      <div 
        className="relative min-h-screen w-full bg-cover bg-center flex items-center justify-start px-10 md:px-20 py-20" 
        style={{ backgroundImage: `url(${GamesImage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div> 

        <div className="relative z-10 w-full max-w-7xl">
          <h1 className="text-white text-7xl font-bold leading-tight mb-16">
            These are my Games
          </h1>
          
          {/* THE KEY FIX: One single flex container for all cards */}
          <div className="flex flex-row flex-wrap gap-8">
            
            {/* Card 1: Snake */}
            <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={SnaketheGame} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Snake the Game</h3>
                <p className="text-gray-300 text-xs mt-2">Built with Phaser. Assets by Diellon Alili.</p>
                <div className="flex flex-col mt-4 gap-2">
                  <a href="https://jon-ejupi.itch.io/snake-the-game" target="_blank" className="text-sm font-bold text-blue-400 hover:underline">Play on Itch.io →</a>
                  <a href="https://phaser.io/" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">Tech: Phaser.io</a>
                </div>
              </div>
            </div>
                 {/* Card 2: Plane Ride */}
                <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={Plane} alt="Plane ride" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Plane Ride</h3>
                <p className="text-gray-300 text-xs mt-2">Built with Phaser. Assets by Kenny's art (kenny.nl) and sound by freesound.org (freesound.org)</p>
                <div className="flex flex-col mt-4 gap-2">
                  <a href="https://jon-ejupi.itch.io/planelay on Itch.io →" target='_blank' className="text-sm font-bold text-blue-400">Play on Itch.io</a>
                  <a href="https://github.com/Jon-Ejupi/Plane-ride" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">Github: Plane-ride</a>
                   <a href="https://github.com/Jon-Ejupi/Plane-ride" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">Github: Plane-ride Game → </a>
                </div>
              </div>
            </div>
            {/* Card 3: Breakout game */}
            <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={GamesImage} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Breakout Retro</h3>
                <p className="text-gray-300 text-xs mt-2">a Breakout (Clone) made entirely with HTML Canvas and JavaScript Logic. Styling</p>
                <div className="flex flex-col mt-4 gap-2">
                   <a href="https://breakoutretro.netlify.app/" className="text-sm font-bold text-blue-400">Play Game →</a>
                      <a href="https://github.com/Jon-Ejupi/BreakoutRetro" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">GitHub: BreakoutRetro</a>
                </div>
              </div>
            </div>

              <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={Tic} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Tic-Tac-Toe</h3>
                <p className="text-gray-300 text-xs mt-2">Tic-Tac-Toe first game in TypeScript and React</p>
                <div className="flex flex-col mt-4 gap-2">
                   <a href="https://tacreact.netlify.app/" className="text-sm font-bold text-blue-400">Play Game →</a>
                      <a href="https://github.com/Jon-Ejupi/Tic-Tac-Toe-in-ReactJS" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">GitHub: Tic-Tac-Toe ReactJS</a>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* SECTION 2: GAMES (The horizontal card list) */}
      <div 
        className="relative min-h-screen w-full bg-cover bg-center flex items-center justify-start px-10 md:px-20 py-20" 
        style={{ backgroundImage: `url(${Three})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div> 

        <div className="relative z-10 w-full max-w-7xl">
          <h1 className="text-white text-7xl font-bold leading-tight mb-16">
            My most  Importend Projects and other Projects
          </h1>
          
         
          <div className="flex flex-row flex-wrap gap-8">
            
            {/* Card 1: 3d software engine in Vanilla JS */}
            <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={Three} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">3D software Engine </h3>
                <p className="text-gray-300 text-xs mt-2">A from scratch 3D software Engine with 2D HTML Canvas and Vanilla JavaScript and Vector Mathamatics</p>
                <div className="flex flex-col mt-4 gap-2">
                  <a href="https://3dtinyjs.netlify.app/" target="_blank" className="text-sm font-bold text-blue-400 hover:underline">Try here →</a>
                  <a href="https://github.com/Jon-Ejupi/3D-Soft-Engine-in-Vanilla-JavaScript" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">Github: 3d soft engine in Vanilla JavaScript</a>
                </div>
              </div>
            </div>

            {/* Card 2: Simple weather app */}
            <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={Weather} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Simple Weather App</h3>
                <p className="text-gray-300 text-xs mt-2">Simple Weather app with API</p>
                <div className="flex flex-col mt-4 gap-2">
                   <a href="https://simpleweatherappjsapi.netlify.app/" className="text-sm font-bold text-blue-400">Try here →</a>
                      <a href="https://github.com/Jon-Ejupi/Simple-Weather-App-re-mastered" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">GitHub: Simple Weather App</a>
                </div>
              </div>
            </div>
              {/* Card 3: Chip-8 Emulator*/}
            <div className="group relative w-80 bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 transition-all hover:scale-105">
              <div className="aspect-video overflow-hidden" >
                <img src={Chip8} alt="Snake the game" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-white text-xl font-bold">Chip-8 Emulator</h3>
                <p className="text-gray-300 text-xs mt-2">Chip-8 Emulator. Build specificly for browsers and the client side with Vanilla JS. This is a Chip-8 Emulator from the late 1970s and early 1980s. Using Registers and Emulation concepts</p>
                <div className="flex flex-col mt-4 gap-2">
                   <a href="https://jon-ejupi.github.io/CHIP-8-Emulator/" className="text-sm font-bold text-blue-400">Try here →</a>
                      <a href="https://github.com/Jon-Ejupi/CHIP-8-Emulator" target="_blank" className="text-[10px] text-gray-400 hover:text-white transition">GitHub: Chip8 Emulator</a>
                </div>
              </div>
            </div>
              


          </div>
        </div>
      </div>
    </>
  );
}