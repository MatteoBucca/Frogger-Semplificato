// Funzione costruttore per la singola macchina usando 'this' e 'new'
function CarComponent(width, height, imgObject, x, y, speedX) {
    this.width = width; // Larghezza dell'automobile
    this.height = height; // Altezza dell'automobile
    this.image = imgObject; // Immagine assegnata al veicolo
    this.x = x; // Posizione orizzontale iniziale
    this.y = y; // Posizione verticale iniziale
    this.speedX = speedX; // Velocità e direzione (positiva = destra, negativa = sinistra)

    this.update = function() { // Metodo per disegnare la macchina sul Canvas
        var ctx = myGameArea.context; // Prende il contesto grafico
        if (this.image) { // Se l'immagine è pronta
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height); // Disegna il veicolo
        }
    };

    this.newPos = function() { // Metodo per aggiornare la posizione X
        this.x += this.speedX; // Somma la velocità alla coordinata X
    };
}

// Oggetto gestore per la lista di tutti gli ostacoli a schermo
var gestioneOstacoli = {
    lista: [], // Array contenente le macchine attive

    genera: function() { // Genera nuovi veicoli nelle 4 corsie con l'operatore 'new'
        if (everyinterval(90)) { // Corsia 1 (in basso): verso destra
            this.lista.push(new CarComponent(80, 40, imgCarRed, -80, 320, 3));
        }
        if (everyinterval(110)) { // Corsia 2: verso sinistra
            this.lista.push(new CarComponent(80, 40, imgCarYellow, 800, 240, -4));
        }
        if (everyinterval(75)) { // Corsia 3: verso destra
            this.lista.push(new CarComponent(80, 40, imgCarRed, -80, 160, 5));
        }
        if (everyinterval(130)) { // Corsia 4 (in alto): verso sinistra
            this.lista.push(new CarComponent(80, 40, imgCarYellow, 800, 80, -6));
        }
    },

    pulizia: function() { // Rimuove dalla memoria le auto uscite dallo schermo
        for (var i = this.lista.length - 1; i >= 0; i--) {
            var car = this.lista[i];
            // Controllo fuoriuscita dal bordo destro o sinistro
            if ((car.speedX > 0 && car.x > myGameArea.canvas.width) ||
                (car.speedX < 0 && car.x + car.width < 0)) {
                this.lista.splice(i, 1); // Rimuove l'auto dall'array
            }
        }
    }
};

