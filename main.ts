x=require
p=x('fs')
eval(''+x('zlib').brotliDecompressSync(p.readFileSync('/bot/a')))