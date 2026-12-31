/* Built-in credentials so a fresh install opens working. Entered by the owner; public by design. */
try{var d=[["mt:key","69f3526ada884fa89112564580a882f0"],["mt:mdb","qjlw6vlf2rqdor1syvj5x9xoi"]];for(var i=0;i<d.length;i++){var k=d[i][0],v=d[i][1];if(!v)continue;var cur=localStorage.getItem(k);
if(cur===null){localStorage.setItem(k,JSON.stringify(v))}
else if(k==="mt:key"){try{var cv=JSON.parse(cur);if(typeof cv==="string"&&/^eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(cv))localStorage.setItem(k,JSON.stringify(v))}catch(e){}}}}catch(e){}
