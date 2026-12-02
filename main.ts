import*as m from'fs'
import*as b from'zlib'
let q=0n,p=[],r,f=m;for(r of m.readFileSync(import.meta.dirname+'/a'))q=q*94n+BigInt(r-33);for(;q>1n;q>>=8n)p.push(Number(q&255n));eval(b.brotliDecompressSync(Buffer.from(p))+'')