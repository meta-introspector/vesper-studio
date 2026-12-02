scene 1200x780 fps 24 duration 24
background #060912
view x -1..1 y -1..1

script {
/* Staged educational construction; DATA is generated from exact computations. */
return (function () {
  var DATA={"circle_a":[[0,2],[0,29],[2,0],[4,9],[4,22],[5,14],[5,17],[8,8],[8,23],[9,4],[9,27],[10,11],[10,20],[11,10],[11,21],[14,5],[14,26],[17,5],[17,26],[20,10],[20,21],[21,11],[21,20],[22,4],[22,27],[23,8],[23,23],[26,14],[26,17],[27,9],[27,22],[29,0]],"circle_b":[[0,0],[2,2],[2,29],[4,0],[6,9],[6,22],[7,14],[7,17],[10,8],[10,23],[11,4],[11,27],[12,11],[12,20],[13,10],[13,21],[16,5],[16,26],[19,5],[19,26],[22,10],[22,21],[23,11],[23,20],[24,4],[24,27],[25,8],[25,23],[28,14],[28,17],[29,9],[29,22]],"fibers":[["O","(1, 0)","O"],["(11, 7)","(26, 29)","(5, 5)"],["(11, 24)","(26, 2)","(5, 26)"],["(14, 23)","(25, 10)","(7, 2)"],["(14, 8)","(25, 21)","(7, 29)"],["(13, 18)","(27, 23)","(8, 10)"],["(13, 13)","(27, 8)","(8, 21)"],["(16, 22)","(28, 10)","(12, 1)"],["(16, 9)","(28, 21)","(12, 30)"],["(24, 6)","(24, 25)","(16, 0)"],["(9, 10)","(9, 21)","(17, 0)"],["(21, 8)","(29, 26)","(18, 3)"],["(21, 23)","(29, 5)","(18, 28)"],["(8, 15)","(19, 19)","(26, 3)"],["(8, 16)","(19, 12)","(26, 28)"],["(0, 0)","(30, 0)","(29, 0)"]]}, W=hs.width||1200, H=hs.height||780, sx=W/1200, sy=H/780, sc=Math.min(sx,sy), out=[];
  var C={bg:'#060912', panel:'#0d1527', border:'#405373', text:'#e8edf8', muted:'#a7b4ca', blue:'#7ad7ff', orange:'#ffd479', pink:'#ff9ec4', green:'#72ffa8', dim:'#263954'};
  function line(x1,y1,x2,y2,c,w){out.push(hs.line(x1*sx,y1*sy,x2*sx,y2*sy,{stroke:c,width:(w||1)*sc}));}
  function dot(x,y,r,c){out.push(hs.circle(x*sx,y*sy,r*sc,{fill:c}));}
  function txt(s,x,y,c,z){out.push(hs.text(String(s),x*sx,y*sy,{fill:c||C.text,size:(z||16)*sc}));}
  function ring(x,y,r,c,w){for(var i=0;i<72;i++){var a=i*Math.PI/36,b=(i+1)*Math.PI/36;line(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),c,w);}}
  function border(x,y,w,h){line(x,y,x+w,y,C.border,1);line(x+w,y,x+w,y+h,C.border,1);line(x+w,y+h,x,y+h,C.border,1);line(x,y+h,x,y,C.border,1);}
  var t=Math.max(0,hs.t||0), stage=Math.min(3,Math.floor(t/6)), local=t-stage*6;
  var titles=['1. Compass and straightedge','2. The same equations over F31','3. Construct a 2-isogeny','4. Pair points by the kernel'];
  txt('From circles to an explicit isogeny',25,34,C.text,24);txt(titles[stage],25,67,C.orange,19);
  txt('31 → 37 → 41 graphs: this scene derives one edge at p = 31',688,34,C.muted,12);
  border(20,86,1160,662);
  if(stage===0){
    var A=[310,420],B=[560,420],M=[435,420],h=125*Math.sqrt(3),U=[435,420-h],D=[435,420+h];
    ring(A[0],A[1],250,C.blue,2);ring(B[0],B[1],250,C.orange,2);
    line(A[0],A[1],B[0],B[1],C.muted,2);dot(A[0],A[1],5,C.text);dot(B[0],B[1],5,C.text);
    txt('A',A[0]-17,A[1]+24,C.text,16);txt('B',B[0]+10,B[1]+24,C.text,16);
    if(local>1){dot(U[0],U[1],5,C.text);dot(D[0],D[1],5,C.text);txt('C',U[0]+10,U[1]+2,C.text,16);txt('D',D[0]+10,D[1],C.text,16);}
    if(local>2){line(U[0],U[1],D[0],D[1],C.muted,1);dot(M[0],M[1],5,C.text);txt('M',M[0]+10,M[1]+24,C.text,16);}
    if(local>3){line(A[0],A[1],U[0],U[1],C.blue,3);line(B[0],B[1],U[0],U[1],C.blue,3);line(M[0],M[1],U[0],U[1],C.orange,4);txt('√3',M[0]+12,(M[1]+U[1])/2,C.orange,22);}
    txt('AB = 2  ·  AC = 2  ·  AM = 1',835,160,C.text,18);
    txt('CM² = 2² − 1² = 3',835,195,C.orange,18);
    txt('Two circles; then lines AB and CD.',835,245,C.muted,15);
    txt('This is Euclidean geometry.',835,275,C.muted,15);
  } else if(stage===1){
    var gx=85,gy=145,sz=480,step=sz/30;
    for(var i=0;i<=30;i+=5){line(gx+i*step,gy,gx+i*step,gy+sz,C.dim,1);line(gx,gy+i*step,gx+sz,gy+i*step,C.dim,1);txt(i,gx+i*step-6,gy+sz+23,C.muted,13);txt(30-i,gx-27,gy+i*step+5,C.muted,13);}
    DATA.circle_a.forEach(function(q){ring(gx+q[0]*step,gy+(30-q[1])*step,4,C.blue,1.5);});
    DATA.circle_b.forEach(function(q){var x=gx+q[0]*step,y=gy+(30-q[1])*step;line(x-4,y-4,x+4,y+4,C.orange,1.5);line(x-4,y+4,x+4,y-4,C.orange,1.5);});
    txt('Blue: x² + y² = 4',640,185,C.blue,19);txt('Gold: (x−2)² + y² = 4',640,225,C.orange,19);
    txt('Subtract: x = 1; then y² = 3.',640,275,C.text,18);
    txt('In F31 there are no shared points.',640,315,C.text,18);
    txt('Over F31²: (1,u), (1,−u), u² = 3.',640,355,C.green,18);
    txt('Real √3 and formal u live in different fields.',640,400,C.muted,15);
    txt('x residue',gx+190,gy+sz+53,C.muted,14);txt('y residue',gx-32,gy-15,C.muted,14);
  } else if(stage===2){
    txt('E : y² = x³ − x          T = (1, 0)',65,153,C.blue,25);
    txt('The order-2 kernel is {O, T}; O is infinity.',65,198,C.muted,17);
    txt('For P=(x,y), draw the line through P and T.',65,247,C.text,19);
    txt('The group law gives x(P+T) = (x+1)/(x−1).',65,285,C.text,19);
    txt('Vélu sums the coordinate corrections:',65,333,C.text,19);
    txt('X = x + 2/(x−1)',110,387,C.orange,24);
    txt('Y = y [1 − 2/(x−1)²]',110,432,C.orange,24);
    txt('E′ : Y² = X³ + 20X + 17',65,497,C.green,23);
    txt('j(E) = 23    →    j(E′) = 2',65,542,C.text,20);
    txt('The notebook expands the exact polynomial identity; Vélu’s theorem proves degree and kernel.',65,609,C.muted,15);
    txt('The line-and-curve description uses algebraic group law, not a Euclidean drawing over F31.',65,644,C.muted,15);
  } else {
    txt('Every displayed pair {P, P+T} has one image; O is infinity.',45,122,C.text,17);
    txt('Source pair',72,158,C.blue,17);txt('Image',890,158,C.orange,17);
    DATA.fibers.forEach(function(f,i){var y=184+i*29;txt(f[0]+' / '+f[1],72,y,C.blue,16);line(580,y-5,790,y-5,C.muted,1);line(790,y-5,781,y-10,C.muted,1);line(790,y-5,781,y,C.muted,1);txt(f[2],890,y,C.orange,16);});
    txt('All F31 source points are shown; some F31 target points are not images.',45,686,C.muted,15);
    txt('The theorem, not this finite diagram, establishes the geometric kernel.',45,715,C.muted,15);
  }
  return out;
})();

}
