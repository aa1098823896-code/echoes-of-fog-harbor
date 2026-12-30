if(items.length!==192||items.length!==FACTS.length||FACTS.some(q=>!items[q.id]))throw Error('现场物件未齐')
return {locate,paintAll,mini,inHand,parcel,study}
