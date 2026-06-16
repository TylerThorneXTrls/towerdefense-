import { useRef, useEffect } from "react";
import { Enemy } from "./enemyCreation.js";
import {Projectile} from "./projectileCreation.js"
import {isColliding} from "./assets/snippets.js"
import {Tower} from "./assets/tower.js"


function GameCanvas() {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const enemies = [];
    const projectiles = [];
    const pylons = [
      { x: window.innerWidth*0.1, y: window.innerHeight*0.1 },
      { x: window.innerWidth *0.9, y: window.innerHeight*0.1 },
      { x: window.innerWidth*0.9, y: window.innerHeight*0.9 },
      { x: window.innerWidth*0.1, y: window.innerHeight*0.9 },
    ];
    const towers = []
    projectiles.push(new Projectile(50,50,200,200))
    enemies.push(new Enemy(100, 100, 10000, pylons));
    towers.push(new Tower(200,200))

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "black";
      pylons.forEach((pylon) => {
        ctx.fillRect(pylon.x, pylon.y, 20, 20);
      }
    ) 

      enemies.forEach((enemy) => {
        enemy.pathFind();
        enemy.draw(ctx);
      });
      towers.forEach((tower) => {
        tower.draw(ctx);
        const newProj = tower.shoot(enemies);
        if(newProj){
          projectiles.push(newProj);
        }
      });
      projectiles.forEach((projectile) => {
        projectile.pathFind();
        projectile.draw(ctx);
        enemies.forEach((enemy) => {
          if (isColliding(projectile, enemy)) {
            if(enemy.alrHit.includes(projectile.id)) return;
            enemy.alrHit.push(projectile.id);
            console.log(enemies.alrHit);
            enemy.alrHit.push(projectile.id);
            enemy.health -= 10;
            if (enemy.health <= 0) {
              const index = enemies.indexOf(enemy);
              enemies.splice(index, 1);
            }
          }
        });
      });

      requestAnimationFrame(draw);
    }

    draw();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={window.innerWidth}
      height={window.innerHeight}
      style={{
        backgroundImage: "url('./assets/map.png')",
        backgroundSize: "cover"
      }}
    />
  );
}

export default GameCanvas;