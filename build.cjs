const fs=require('fs');
fs.writeFileSync('MaraiVizhi17.html',fs.readFileSync('index.html','utf8').replace(/<script src="(\w+.js)"><\/script>/g,(_,name)=>'<script>'+fs.readFileSync(name,'utf8')+'</script>'));
