// Variabili globali per punteggio e vite residue
var score = 0; // Punteggio totale
var lives = 3; // Vite iniziali

// Oggetto letterale per la Rana
var myFrog = {
    width: 40, // Larghezza della rana
    height: 40, // Altezza della rana
    x: 380, // Posizione orizzontale iniziale
    y: 360, // Posizione verticale iniziale
    isMoving: false, // Flag di stato movimento
    moveTimer: 0, // Timer per l'animazione del salto

    update: function() { // Gestisce l'animazione e il rendering grafico
        var ctx = myGameArea.context;
        
        // Calcolo del frame dell'animazione
        var frameIndex = 0;
        if (this.isMoving) {
            frameIndex = Math.floor(this.moveTimer / 2) % 6;
            this.moveTimer++;
            if (this.moveTimer > 12) {
                this.isMoving = false; // Termina il ciclo d'animazione
            }
        }

        var currentImg = frogFrames[frameIndex];
        if (currentImg) {
            ctx.drawImage(currentImg, this.x, this.y, this.width, this.height);
        }
    },

    move: function(key) { // Risposta all'input direzionale
        var step = 40; // Distanza di uno sbalzo
        
        if (key === "ArrowUp") this.y -= step;
        if (key === "ArrowDown") this.y += step;
        if (key === "ArrowLeft") this.x -= step;
        if (key === "ArrowRight") this.x += step;

        this.isMoving = true;
        this.moveTimer = 0;

        // Limiti dello schermo
        if (this.x < 0) this.x = 0;
        if (this.x > myGameArea.canvas.width - this.width) {
            this.x = myGameArea.canvas.width - this.width;
        }
        if (this.y > 360) this.y = 360;

        // Traguardo (Vittoria)
        if (this.y < 40) {
            score += 100;
            this.x = 380;
            this.y = 360; 
        }
    },

    crashWith: function(otherobj) { // Calcolo della collisione con la macchina
        var margin = 10;
        var myleft = this.x + margin;
        var myright = this.x + this.width - margin;
        var mytop = this.y + margin;
        var mybottom = this.y + this.height - margin;
        
        var otherleft = otherobj.x;
        var otherright = otherobj.x + otherobj.width;
        var othertop = otherobj.y;
        var otherbottom = otherobj.y + otherobj.height;
        
        var crash = true;
        if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
            crash = false;
        }
        return crash;
    }
};

function startGame() { // Prepara e avvia la sessione di gioco
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-over-screen").classList.add("hidden");
    
    score = 0;
    lives = 3;
    gestioneOstacoli.lista = []; // Azzera l'array dei veicoli
    
    myFrog.x = 380;
    myFrog.y = 360;
    myFrog.isMoving = false;
    
    myGameArea.start();
}

function restartGame() { // Riparte con una nuova partita
    startGame();
}

function gameOver() { // Gestore del Game Over
    myGameArea.stop();
    document.getElementById("final-score").innerText = score;
    document.getElementById("game-over-screen").classList.remove("hidden");
}

function updateGameArea() { // Ciclo principale di aggiornamento
    myGameArea.clear();
    myGameArea.frameNo += 1;

    var ctx = myGameArea.context;
    
    // Disegno Isola di partenza, corsie e traguardo
    ctx.fillStyle = "#2c3e50"; 
    ctx.fillRect(0, 360, 800, 40);
    ctx.fillRect(0, 280, 800, 40);
    ctx.fillRect(0, 200, 800, 40);
    ctx.fillRect(0, 120, 800, 40);
    ctx.fillRect(0, 40, 800, 40);
    
    ctx.strokeStyle = "#555555";
    ctx.setLineDash([15, 15]);
    for (var lineY = 120; lineY <= 320; lineY += 40) {
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(800, lineY);
        ctx.stroke();
    }
    ctx.setLineDash([]);

    // Generazione e gestione Macchine tramite l'oggetto gestioneOstacoli
    gestioneOstacoli.genera();

    for (var i = 0; i < gestioneOstacoli.lista.length; i++) {
        var car = gestioneOstacoli.lista[i];
        car.newPos();
        car.update();

        // Controllo Impatto
        if (myFrog.crashWith(car)) {
            lives -= 1;
            myFrog.x = 380;
            myFrog.y = 360; 
            
            if (lives <= 0) {
                gameOver();
                return;
            }
        }
    }

    gestioneOstacoli.pulizia(); // Pulisce le auto fuori dallo schermo

    // Aggiornamento Rana
    myFrog.update();

    // Interfaccia Grafica (Punteggio e Vite)
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px 'Segoe UI'";
    ctx.fillText("Punteggio: " + score, 15, 25);
    
    ctx.fillStyle = "#ff4d4d";
    ctx.fillText("Vite: " + "❤️".repeat(lives), myGameArea.canvas.width - 120, 25);
}