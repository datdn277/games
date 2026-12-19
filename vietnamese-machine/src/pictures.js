// Small vector stickers. Coordinates are shared so each picture fits the same porthole.
const ink = "#392b51", white = "#fffdf2", gold = "#ffbe30", red = "#ff535d", blue = "#41c8f6";
const path = (fill,d) => `<path fill="${fill}" d="${d}"/>`;
const oval = (fill,x,y,rx,ry=rx) => `<ellipse fill="${fill}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const rect = (fill,x,y,w,h,r=6) => `<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const smile = (y=97) => oval(ink,71,y,5,7)+oval(ink,129,y,5,7)
  + path("none",`M90 ${y+9}q10 12 20 0`)
  + `<g stroke="none">${oval("#ff8d85",59,y+11,9,5)+oval("#ff8d85",141,y+11,9,5)}</g>`;
const shine = '<path stroke="white" opacity=".8" stroke-width="9" fill="none" d="M52 85q4-13 18-18"/>';
const leaf = path("#6ed962","M99 54Q105 13 153 19Q145 56 99 54Z");
const fur = "#c17b50";
function animal(name) {
  const color = {chó:"#ffcb85", mèo:"#ffa54a", thỏ:white, gấu:fur}[name];
  const ears = {
    thỏ: oval(white,70,61,22,52)+oval(white,130,61,22,52)+oval("#ffadbb",70,62,10,34)+oval("#ffadbb",130,62,10,34),
    mèo: path(color,"M34 110L31 33Q32 21 81 55H119Q168 21 169 33L166 110Z"),
    gấu: oval(fur,48,57,30)+oval(fur,152,57,30)+oval("#ffe4b1",48,57,16)+oval("#ffe4b1",152,57,16),
    chó: ""
  };
  return ears[name]+oval(color,100,115,73,62)
    +(name==="chó"?path(fur,"M60 63Q44 28 17 75T24 128Q47 125 60 63ZM140 63Q156 28 183 75T176 128Q153 125 140 63Z"):"")
    +`<g stroke="none">${oval("#ffe3c2",100,138,30,24)}</g>`+smile(120)+oval(ink,100,126,7,4);
}
function person(name) {
  const grandma = name === "bà", child = name === "bé", mom = name === "mẹ";
  const hair = grandma ? "#b9b7d3" : "#623939";
  return (grandma?oval(hair,100,35,37,25):"")+(mom?rect(hair,22,30,156,137,58):"")
    +path(child?gold: mom||grandma?"#fa7796":blue,"M41 181Q47 135 100 135T159 181Z")
    +oval("#ffc28c",37,104,16)+oval("#ffc28c",163,104,16)+oval("#ffdaab",100,96,64,62)
    + (child?path(hair,"M76 42Q84 14 116 19Q81 40 130 41Q102 71 76 42Z")
      :path(hair,"M35 96Q18 23 98 25Q176 16 165 95Q125 84 112 55Q95 87 35 96Z"))
    + smile(108)+(grandma?oval("none",71,108,19)+oval("none",129,108,19)+path("none","M90 108h20"):"");
}

