// Numbers are permanent so visitors keep discoveries and links across editions.
const signals=['tower','fluent','save','empty','sun','prayer','ripples','tick','love','paper','rain','quarry','tiptoe']
const storyAt=n=>stories.find(s=>s[0]===signals[n])
const stationURL=n=>n?'./#signal-'+signals[n]:'./'
const bookURL=n=>'book.html'+(storyAt(n)?'#'+signals[n]:'')
const artURL=k=>typeof k==='number'||/^[tsf][0-9-]+$/.test(k)?'book/'+k+'.webp':k.startsWith('@')?'save-point/'+k.slice(1)+'.webp':'media/'+k+'.webp'
