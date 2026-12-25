"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let bluearchive = [
    {id:1, name:"砂狼シロコ", school:"アビドス高等学校", grade:2, attack:"爆発", defence:"軽装備"}, 
    {id:2, name:"小鳥遊ホシノ", school:"アビドス高等学校", grade:3, attack:"貫通", defence:"重装甲"}, 
    {id:3, name:"尾刀カンナ", school:"ヴァルキューレ警察学校", grade:3, attack:"貫通", defence:"重装甲"}
];

let iidx = [
    {id:1, song:"The Limbo", difficulty:"LEGGENDARIA", radar1st:"PEAK", radar2nd:"CHORD", notes:2190, maxbpm:200, minbpm:200}, 
    {id:2, song:"冥", difficulty:"ANOTHER", radar1st:"SOF-LAN", radar2nd:"PEAK", notes:2000, maxbpm:200, minbpm:66}, 
];


app.get("/bluearchive", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('bluearchive', {data: bluearchive} );
});
app.listen(8080, () => console.log("app listening on port 8080!"));
