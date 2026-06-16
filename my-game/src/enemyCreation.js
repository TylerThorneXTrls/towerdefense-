import {isColliding} from "./assets/snippets.js"

class Enemy {
    constructor(x, y, health,pylons) {
        this.x = x;
        this.y = y;
        this.health = health;
        this.pylon = pylons;
        this.track = 0
        this.width = 50;
        this.height = 50;
        this.alrHit = [];
        this.angle;
    }
 draw(ctx) {
    try {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x ,this.y, this.width, this.height);
    }
 
    
catch (error) {    console.error("Error drawing enemy:", error);
    
}
}
pathFind() {
    const target = this.pylon[this.track];
    const angleY = target.y - this.y;
    const angleX = target.x - this.x;
    const angle = Math.atan2(angleY, angleX);
    this.angle = angle;
    this.x += Math.cos(angle) ;
    this.y += Math.sin(angle) ;

    const dx  = target.x - this.x;
    const dy = target.y - this.y;

    if (Math.hypot(dx, dy) < 2) {
        if (this.track === this.pylon.length - 1) {
            this.track = 0;
        } else {
            this.track++;
        }
    }
}
}

export { Enemy };
