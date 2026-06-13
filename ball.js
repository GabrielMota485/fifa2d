class Ball {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = 600;
        this.y = 350;
        this.vx = 0;
        this.vy = 0;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Atrito natural do gramado (reduz velocidade gradativamente)
        this.vx *= 0.96;
        this.vy *= 0.96;

        const max = 13;
        this.vx = Math.max(-max, Math.min(max, this.vx));
        this.vy = Math.max(-max, Math.min(max, this.vy));

        // Colisão com as linhas laterais de cima e de baixo
        if (this.y < 50) {
            this.y = 50;
            this.vy *= -0.8;
        }
        if (this.y > 650) {
            this.y = 650;
            this.vy *= -0.8;
        }

        // Se a bola NÃO estiver na direção do gol (entre Y 300 e 400), ela bate na linha de fundo
        if (this.y < 300 || this.y > 400) {
            if (this.x < 50) {
                this.x = 50;
                this.vx *= -0.8;
            }
            if (this.x > 1150) {
                this.x = 1150;
                this.vx *= -0.8;
            }
        } else {
            // Se estiver na direção do gol, ela só rebate se atingir o fundo das redes externas
            if (this.x < 15) this.x = 15;
            if (this.x > 1185) this.x = 1185;
        }

        if (Math.abs(this.vx) < 0.05) this.vx = 0;
        if (Math.abs(this.vy) < 0.05) this.vy = 0;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}