const pictures = {
  cá: path(gold,"M74 75Q88 14 130 39L128 84M63 98Q-3 30 22 99Q-3 172 63 110Z")
    +oval("#ff8653",115,100,70,55)+path(gold,"M102 96Q55 72 87 125Q98 130 102 96Z")
    +oval(white,145,85,15)+oval(ink,150,86,6)+path("none","M147 113q9 12 21 0")+shine,
  cò: path("none","M73 125v51h15m13-51v51h15")+path(gold,"M137 44l54 16-53 5Z")
    +path(white,"M14 97Q48 75 107 95Q81 25 126 25Q148 25 151 51Q127 76 123 61Q161 142 85 142Q48 142 14 97Z")
    +oval(ink,129,45,4)+path("#b7d7ee","M35 96Q82 76 98 111Q65 133 35 96Z"),
  to: oval("#91afff",46,99,37,50)+oval("#91afff",154,99,37,50)+oval("#bdd5ff",100,95,62,61)
    +smile(89)+path("#bdd5ff","M84 114Q74 199 144 171Q165 157 149 143Q119 163 116 114")
    +path("none","M86 132h14m-12 14h13"),
  mũ: path("#4294fc","M23 123Q23 41 99 41Q163 41 163 124L82 145Z")
    +path("#60ccff","M69 136Q56 80 99 41Q158 48 163 121Z")+oval(gold,100,40,11,6)
    +path(gold,"M69 136Q152 98 187 133Q194 171 69 136Z")+oval(white,115,94,18)+path(red,"M109 85h11v18h-11Z"),
  cam: leaf+oval("#ff951a",100,114,71,65)+shine+smile(119),
  táo: path(fur,"M99 73L81 25L94 20L109 70Z")+leaf+path(red,"M100 61C13 13 9 145 66 175Q81 182 100 174Q119 182 134 175C191 145 187 13 100 61Z")+shine+smile(119),
  hoa: path("#49ba66","M97 176V92H104V143Q121 113 155 131Q138 165 104 156V176Z")
    +Array.from({length:7},(_,i)=>`<g transform="rotate(${i*360/7} 100 81)">${oval("#ff86b5",100,40,26,31)}</g>`).join("")
    +oval(gold,100,81,36)+oval(ink,86,78,3)+oval(ink,114,78,3)+path("none","M94 90q6 6 12 0"),
  bàn: rect(fur,38,91,15,76)+rect(fur,147,91,15,76)+rect(fur,65,83,13,60)+rect(fur,122,83,13,60)
    +rect("#ea814b",17,82,166,23)+path("#ffcb7c","M17 87L48 47H152L183 87Z"),
  đèn: rect(gold,90,69,20,88)+rect(blue,50,151,100,19,10)+oval("#ffeb7e",100,93,25)+path(red,"M65 29H135L165 99H35Z")+shine,
  bút: '<g transform="rotate(37 100 100)">'+rect(gold,80,19,40,126)+rect(red,80,12,40,25)
    +path("#ffdebd","M80 145h40l-20 44Z")+path(ink,"M94 174h12l-6 15Z")+path("none","M97 40v102")+'</g>',
  áo: path("#5dd5ff","M68 27Q100 64 132 27L187 63L164 101L140 85V170H60V85L36 101L13 63Z")+oval(gold,100,105,22),
  cặp: rect("none",75,15,50,47,17)+rect(red,37,32,126,147,32)+rect("#ff9388",48,103,104,63,19)
    +rect(gold,67,57,66,25)+path("none","M50 123h100m-18 0v13"),
  kẹo: path("#55e1ee","M68 100L18 55Q-1 100 18 145ZM132 100L182 55Q201 100 182 145Z")
    +oval("#ff698f",100,100,55)+path(white,"M55 68Q134 54 127 147Q119 154 104 155Q124 84 47 91Z"),
  sữa: path(white,"M44 66L70 22H130L156 66V173H44Z")+path(blue,"M44 66L70 22H130L104 66V173H44Z")
    + path("none","M44 66H156M70 24H129")+oval(white,74,113,20,25),
  nón: oval(gold,100,129,85,27)+path("#ffdf78","M40 118Q46 45 100 45T160 118Q100 144 40 118Z")
    +path(red,"M43 102Q100 122 157 102L160 118Q100 144 40 118Z"),
  vịt: path(gold,"M15 93Q41 112 83 98C53 22 162 1 158 76Q158 165 89 166Q31 166 15 93Z")
    +path("#ff8e30","M145 70l40 8q-9 29-45 8Z")+oval(ink,126,61,6)+path("#ffdc56","M44 118Q104 91 113 130Q78 156 44 118Z")
};
for (const word of ["ba","bố","mẹ","bé","bà"]) pictures[word] = person(word);
for (const word of ["chó","mèo","thỏ","gấu"]) pictures[word] = animal(word);

export function picture(word) {
  return `<svg class="picture" aria-hidden="true" viewBox="0 0 200 200" stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${pictures[word]}</svg>`;
}
