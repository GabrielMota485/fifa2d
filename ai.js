const AI = {
    update(team, ball, isEnemy = true) {
        team.forEach(p => {
            let dx = ball.x - p.x;
            let dy = ball.y - p.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist === 0) return;

            // LÓGICA DO GOLEIRO AUTOMÁTICO (Funciona perfeitamente para ambos os times)
            if (p.gk) {
                let targetY = ball.y;
                if (targetY < 300) targetY = 300;
                if (targetY > 400) targetY = 400;

                // Segue a bola no eixo Y de forma suave e inteligente
                p.y += (targetY - p.y) * 0.18;
                
                // Trava o goleiro estritamente na sua respectiva pequena área lateral
                p.x = isEnemy ? 1130 : 70;

                // Se a bola chegar muito perto, o goleiro rebate ela para longe com força
                if (dist < 28) {
                    ball.vx = isEnemy ? -7 : 7;
                    ball.vy = (dy / dist) * 4;
                }
                return;
            }

            // Se for o time do jogador humano, não mexe os jogadores de linha por IA
            if (!isEnemy) return;

            // LÓGICA DA IA INIMIGA (Velocidade reajustada para não ficar boba)
            if (dist > 5) {
                let nx = dx / dist;
                let ny = dy / dist;
                // Multiplicador aumentado para os oponentes marcarem em cima com pressão
                p.move(nx * 0.45, ny * 0.45);
            }
        });
    }
};