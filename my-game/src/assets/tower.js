
import { Projectile } from "../projectileCreation";
class Tower {
    constructor(x,y){
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 50;
    }
    draw(ctx){
        ctx.fillStyle = "gray";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }  
    findClosestEnemy(enemies){                               
        let closestEnemy = null;
        let closestDistance = Infinity;
        let distance=0
        enemies.forEach(enemy => {
            const dx = enemy.x - this.x;  
            const dy = enemy.y - this.y;             
             distance = Math.hypot(dx, dy);
            if (distance < closestDistance) {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
                closestDistance = distance;             
                closestEnemy = enemy;
            }     
          
                                                                                                                                                                                                                                                                                                                                      
        })
        if(!closestEnemy) return null;
const predicaiton = closestDistance / 20;

console.log(closestEnemy);
return {
    x: closestEnemy.x +   (Math.cos(closestEnemy.angle) * predicaiton /2),
    y: closestEnemy.y +   (Math.sin(closestEnemy.angle) * predicaiton /2)
};
        ;
        
    }            
    shoot(enemies){
        if(enemies.length> 0){
        const target = this.findClosestEnemy(enemies);
        if(target){
             return new Projectile(this.x, this.y, target.x, target.y);          
        }  
      }   
    }
}
export { Tower };
                                                       