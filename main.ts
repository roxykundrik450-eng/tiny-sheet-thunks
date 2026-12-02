import*as f from'fs'
import*as z from'zlib'
let o=[],v=0,k=0,x;for(x of f.readFileSync(import.meta.dirname+'/a'))v=v<<7|x,(k+=7)>7&&o.push(v>>(k-=8));eval(z.brotliDecompressSync(Buffer.from(o))+'')