(function(){
  var c=document.getElementById('bg'),x=c.getContext('2d'),lastW=0;
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function draw(){
    var d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
    if(w===lastW&&c.width===w*d)return; lastW=w;
    c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
    var r=rng(11),g=28,dirs=[[1,0],[0,1],[-1,0],[0,-1]],n=Math.floor(w*h/17000);
    x.lineWidth=1.2;x.lineJoin='round';
    for(var i=0;i<n;i++){
      var px=Math.floor(r()*w/g)*g,py=Math.floor(r()*h/g)*g,di=Math.floor(r()*4),segs=5+Math.floor(r()*12);
      x.strokeStyle='rgba(74,118,190,'+(0.14+r()*0.16)+')';
      x.beginPath();x.moveTo(px,py);
      var sx=px,sy=py;
      for(var s=0;s<segs;s++){
        var L=(1+Math.floor(r()*5))*g,v=dirs[di];
        px+=v[0]*L;py+=v[1]*L;x.lineTo(px,py);
        if(r()<.65){di=(di+(r()<.5?1:3))%4;
          if(r()<.3){var v2=dirs[di];px+=(v[0]+v2[0])*g*.7;py+=(v[1]+v2[1])*g*.7;x.lineTo(px,py)}}
      }
      x.stroke();
      x.beginPath();x.arc(px,py,3.2,0,6.283);x.stroke();
      x.fillStyle='rgba(214,178,106,.28)';x.beginPath();x.arc(sx,sy,1.8,0,6.283);x.fill();
    }
    for(var k=0;k<4;k++){
      var cw=(3+Math.floor(r()*3))*g,ch=(3+Math.floor(r()*2))*g,cx=Math.floor(r()*(w-cw)/g)*g,cy=Math.floor(r()*(h-ch)/g)*g;
      x.fillStyle='rgba(8,16,34,.9)';x.strokeStyle='rgba(214,178,106,.28)';
      x.fillRect(cx,cy,cw,ch);x.strokeRect(cx,cy,cw,ch);
      x.strokeStyle='rgba(214,178,106,.2)';
      for(var p=g/2;p<cw;p+=g/2){x.beginPath();x.moveTo(cx+p,cy);x.lineTo(cx+p,cy-7);x.moveTo(cx+p,cy+ch);x.lineTo(cx+p,cy+ch+7);x.stroke()}
      for(var q=g/2;q<ch;q+=g/2){x.beginPath();x.moveTo(cx,cy+q);x.lineTo(cx-7,cy+q);x.moveTo(cx+cw,cy+q);x.lineTo(cx+cw+7,cy+q);x.stroke()}
    }
  }
  draw();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(draw,150)});
})();
