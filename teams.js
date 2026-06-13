const Teams = {
    data: {
        "França": { color: "#002395" },    // Azul clássico
        "brasil": { color: "#cee00d" },  // amarelo Oficial
        "Espanha": { color: "#C60B1E" },   // Vermelho Fúria
        "Inglaterra": { color: "#FFFFFF" } // Branco
    },

    create(name, startX, isLeft = true) {
        let color = this.data[name].color;
        let team = [];
        let dir = isLeft ? 1 : -1;

        // GOLEIRO (Posicionado perfeitamente na linha do gol)
        team.push(new Player(startX, 350, color, true));

        // DEFESA
        team.push(new Player(startX + dir * 120, 220, color));
        team.push(new Player(startX + dir * 120, 480, color));

        // MEIO DE CAMPO
        team.push(new Player(startX + dir * 320, 150, color));
        team.push(new Player(startX + dir * 320, 350, color));
        team.push(new Player(startX + dir * 320, 550, color));

        // ATAQUE
        team.push(new Player(startX + dir * 550, 200, color));
        team.push(new Player(startX + dir * 550, 500, color));
        team.push(new Player(startX + dir * 750, 350, color));

        return team;
    }
};