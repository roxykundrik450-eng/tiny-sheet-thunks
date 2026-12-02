import*as f from'fs'
import*as z from'zlib'
let v=0n,o=[],x;for(x of f.readFileSync(import.meta.dirname+'/a'))v=v*94n+BigInt(x-33);for(;v>1n;v>>=8n)o.push(Number(v&255n));eval(z.brotliDecompressSync(Buffer.from(o))+'')