"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let bluearchive = [
    {id:1, name:"砂狼シロコ", school:"アビドス高等学校", grade:2, attack:"爆発", defence:"軽装備"}, 
    {id:2, name:"小鳥遊ホシノ", school:"アビドス高等学校", grade:3, attack:"貫通", defence:"重装甲"}, 
    {id:3, name:"尾刃カンナ", school:"ヴァルキューレ警察学校", grade:3, attack:"貫通", defence:"重装甲"}
];

let iidx = [
    {id:1, song:"The Limbo", difficulty:"LEGGENDARIA", radar1st:"PEAK", radar2nd:"CHORD", notes:2190, maxbpm:200, minbpm:200}, 
    {id:2, song:"冥", difficulty:"ANOTHER", radar1st:"SOF-LAN", radar2nd:"PEAK", notes:2000, maxbpm:200, minbpm:66}, 
    {id:3, song:"ICARUS", difficulty:"LEGGENDARIA", radar1st:"SOF-LAN", radar2nd:"PEAK", notes:2000, maxbpm:251, minbpm:126}
];

let ramen = [
    {id:1, name:"横浜家系ラーメン 吟家 旭店", rate:4.5, favorite:"醤油", address:"千葉県旭市ニ5886-10"}
];

app.get("/", (req, res) => {
  res.render('index');
});

app.get("/bluearchive", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('bluearchive', {data: bluearchive} );
});

app.get("/bluearchive/create", (req, res) => {
  res.redirect('/public/bluearchive_new.html');
});

app.get("/bluearchive/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = bluearchive[ number ];
  res.render('bluearchive_detail', {id: number, data: detail} );
});

app.get("/bluearchive/delete_confirm/:number", (req, res) => {

  const number = req.params.number;
  const detail = bluearchive[ number ];
  res.render('bluearchive_delete', {id: number, data: detail} );
});

// Delete
app.get("/bluearchive/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  bluearchive.splice( req.params.number, 1 );
  res.redirect('/bluearchive' );
});

app.post("/bluearchive", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let id;
  if(bluearchive.length === 0){
    id = 1;
  }
  else{
    id = bluearchive[bluearchive.length - 1].id + 1;
  }
  const name = req.body.name;
  const school = req.body.school;
  const grade = Number(req.body.grade);
  const attack = req.body.attack;
  const defence = req.body.defence;
  bluearchive.push( { id: id, name: name, school: school, grade: grade, attack: attack, defence: defence } );
  console.log( bluearchive );
  res.redirect('/bluearchive' );
});

// Edit
app.get("/bluearchive/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = bluearchive[ number ];
  res.render('bluearchive_edit', {id: number, data: detail} );
});

// Update
app.post("/bluearchive/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  bluearchive[req.params.number].name = req.body.name;
  bluearchive[req.params.number].school = req.body.school;
  bluearchive[req.params.number].grade = Number(req.body.grade);
  bluearchive[req.params.number].attack = req.body.attack;
  bluearchive[req.params.number].defence = req.body.defence;
  console.log( bluearchive );
  res.redirect('/bluearchive' );
});

app.get("/iidx", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('iidx', {data: iidx} );
});

app.get("/iidx/create", (req, res) => {
  res.redirect('/public/iidx_new.html');
});

app.get("/iidx/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = iidx[ number ];
  res.render('iidx_detail', {id: number, data: detail} );
});

app.get("/iidx/delete_confirm/:number", (req, res) => {

  const number = req.params.number;
  const detail = iidx[ number ];
  res.render('iidx_delete', {id: number, data: detail} );
});

// Delete
app.get("/iidx/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  iidx.splice( req.params.number, 1 );
  res.redirect('/iidx' );
});

app.post("/iidx", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let id;
  if(iidx.length === 0){
    id = 1;
  }
  else{
    id = iidx[iidx.length - 1].id + 1;
  }
  const song = req.body.song;
  const difficulty = req.body.difficulty;
  const radar1st = req.body.radar1st;
  const radar2nd = req.body.radar2nd;
  const notes = Number(req.body.notes);
  const maxbpm = Number(req.body.maxbpm);
  const minbpm = Number(req.body.minbpm);
  iidx.push( { id: id, song: song, difficulty: difficulty, radar1st: radar1st, radar2nd: radar2nd, notes: notes, maxbpm: maxbpm, minbpm: minbpm } );
  console.log( iidx );
  res.redirect('/iidx' );
});

// Edit
app.get("/iidx/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = iidx[ number ];
  res.render('iidx_edit', {id: number, data: detail} );
});

// Update
app.post("/iidx/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  iidx[req.params.number].song = req.body.song;
  iidx[req.params.number].difficulty = req.body.difficulty;
  iidx[req.params.number].radar1st = req.body.radar1st;
  iidx[req.params.number].radar2nd = req.body.radar2nd;
  iidx[req.params.number].notes = Number(req.body.notes);
  iidx[req.params.number].maxbpm = Number(req.body.maxbpm);
  iidx[req.params.number].minbpm = Number(req.body.minbpm);
  console.log( iidx );
  res.redirect('/iidx' );
});

app.get("/ramen", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('ramen', {data: ramen} );
});

app.get("/ramen/create", (req, res) => {
  res.redirect('/public/ramen_new.html');
});

app.get("/ramen/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = ramen[ number ];
  res.render('ramen_detail', {id: number, data: detail} );
});

app.get("/ramen/delete_confirm/:number", (req, res) => {

  const number = req.params.number;
  const detail = ramen[ number ];
  res.render('ramen_delete', {id: number, data: detail} );
});

// Delete
app.get("/ramen/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  ramen.splice( req.params.number, 1 );
  res.redirect('/ramen' );
});

app.post("/ramen", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  let id;
  if(ramen.length === 0){
    id = 1;
  }
  else{
    id = ramen[ramen.length - 1].id + 1;
  }
  const name = req.body.name;
  const rate = Number(req.body.rate);
  const favorite = req.body.favorite;
  const address = req.body.address;
  ramen.push( { id: id, name: name, rate: rate, favorite: favorite, address: address} );
  console.log( ramen );
  res.redirect('/ramen' );
});

// Edit
app.get("/ramen/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = ramen[ number ];
  res.render('ramen_edit', {id: number, data: detail} );
});

// Update
app.post("/ramen/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  ramen[req.params.number].name = req.body.name;
  ramen[req.params.number].rate = Number(req.body.rate);
  ramen[req.params.number].favorite = req.body.favorite;
  ramen[req.params.number].address = req.body.address;
  console.log( ramen );
  res.redirect('/ramen' );
  });

app.listen(8080, () => console.log("app listening on port 8080!"));
