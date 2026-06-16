class Projectile {
    constructor(x,y,targetX,targetY) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.width = 10;
        this.height = 10;
        this.id= parseInt(Math.random()*10000);
    }
    draw(ctx) {
        ctx.fillStyle = "yellow";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    followMouse(){
        addEventListener("mousemove", (event) => {
            this.targetX = event.clientX;
            this.targetY = event.clientY;
        });
    }
    pathFind() {
        const angleY = this.targetY - this.y;
        const angleX = this.targetX - this.x;
        const angle = Math.atan2(angleY, angleX);
        this.x += Math.cos(angle) * 10;
        this.y += Math.sin(angle) * 10;
    }
}
export {Projectile};