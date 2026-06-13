const Game = {
    canvas: null,
    ctx: null,
    ball: null,
    player: [],
    enemy: [],
    controlled: null,
    scorePlayer: 0,
    scoreEnemy: 0,
    keys: {},
    animation: null,
    pTeamName: "",
    eTeamName: "",
    initializedListeners: false,

    start() {
        this.canvas = document.getElementById("game");
        this.ctx = this.canvas.getContext("2d");

        this.pTeamName = document.getElementById("teamSelect").value;
        const teamsAvailable = ["França", "brasil", "Espanha", "Inglaterra"];
        this.eTeamName = teamsAvailable.find(t => t !== this.pTeamName) || "brasil";

        this.scorePlayer = 0;
        this.scoreEnemy = 0;

        this.ball = new Ball();
        this.resetPositions();

        if (!this.initializedListeners) {
            window.addEventListener("keydown", (e) => this.keys[e.key] = true);
            window.addEventListener("keyup", (e) => this.keys[e.key] = false);
            this.initializedListeners = true;
        }

        if (!this.animation) {
            this.loop();
        }
    },

    resetPositions() {
        this.ball.reset();
        this.player = Teams.create(this.pTeamName, 70, true);
        this.enemy = Teams.create(this.eTeamName, 1130, false);
        this.controlled = this.player[1]; // Começa controlando o primeiro zagueiro de linha
    },

    movePlayer() {
        let closest = null;
        let minDist = Infinity;

        // Encontra o jogador de LINHA mais perto da bola (Pula o Goleiro para ele trabalhar sozinho)
        this.player.forEach(p => {
            if (p.gk) return; 
            let dx = this.ball.x - p.x;
            let dy = this.ball.y - p.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < minDist) {
                minDist = dist;
                closest = p;
            }
        });

        if (closest) this.controlled = closest;

        let dx = 0;
        let dy = 0;

        if (this.keys["ArrowUp"] || this.keys["w"] || this.keys["W"]) dy = -1;
        if (this.keys["ArrowDown"] || this.keys["s"] || this.keys["S"]) dy = 1;
        if (this.keys["ArrowLeft"] || this.keys["a"] || this.keys["A"]) dx = -1;
        if (this.keys["ArrowRight"] || this.keys["d"] || this.keys["D"]) dx = 1;

        if (dx !== 0 && dy !== 0) {
            dx *= 0.7071;
            dy *= 0.7071;
        }

        if (this.controlled) {
            this.controlled.move(dx, dy);
        }
    },

    enemyAI() {
        // Roda IA completa (Goleiro + Linha) para o time inimigo
        AI.update(this.enemy, this.ball, true);
        
        // Roda IA APENAS para o Goleiro do seu time trabalhar sozinho em total autonomia
        AI.update(this.player, this.ball, false);
    },

    ballPhysics() {
        this.ball.update();

        // Linha de fundo Esquerda - Onde fica o seu gol (Gol da IA Inimiga)
        if (this.ball.x <= 48 && this.ball.y >= 300 && this.ball.y <= 400) {
            if (this.ball.x <= 20) { // Bola entrou totalmente na rede externa
                this.scoreEnemy++;
                this.resetPositions();
                return;
            }
        }

        // Linha de fundo Direita - Onde fica o gol adversário (Gol do Jogador Humano)
        if (this.ball.x >= 1152 && this.ball.y >= 300 && this.ball.y <= 400) {
            if (this.ball.x >= 1180) { // Bola entrou totalmente na rede adversária
                this.scorePlayer++;
                this.resetPositions();
                return;
            }
        }
    },

    collision() {
        this.player.concat(this.enemy).forEach(p => {
            let dx = this.ball.x - p.x;
            let dy = this.ball.y - p.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            // Sistema de colisão física e condução realista da bola
            if (dist < 22) {
                let angle = Math.atan2(dy, dx);
                this.ball.x = p.x + Math.cos(angle) * 20;
                this.ball.y = p.y + Math.sin(angle) * 20;

                // Empurra a bola na direção do movimento
                this.ball.vx += Math.cos(angle) * 1.8;
                this.ball.vy += Math.sin(angle) * 1.8;
            }
        });
    },

    drawField() {
        // Gramado
        this.ctx.fillStyle = "#1c7c35";
        this.ctx.fillRect(0, 0, 1200, 700);

        this.ctx.strokeStyle = "white";
        this.ctx.lineWidth = 3;

        // Linhas Limítrofes do Campo
        this.ctx.strokeRect(50, 50, 1100, 600);

        // Linha de Meio de Campo
        this.ctx.beginPath();
        this.ctx.moveTo(600, 50);
        this.ctx.lineTo(600, 650);
        this.ctx.stroke();

        // Círculo Central
        this.ctx.beginPath();
        this.ctx.arc(600, 350, 80, 0, Math.PI * 2);
        this.ctx.stroke();

        // Grandes Áreas
        this.ctx.strokeRect(50, 200, 150, 300);
        this.ctx.strokeRect(1000, 200, 150, 300);

        // --- DESENHO DOS GOLS TRASEIROS (AS REDES) ---
        this.ctx.strokeStyle = "rgba(255,255,255,0.8)";
        this.ctx.lineWidth = 4;
        
        // Caixa do Gol Esquerdo
        this.ctx.strokeRect(15, 300, 35, 100);
        
        // Caixa do Gol Direito
        this.ctx.strokeRect(1150, 300, 35, 100);
    },

    draw() {
        this.ctx.clearRect(0, 0, 1200, 700);

        this.drawField();

        // Renderiza seu time
        this.player.forEach(p => {
            p.draw(this.ctx, p === this.controlled);
        });

        // Renderiza time adversário
        this.enemy.forEach(p => {
            p.draw(this.ctx, false);
        });

        this.ball.draw(this.ctx);

        // Atualiza o placar no topo da página
        document.getElementById("score").innerText =
            this.scorePlayer + " x " + this.scoreEnemy;
    },

    update() {
        this.movePlayer();
        this.enemyAI();
        this.ballPhysics();
        this.collision();
    },

    loop() {
        this.update();
        this.draw();
        this.animation = requestAnimationFrame(() => this.loop());
    }
};