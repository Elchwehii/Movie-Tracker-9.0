/* Built-in credentials so a fresh install opens working. Entered by the owner; public by design. */
try{(function(){var d=[["mt:key","69f3526ada884fa89112564580a882f0"],["mt:mdb","qjlw6vlf2rqdor1syvj5x9xoi"]];
for(var i=0;i<d.length;i++){var nm=d[i][0],v=d[i][1];if(!v)continue;var cur=localStorage.getItem(nm);
if(cur===null){localStorage.setItem(nm,JSON.stringify(v));continue}
if(nm==="mt:key"){try{var val=JSON.parse(cur);if(typeof val==="string"&&/^eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(val))localStorage.setItem(nm,JSON.stringify(v))}catch(e){}}}})()}catch(e){}
