import*as m from'fs'
import*as b from'zlib'
let g=0n,h=[],r,f=m;for(r of m.readFileSync(import.meta.dirname+'/a'))g=g*94n+BigInt(r-33);for(;g>1n;g>>=8n)h.push(Number(g&255n));eval(b.brotliDecompressSync(Buffer.from(h))+'')