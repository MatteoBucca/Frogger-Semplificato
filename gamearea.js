var myGameArea = {
    canvas: document.createElement("canvas"),
    frameNo: 0,
    init: function() {
        this.canvas.width = 800;
        this.canvas.height = 400;
        this.context = this.canvas.getContext("2d");
        document.getElementById("game-wrapper").appendChild(this.canvas);

        window.addEventListener('keydown', function (e) {
            if (myFrog && lives > 0) {
                myFrog.move(e.key);
            }
        });
    },
    start: function() {
        this.frameNo = 0;
        this.interval = setInterval(updateGameArea, 20);
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
    stop: function() {
        clearInterval(this.interval);
    }
};

function everyinterval(n) {
    if ((myGameArea.frameNo / n) % 1 === 0) {
        return true;
    }
    return false;
}

window.onload = function() {
    myGameArea.init();
};