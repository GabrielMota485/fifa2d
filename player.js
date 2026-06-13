class Player {
    constructor(x, y, color, gk = false) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.gk = gk;
        this.speed = gk ? 4 : 5; // Goleiro levemente mais rápido para acompanhar as jogadas
        this.name = (gk ? "GK-" : "P") + Math.floor(Math.random() * 99);
    }

    draw(ctx, controlled) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "white";
        ctx.font = "bold 10px Arial";
        ctx.fillText(this.name, this.x - 10, this.y - 15);

        // Círculo amarelo exclusivo para quem você está controlando na linha
        if (controlled) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 18, 0, Math.PI * 2);
            ctx.strokeStyle = "yellow";
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }

    move(dx, dy) {
        this.x += dx * this.speed;
        this.y += dy * this.speed;

        // Limites do campo para os jogadores não saírem pelas linhas
        if (this.x < 50) this.x = 50;
        if (this.x > 1150) this.x = 1150;
        if (this.y < 50) this.y = 50;
        if (this.y > 650) this.y = 650;
    }
}