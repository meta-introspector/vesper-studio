scene 1200x780 fps 24 duration 236.00000000000003
background #060912
view x -1..1 y -1..1

script {
/* One circle is one supersingular geometric j-invariant; field circles are schematic. */
return (function () {
  var D={"cases":[{"p":2,"total_j":1,"rational_j":1,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]}]},{"p":3,"total_j":1,"rational_j":1,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]}]},{"p":5,"total_j":1,"rational_j":1,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]}]},{"p":7,"total_j":1,"rational_j":1,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[6,0],"base_field":true,"frobenius":[6,0]}]},{"p":11,"total_j":2,"rational_j":2,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[1,0],"base_field":true,"frobenius":[1,0]}]},{"p":13,"total_j":1,"rational_j":1,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[5,0],"base_field":true,"frobenius":[5,0]}]},{"p":17,"total_j":2,"rational_j":2,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[8,0],"base_field":true,"frobenius":[8,0]}]},{"p":19,"total_j":2,"rational_j":2,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[7,0],"base_field":true,"frobenius":[7,0]},{"j":[18,0],"base_field":true,"frobenius":[18,0]}]},{"p":23,"total_j":3,"rational_j":3,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[3,0],"base_field":true,"frobenius":[3,0]},{"j":[19,0],"base_field":true,"frobenius":[19,0]}]},{"p":29,"total_j":3,"rational_j":3,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[2,0],"base_field":true,"frobenius":[2,0]},{"j":[25,0],"base_field":true,"frobenius":[25,0]}]},{"p":31,"total_j":3,"rational_j":3,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[2,0],"base_field":true,"frobenius":[2,0]},{"j":[4,0],"base_field":true,"frobenius":[4,0]},{"j":[23,0],"base_field":true,"frobenius":[23,0]}]},{"p":37,"total_j":3,"rational_j":1,"nonrational_j":2,"property_pass":false,"invariants":[{"j":[3,10],"base_field":false,"frobenius":[3,27]},{"j":[3,27],"base_field":false,"frobenius":[3,10]},{"j":[8,0],"base_field":true,"frobenius":[8,0]}]},{"p":41,"total_j":4,"rational_j":4,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[3,0],"base_field":true,"frobenius":[3,0]},{"j":[28,0],"base_field":true,"frobenius":[28,0]},{"j":[32,0],"base_field":true,"frobenius":[32,0]}]},{"p":43,"total_j":4,"rational_j":2,"nonrational_j":2,"property_pass":false,"invariants":[{"j":[8,0],"base_field":true,"frobenius":[8,0]},{"j":[12,8],"base_field":false,"frobenius":[12,35]},{"j":[12,35],"base_field":false,"frobenius":[12,8]},{"j":[41,0],"base_field":true,"frobenius":[41,0]}]},{"p":47,"total_j":5,"rational_j":5,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[9,0],"base_field":true,"frobenius":[9,0]},{"j":[10,0],"base_field":true,"frobenius":[10,0]},{"j":[36,0],"base_field":true,"frobenius":[36,0]},{"j":[44,0],"base_field":true,"frobenius":[44,0]}]},{"p":53,"total_j":5,"rational_j":3,"nonrational_j":2,"property_pass":false,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[28,9],"base_field":false,"frobenius":[28,44]},{"j":[28,44],"base_field":false,"frobenius":[28,9]},{"j":[46,0],"base_field":true,"frobenius":[46,0]},{"j":[50,0],"base_field":true,"frobenius":[50,0]}]},{"p":59,"total_j":6,"rational_j":6,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[15,0],"base_field":true,"frobenius":[15,0]},{"j":[17,0],"base_field":true,"frobenius":[17,0]},{"j":[28,0],"base_field":true,"frobenius":[28,0]},{"j":[47,0],"base_field":true,"frobenius":[47,0]},{"j":[48,0],"base_field":true,"frobenius":[48,0]}]},{"p":61,"total_j":5,"rational_j":3,"nonrational_j":2,"property_pass":false,"invariants":[{"j":[9,0],"base_field":true,"frobenius":[9,0]},{"j":[41,0],"base_field":true,"frobenius":[41,0]},{"j":[42,4],"base_field":false,"frobenius":[42,57]},{"j":[42,57],"base_field":false,"frobenius":[42,4]},{"j":[50,0],"base_field":true,"frobenius":[50,0]}]},{"p":67,"total_j":6,"rational_j":2,"nonrational_j":4,"property_pass":false,"invariants":[{"j":[45,30],"base_field":false,"frobenius":[45,37]},{"j":[45,37],"base_field":false,"frobenius":[45,30]},{"j":[53,0],"base_field":true,"frobenius":[53,0]},{"j":[63,32],"base_field":false,"frobenius":[63,35]},{"j":[63,35],"base_field":false,"frobenius":[63,32]},{"j":[66,0],"base_field":true,"frobenius":[66,0]}]},{"p":71,"total_j":7,"rational_j":7,"nonrational_j":0,"property_pass":true,"invariants":[{"j":[0,0],"base_field":true,"frobenius":[0,0]},{"j":[17,0],"base_field":true,"frobenius":[17,0]},{"j":[24,0],"base_field":true,"frobenius":[24,0]},{"j":[40,0],"base_field":true,"frobenius":[40,0]},{"j":[41,0],"base_field":true,"frobenius":[41,0]},{"j":[48,0],"base_field":true,"frobenius":[48,0]},{"j":[66,0],"base_field":true,"frobenius":[66,0]}]}]}, W=hs.width||1200, H=hs.height||780, sx=W/1200, sy=H/780, sc=Math.min(sx,sy), out=[];
  var C={bg:'#060912', white:'#edf2fb', mute:'#aebdd3', grid:'#405373', dark:'#223046',
    green:'#72ffa8', pink:'#ff9ec4', gold:'#ffd479', blue:'#7ad7ff', grey:'#8895a8'};
  function line(x1,y1,x2,y2,c,w){out.push(hs.line(x1*sx,y1*sy,x2*sx,y2*sy,{stroke:c,width:(w||1)*sc}));}
  function dot(x,y,r,c){out.push(hs.circle(x*sx,y*sy,r*sc,{fill:c}));}
  function txt(s,x,y,c,z){out.push(hs.text(String(s),x*sx,y*sy,{fill:c||C.white,size:(z||16)*sc}));}
  function ring(x,y,r,c,w){for(var i=0;i<48;i++){var a=i*Math.PI/24,b=(i+1)*Math.PI/24;line(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),c,w);}}
  function tick(x,y,r,c){line(x-r,y,x-r/4,y+r*.7,c,2);line(x-r/4,y+r*.7,x+r,y-r*.7,c,2);}
  function cross(x,y,r,c){line(x-r,y-r,x+r,y+r,c,2);line(x-r,y+r,x+r,y-r,c,2);}
  function firstFactor(n){for(var a=2;a*a<=n;a++)if(n%a===0)return a;return 0;}
  var lookup={}; D.cases.forEach(function(c){lookup[c.p]=c;});
  var start=18, step=2.6, special=27, specialStart=start+36*step, after37=specialStart+special;
  var endScan=after37+34*step, t=Math.max(0,hs.t||0), n=0, local=0;
  if(t>=start&&t<specialStart){n=1+Math.floor((t-start)/step);local=(t-start)%step;}
  else if(t>=specialStart&&t<after37){n=37;local=t-specialStart;}
  else if(t>=after37&&t<endScan){n=38+Math.floor((t-after37)/step);local=(t-after37)%step;}
  else if(t>=endScan){n=71;local=step;}
  function ruler(current){
    for(var i=1;i<=71;i++){
      var col=(i-1)%18,row=Math.floor((i-1)/18),x=49+col*63,y=555+row*52,entry=lookup[i];
      var done=i<=current, fill=done?(entry?(entry.property_pass?C.green:C.pink):C.grey):C.dark;
      if(i===1){ring(x,y,16,done?C.grey:C.dark,1.5);}else{dot(x,y,16,fill);}
      txt(i,x-(i<10?5:10),y+5,done?C.bg:C.mute,14);
      if(i===current)ring(x,y,21,C.gold,2);
    }
  }
  function groupDiagram(value){
    if(value===1){ring(600,290,55,C.grey,3);dot(600,290,9,C.grey);txt('1',594,360,C.white,20);txt('not prime',558,400,C.mute,15);return;}
    var a=firstFactor(value), b=value/a, rad=Math.min(66,330/a), pitch=2*rad+12;
    for(var g=0;g<a;g++){
      var cx=600+(g-(a-1)/2)*pitch;ring(cx,290,rad,C.blue,2);
      var cols=Math.ceil(Math.sqrt(b)),rows=Math.ceil(b/cols),spacing=Math.min((rad*1.4)/Math.max(cols,rows),15);
      for(var z=0;z<b;z++){var xx=cx+(z%cols-(cols-1)/2)*spacing,yy=290+(Math.floor(z/cols)-(rows-1)/2)*spacing;dot(xx,yy,Math.max(2,spacing*.24),C.blue);}
    }
    txt(value+' = '+a+' × '+b,530,425,C.white,24);txt('not prime',558,456,C.mute,16);txt('blue dots: equal groups',514,485,C.mute,13);
  }
  function fieldDiagram(case0,phase){
    var cx=600,cy=300,inner=88,outer=160;
    ring(cx,cy,outer,C.pink,2);ring(cx,cy,inner,C.green,2);
    txt('Fp',cx-13,cy-58,C.green,16);txt('Fp²',cx+100,cy-95,C.pink,16);
    var fixed=case0.invariants.filter(function(z){return z.base_field;}),other=case0.invariants.filter(function(z){return !z.base_field;});
    for(var a=0;a<fixed.length;a++){
      var theta=2*Math.PI*a/Math.max(1,fixed.length)-Math.PI/2,dist=fixed.length===1?0:45;
      dot(cx+dist*Math.cos(theta),cy+dist*Math.sin(theta),10,C.green);
    }
    var seen={};
    for(var b=0;b<other.length;b++){
      if(seen[b])continue;
      var partner=-1;for(var z=b+1;z<other.length;z++)if(other[b].frobenius[0]===other[z].j[0]&&other[b].frobenius[1]===other[z].j[1]){partner=z;break;}
      if(partner<0)continue;
      var pairNo=Object.keys(seen).length/2,angle=pairNo*0.65+Math.PI*Math.max(0,Math.min(1,phase)),r=112+pairNo*20;
      var ax=cx+r*Math.cos(angle),ay=cy+r*Math.sin(angle),bx=cx-r*Math.cos(angle),by=cy-r*Math.sin(angle);
      ring(ax,ay,10,C.pink,2);ring(bx,by,10,C.pink,2);seen[b]=true;seen[partner]=true;
    }
    txt('j',cx+174,cy-128,C.mute,14);txt(case0.rational_j+' / '+case0.total_j,560,495,C.white,20);
    if(case0.property_pass){tick(827,300,18,C.green);txt('inside',805,345,C.green,16);}
    else{cross(827,300,14,C.pink);txt('outside',798,345,C.pink,16);}
  }
  function residue37(local){
    var upto=Math.min(18,Math.floor((local-3)*19/13)),seen={};
    for(var a=0;a<=upto;a++)seen[(a*a)%37]=true;
    txt('x² mod 37',180,130,C.gold,20);
    for(var k=0;k<37;k++){
      var col=k%19,row=Math.floor(k/19),x=65+col*59,y=250+row*70;
      if(seen[k])dot(x,y,20,C.green);else ring(x,y,20,k===15?C.pink:C.grid,k===15?2.5:1);
      txt(k,x-(k<10?5:10),y+5,seen[k]?C.bg:(k===15?C.pink:C.mute),14);
    }
    txt(upto+'² → '+((upto*upto)%37),500,428,C.gold,22);
    if(upto===18){cross(65+15*59+24,250-24,7,C.pink);txt('15',927,415,C.pink,24);txt('∉ squares',900,448,C.pink,15);}
  }
  if(t<10){
    txt('Fp:  0 → p−1 → 0',48,68,C.white,24);txt('example: p = 5',48,110,C.mute,16);
    line(160,290,620,290,C.blue,3);
    for(var v=0;v<5;v++){var px=190+v*100;line(px,275,px,305,C.blue,2);dot(px,290,7,C.blue);txt(v,px-5,325,C.white,18);}
    ring(850,290,140,C.blue,2);
    for(var k=0;k<5;k++){var theta=-Math.PI/2+k*2*Math.PI/5,x=850+140*Math.cos(theta),y=290+140*Math.sin(theta);dot(x,y,9,C.blue);txt(k,x-5,y+30,C.white,18);}
    txt('4 + 1 → 0',790,475,C.gold,22);ruler(0);
  } else if(t<start){
    txt('1 → 71',48,68,C.white,28);txt('one small circle = one supersingular j',48,112,C.mute,16);
    ring(420,300,150,C.pink,2);ring(420,300,80,C.green,2);dot(420,300,10,C.green);
    txt('Fp',405,257,C.green,17);txt('Fp²',525,230,C.pink,17);tick(625,300,18,C.green);
    ring(880,300,150,C.pink,2);ring(880,300,80,C.green,2);dot(880,300,10,C.green);ring(995,300,10,C.pink,2);ring(765,300,10,C.pink,2);
    txt('Fp',865,257,C.green,17);txt('Fp²',985,230,C.pink,17);cross(1085,300,14,C.pink);
    txt('all inside',375,485,C.green,16);txt('some outside',830,485,C.pink,16);
    ruler(0);
  } else if(t<endScan){
    txt(n,48,70,C.white,32);
    var candidate=lookup[n];
    if(candidate){
      if(n===37&&local>=3&&local<19)residue37(local);
      else{
        txt('one circle = one supersingular j',48,112,C.mute,15);fieldDiagram(candidate,(local%step)/step);
        if(n===37&&local>=19){txt('s² = 15',850,205,C.pink,20);txt('3 + s ↔ 3 − s',834,240,C.pink,17);}
      }
    } else groupDiagram(n);
    ruler(n);
  } else {
    txt('1 → 71',48,70,C.white,28);txt('Only primes are tested',48,112,C.mute,16);
    ring(430,290,120,C.green,2);tick(430,290,26,C.green);ring(770,290,120,C.pink,2);cross(770,290,22,C.pink);
    txt('all j inside',383,448,C.green,16);txt('some outside',710,448,C.pink,16);
    txt('Beyond 71: Ogg’s classification theorem',365,500,C.mute,15);
    ruler(71);
  }
  return out;
})();

}
