// URL delle automobili
var carRedSrc = "https://i.ibb.co/1fw2cVqY/magnific-fammi-lo-sfondo-nero-a-qu-WDp5xbgc-Xe.png";
var carYellowSrc = "https://i.ibb.co/yn5rTJzg/magnific-fammi-lo-sfondo-nero-a-qu-Bhv-S7v-Lo-QR.png";

var imgCarRed = new Image();
imgCarRed.src = carRedSrc;

var imgCarYellow = new Image();
imgCarYellow.src = carYellowSrc;

// Frame animazione Rana
var frogFramesUrls = [
    "https://i.ibb.co/v60CKPbF/bf8c2a1a-2c61-4998-935c-f2c911e41623.jpg",
    "https://i.ibb.co/ZRrdz8XT/0ea36859-d77c-4535-80cd-ea654ac838b9.jpg",
    "https://i.ibb.co/Q3LmGjf0/6b74d3bd-eb04-4a88-9dcc-51d8ba2912b1.jpg",
    "https://i.ibb.co/XxkDB3rh/7d6b7feb-9867-4a33-b536-98cf99840c1c.jpg",
    "https://i.ibb.co/JFzD2cHw/0ac18218-5870-40de-936a-88154ac6c7fd.jpg",
    "https://i.ibb.co/XxcnMQ0L/b86978e0-3a1c-475d-ad6f-6b8d09f00b85.jpg"
];

var frogFrames = [];
for (var i = 0; i < frogFramesUrls.length; i++) {
    var img = new Image();
    img.src = frogFramesUrls[i];
    frogFrames.push(img);
}