// The cast. A person is a bare head and body plus what makes them themselves: hair, hat, face, clothes, build, and the
// thing they carry. Outlines take the colour of what they enclose (brown round skin, dark blue round blue cloth).
// H h i j hair, 1 2 3 the same hair where it shows under a hat, S s f skin and x its edge, K E eye, Q q v w hat or hood,
// C c d cloak, A a z accent, M m n armour, T t u tunic, P p q trousers, G g glove, N white, 0 grey, X red, Y y gold, l k glass, L leather, o edge.
const pt = s => pat(s), mir = r => r.map(x => [...x].reverse().join(""));
const CAST = {
  skull: { front: pt(`
................
.....xxxxxx.....
...xxSSSSSSxx...
..xsSSSSSSSSsx..
..xsSSSSSSSSsx..
..xsSSSSSSSSsx..
..xsSSSSSSSSsx..
.xxsSSSSSSSSsxx.
.xfsSSKSSKSSsfx.
.xfssSESSESssfx.
.xxfsSSSSSSsfxx.
...xffsSSsffx...
....xxxxxxxx....`), back: pt(`
................
.....xxxxxx.....
...xxSSSSSSxx...
..xsSSSSSSSSsx..
..xsSSSSSSSSsx..
..xsSSSSSSSSsx..
..xssSSSSSSssx..
.xxsssSSSSsssxx.
.xxsssssssssfxx.
.xxffssssssffxx.
.xxxfffssfffxxx.
...xxffffffxx...
....xxxxxxxx....`), side: pt(`
................
.....xxxxxx.....
...xxSSSSSSxx...
..xsSSSSSSSSSx..
..xsSSSSSSSSSSx.
..xssSSSSSSSSSx.
..xfsSSSSSSSSSx.
..xfssxxSSSKSSx.
..xffsxSsSSKSSSx
..xxffsssSSESSSx
...xxfffssSSSSx.
.....xxffsSSsx..
.......xxxxxx...`) },
  hair: {
    swept: { front: pt(`
......ooooo.....
...ooohHHHhoo...
..ohHHHHHHHHhoo.
.ohHHHhHHHHHhio.
.ohHHhhHHhHHhio.
oihHhhHHhihHhhio
oihhihHhi.ihhhio
oiihihhi...ihiio
.oji.ii.....ijo.
..oo.........o..`), back: pt(`
......ooooo.....
...ooohHHHhoo...
..ohHHHHHHHHhoo.
.ohHHHHHHHHHhio.
.ohHHHHHHHHHhio.
oihHHhHHHHhHhhio
oihhHhhHHhhhhhio
oiihhhhhhhhihiio
.oiihihhhihiiio.
.ojjiiihhiiiijo.
..oojjiiiijjoo..
....oojjjjoo....`), side: pt(`
.....oooooo.....
...oohHHHHhoo...
..ohHHHHHHHHhoo.
.ohHHHHHHHHHHhio
.ohHHHHHhHHhHhio
oihHHHhhHHhihio.
oihhHhhhhi.ihho.
oiihhhhii...io..
oiihhiii........
.ojiiijo........
..ojjjo.........`) },
    spiky: { front: pt(`
....o..oo..o....
.o.oHooHho.oHo..
.ohohHHHhHohHho.
.ohHhHHHHHHHhoo.
oohHHHHhHHHHHhio
ohHHhHHhhHHhHhio
oihhihHhihHhihoo
.oihi.hhi.ihhio.
..oi...i...iio..
...o........o...`), back: pt(`
....o..oo..o....
.o.oHooHho.oHo..
.ohohHHHhHohHho.
.ohHhHHHHHHHhoo.
oohHHHHhHHHHHhio
ohHHhHHhHHHhHhio
oihhHHhhHhHhhhoo
.oihhHhhhhhhhio.
ooiihhihhihhiioo
.ojiihhiihhiijo.
..ojijiijjiijo..
...ojo.oo.ojo...`), side: pt(`
...o..oo..o.....
..oHooHhooHo.oo.
.oohHHHHhHhooHo.
oohHHHHHHHHHHho.
ohHHHHHHHHhHHhio
oihHHHhHHhhHhio.
ohhHHhhHhi.ihio.
oihhhihhi...io..
ooiihiii........
.oojiiio........
...ooo..........`) },
    long: { front: pt(`
......oooo......
....oohHHhoo....
..oohHHHHHHhoo..
.oihHHHHhHHHhio.
.oihHHHhihHHhio.
.oihHHhi.ihHhio.
oihHHhi...ihHhio
oihHhi.....iHhio
oihHhi.....ihhio
oihhhi.....ihhio
oihhhi....oihhio
oiihho....oihiio
oiihio....oiihio
.oiijo....ojiio.
.oijjo....ojjio.
..ooo......ooo..`), back: pt(`
......oooo......
....oohHHhoo....
..oohHHHHHHhoo..
.oihHHHHHHHHhio.
.oihHHHHHHHHhio.
.oihHHhHHhHHhio.
oihHHHhHHhHHHhio
oihHHhhHHhhHHhio
oihHhhhHHhhhHhio
oihhhihHHhihhhio
oihhhihhhhihhhio
oiihhihhhhihhiio
oiihiihhhhiihiio
.oiijiihhiijiio.
.ojijjiiiijjijo.
..oojjiiiijjoo..
....oojjjjoo....`), side: pt(`
.....oooooo.....
...oohHHHHhoo...
..ohHHHHHHHHho..
.ohHHHHHHHHHhio.
.ohHHHHHhHHhihio
oihHHHHhhHhi.io.
oihHHHHhhhi.....
oihHHHhhhi......
oihHHhhhhi......
oihHhhhhi.......
oihhhhhii.......
oiihhhiio.......
oiihhiijo.......
.oiihiijo.......
.ojiijjo........
..ooooo.........`) },
    crop: { front: pt(`
................
.....oooooo.....
...oohHHHHhoo...
..ohHHHHHHHHho..
..ohHhhhhhhHhio.
..oihi....ihiio.
..oii......iio..
..oi........io..`), back: pt(`
................
.....oooooo.....
...oohHHHHhoo...
..ohHHHHHHHHho..
..ohHHHHHHHHhio.
..oihHHHHHHhhio.
..oihhHHHHhhiio.
..oiihhhhhhiiio.
..ojiihhhhiijo..
...ojjiiiijjo...
....oooooooo....`), side: pt(`
................
.....oooooo.....
...oohHHHHhoo...
..ohHHHHHHHHho..
..ohHHHHHHHhhio.
..oihHHhhhi.io..
..oihhhhii......
..oiihhii.......
..ojiiio........
...ojjo.........`) },
    tail: { front: pt(`
......oooooo....
....oohHHHHhoo..
..oohHHHHHHHHho.
.ohhHHHHHhHHHhio
.ohHHHHHhihHHhio
oihHHHhhi..iHhio
oihHhhii....ihio
.oihii......iho.
.oii.........io.
..o..........o..`), back: pt(`
......oooo......
....oohHHhoo....
..oohHHHHHHhoo..
.oihHHHHHHHHhio.
.oihHHHhhHHHhio.
.oihHHhhhhHHhio.
.oihHhhAAhhHhio.
.oiihhazzahhiio.
..oihiHHHhiiio..
..ojjiHHhhijjo..
...ooohHhhooo...
....ooHhhioo....
.....ohHhio.....
.....ohhhio.....
.....oihhio.....
......ohio......
......ohi.......
.......o........`), side: pt(`
......ooooo.....
....oohHHHhoo...
...ohHHHHHHHhoo.
..ohHHHHHHHHHhio
.oohHHHHHhHHhhio
oAahHHHhhHhi.io.
oHzihhhhhi......
ohHhohhhi.......
oihHhoii........
.oihhoo.........
..oihho.........
...ohio.........
...oio..........
....o...........`) },
  },
  hat: {
    hood: { front: pt(`
.......ooo......
.....ooQQqoo....
...ooqQQQqqqoo..
..ovqQQQqqqqqvo.
..ovqQQqvvqqqvo.
.ovqQQqvwwvqqqvo
.ovqQqvwoowvqqvo
.ovqqwo1221owqvo
.ovqqo121221oqvo
.ovvqo.2...2oqvo
.owvqo......ovwo
..owvwo....owvo.
...owwvooooowo..
....ooowvvooo...`), back: pt(`
.......ooo......
.....ooQQqoo....
...ooqQQQqqqoo..
..ovqQQQQqqqqvo.
..ovqQQqQQqqqvo.
.ovqQQqqQQqqqqvo
.ovqQqqqQqqvqqvo
.ovqqqvqqqqvqqvo
.ovqqvvqqqvvqqvo
.ovvqvvqqqvqqvvo
.owvvqvqqvvqvvwo
..owvvvqvvvvvwo.
...owwvvvvvwwo..
....ooowwwooo...`), side: pt(`
...ooo..........
..oqQqooooo.....
..ovqQQQQqqoo...
.oovqQQQQqqqqo..
.ovqQQQQqqqvvqo.
.ovqQQqqqqvwwoo.
ovqQqqqqqvwo12o.
ovqqqqqqvwo1221o
ovvqqqqvvwo12...
ovvqqqqvvwo2....
owvvqqvvvwo.....
.owvvvvvvwwo....
..owwwvvvvwwo...
...ooooowwoo....`) },
    kettle: { front: pt(`
.....oooooo.....
...ooMMMMmmoo...
..oMMMMMMmmmno..
..oMMNMMmmmmno..
.omMMMMmmmmnnno.
.onnnnnnnnnnnno.
oMMMMMMMmmmmmmno
onnnmmmmmnnnnnno
.oooKKKKKKKKooo.
..oL.........Lo.
...L.........L..
...oL.......Lo..`), back: pt(`
.....oooooo.....
...ooMMMMmmoo...
..oMMMMMMmmmno..
..oMMMMMmmmmno..
.omMMMMmmmmnnno.
.onnnnnnnnnnnno.
oMMMMMMMmmmmmmno
onnnmmmmmnnnnnno
.ooo33333333ooo.
...o32323232o...`), side: pt(`
.....oooooo.....
...ooMMMMMmoo...
..oMMMMMMMmmmo..
..oMMNMMMmmmno..
.omMMMMMmmmmnno.
.onnnnnnnnnnnno.
oMMMMMMMMmmmmmno
onnnmmmmmnnnnnno
.oo33KKKKKKKKoo.
...3233L........
......oL........
.......oL.......`) },
    cap: { front: pt(`
...oooooooooo...
.ooQQQQQQQqqqoo.
oQQQQQqYYqqqqqvo
ovqqqqYyyYqqqvvo
.owvvvvYYvvvvwo.
..oNNNNNN0000o..
..oKKKKKKKKKKo..
.oKK000KKKKKKKo.
..ooKKKKKKKKoo..`), back: pt(`
...oooooooooo...
.ooQQQQQQQqqqoo.
oQQQQQqqqqqqqqvo
ovqqqqqqqqqqqvvo
.owvvvvvvvvvvwo.
..oNNNNNN0000o..
..oo23222232oo..
..o3322222233o..
...o33222233o...`), side: pt(`
..ooooooooooo...
.oQQQQQQQQQqqoo.
oQQQQQQQQqqqqYyo
ovqqqqqqqqqqqYyo
.owvvvvvvvvvvwo.
..oNNNNN000000o.
..oKKKKKKKKKKKoo
..o232....oKKKKo
..o3323....oooo.
...o33..........`) },
    ranger: { front: pt(`
.....ooooo..XX..
....oQQQqqoXXXo.
...oQQQQQqqXXo..
...oQQqqQqqvXo..
..oLLLLLLLLYLo..
oooQQqqqqqqqvooo
QQQQQQQqqqqqvvvo
ovvvvvvvvvvvvwwo
.oooowwwwwwoooo.`), back: pt(`
..XX.ooooo......
.oXXXQQQqqo.....
..oXXQQQQqqo....
..oXQQQQQqqvo...
..oLLLLLLLLLLo..
oooQQqqqqqqqvooo
QQQQQQQqqqqqvvvo
ovvvvvvvvvvvvwwo
.oooowwwwwwoooo.`), side: pt(`
..XX.oooooo.....
.oXXXQQQQqqo....
..oXXQQQQQqqo...
...oXQQQQqqqvo..
...oLLLLLLLLLo..
.oooQQqqqqqqvooo
oQQQQQQQqqqqvvvo
ovvvvvvvvvvvvwwo
.oooowwwwwwoooo.`) },
    band: { front: pt(`
....oNNNNNNo....
..ooNNNNNNNNoo..
.oNNNNNNNNNNN0o.
.o0NNNNNNNNN00o.
..o0000000000o..`), back: pt(`
................
..oNNNNNNNNNNo..
.oNNNNNNNNNN00o.
.o00000000000oo.
..oN0oo..oN0oo..
..oN0o....oNo...`), side: pt(`
.....oNNNNNo....
...ooNNNNNNNo...
..oNNNNNNNNNNo..
.oNNNNNNNN000o..
.oo0000000000o..`) },
    sedge: { front: pt(`
.......oo.......
......oQqo......
.....oQQqvo.....
....oQqQqqvo....
...oQQqQqvqvo...
..oQqQQqqvqqvo..
.oQQqQQqvqqvqvo.
oQqQQqQqqvqqvqvo
owwwwwwwwwwwwwwo
.oooooooooooooo.
..KK........KK..`), back: null, side: null },
    crown: { front: pt(`
.o....oo....o...
oYo..oYYo..oYo..
oYYooYXXYooYYo..
oYyYYyXXyYYyYo..
.oyYYyYYyYYyo...
.ooyyyyyyyyoo...`).map(r => "." + r.slice(0, 15)), back: null, side: null },
    goggles: { front: pt(`
................
.oLoYYoLLoYYoLo.
..oYNlkooNlkYo..
..oYlkkYYlkkYo..
...ooooooooooo..`), back: pt(`
................
.oLLLLLLLLLLLLo.
.oLLLLLLLLLLLLo.
..oooooooooooo..`), side: pt(`
..oLLLLLLLooo...
..oLLLLLLoYYYo..
..ooooooooNlkYo.
.........oYkkYo.
..........oooo..`) },
    bandana: { front: pt(`
.....oooooo.....
...ooQQQQqqoo...
..oQQQQqQqqqvo..
.oQQqQQQqqqqqvo.
.oQQQQqqqqqqqvo.
.ovvvvvvvvvvvwo.
..ooooooooooooo.
............oqvo
.............oo.`), back: pt(`
.....oooooo.....
...ooQQQQqqoo...
..oQQQQqQqqqvo..
.oQQqQQQqqqqqvo.
.oQQQQqqqqqqqvo.
.ovvvvoqvovvvwo.
..ooooqqvvooooo.
....oqqovvo.....
.....oo.oo......`), side: pt(`
.....oooooo.....
...ooQQQQqqoo...
..oQQQQqQqqqvo..
.oQQqQQQqqqqqvo.
.oQQQQqqqqqqqvo.
oqvvvvvvvvvvvwo.
qqvooooooooooo..
ovvo............
.oo.............`) },
    helm: { front: pt(`
.....oooooo.....
...ooMMRRmmoo...
..oMMMMRrmmmno..
.oMMNMmRrmmmnno.
.oMMMmmRrmmmnno.
.omMmmmRrmmnnno.
.onnnnnRrnnnnno.
oooKKKKKKKKKKooo
onoKeEKKKKEeKono
onoKKKKnnKKKKono
.oMmnKmmmnKnnno.
..oMmnKmnKmnno..
...ooMmmmnnoo...
.....oooooo.....`), back: pt(`
.....oooooo.....
...ooMMRRmmoo...
..oMMMMRrmmmno..
.oMMNMmRrmmmnno.
.oMMMmmRrmmmnno.
.oMMmmmRrmmmnno.
.oMmmmmRrmmmnno.
.oMmmmmRrmmnnno.
.omnmmmrrmmnnno.
.onnmmmrrmnnnno.
..onnnmmmnnnno..
..oMmmnnnnmmno..
...oooooooooo...`), side: pt(`
....oRRRRoo.....
..ooRRrrRRRo....
..oMMMMMMrRRo...
.oMMNMMMMmmrRo..
.oMMMMMMmmmmno..
.oMMMMmmmmmnno..
.omMMmmmmmnnnno.
.omMmmmnoKKKKKo.
.onmmmmnoKKKEEo.
.onmmmmmnoKKKKo.
.onnmmmMmmnKnno.
..onnmmmMmnnKno.
...oonnnnnnnno..
.....oooooooo...`) },
  },
  horn: pt(`
.oo...
oNo...
oN0o..
oN00o.
.oN00o
..ooo.`),
  plume: pt(`
...oooo...
..oRRRro..
.oRRRRrro.
oRRRoRRrro
oRRo.oRrro
.oo...orro
.......oo.`),
  topknot: pt(`
..oo..
.oHho.
oAAzzo
.oHho.`),
  beardFull: pt(`
.oi......io.
.ohi....iho.
.ohhhiihhho.
.oihhHHhhio.
..oihHHhio..
...oihhio...
....oooo....`),
  beardLong: pt(`
.oi......io.
.ohhiiiihho.
.ohHHHHHHho.
.oihHHHHhio.
..ohHHHHho..
..oihHHhio..
...ohHhio...
...oihhio...
....ohho....
.....oo.....`),
  raven: pt(`
..oooo...
.oqqvvo..
YoXqvvvo.
.ovvqqvvo
..ovvvvwo
...oYoYwo
......ooo`),
  body: {
    soldier: { front: pt(`
.....oooooo.....
...ooMMMmmmoo...
...oMMMMmmmno...
...oMMNmmmmno...
...oTMMmmmnuo...
...oTtmmmnuuo...
...oLLLLLLLLo...
...oLLLYyLLLo...
...oTTtLuttuo...
...oTttouttuo...
...ooooooooo....`), back: pt(`
.....oooooo.....
...ooTTTttuoo...
...oTTTTttuuo...
...oLTTTttuLo...
...oTLLttLLuo...
...oTttLLuuuo...
...oLLLLLLLLo...
...oLLLLLLLLo...
...oTTttttuuo...
...oTttuuttuo...
...oooooooooo...`), side: pt(`
.....oooooo.....
....oTTMMMmo....
....oTMMMMmno...
....oTMMNmmno...
....oTMMmmmno...
....oTtmmmnno...
....oLLLLLLLo...
....oLLLLLYLo...
....oTTttttuo...
....oTttouttuo..
....oooooooo....`) },
    tee: { front: pt(`
.....oooooo.....
...ooTTTtttoo...
...oTTTTtttuo...
...oTTTttttuo...
...oTTttttuuo...
...oTttttuuuo...
...oTtttuuuuo...
...oLLLYyLLLo...
...oPPPpppp4o...
...oPPpo4pp4o...
...ooooooooo....`), back: pt(`
.....oooooo.....
...ooTTTtttoo...
...oTTTTtttuo...
...oTTTttttuo...
...oTTttttuuo...
...oTttttuuuo...
...oTtttuuuuo...
...oLLLLLLLLo...
...oPPPpppp4o...
...oPPpo4pp4o...
...ooooooooo....`), side: pt(`
.....oooooo.....
....oTTTTtto....
....oTTTtttuo...
....oTTTtttuo...
....oTTttttuo...
....oTtttuuuo...
....oTttuuuuo...
....oLLLLLYLo...
....oPPPppp4o...
....oPPpopp4o...
....oooooooo....`) },
    coat: { front: pt(`
.....oooooo.....
...ooTTAATToo...
...oTTTAATttuo..
...oTTYaAYttuo..
...oTTtaattuuo..
...oTTYaAYtuuo..
...oLLLLLLLLLo..
...oLLLYyLLLLo..
...oTTYttYttuo..
..oTTTtuottttuo.
..oTTttuouttuuo.
..oTTttuouttuuo.
..oTtttuoutttuo.
..oTttuuouttuuo.
..oaaaaaoaaaazo.
..oooooo.oooooo.`), back: pt(`
.....oooooo.....
...ooTTTTttoo...
...oTTTTtttuuo..
...oTTTTtttuuo..
...oTTTttttuuo..
...oTTttttuuuo..
...oLLLYYLLLLo..
...oTTttttttuo..
...oTTttuuttuo..
..oTTTttuutttuo.
..oTTtttuutttuo.
..oTTttuouttuuo.
..oTtttuouttuuo.
..oTttuuouttuuo.
..oaaaaaoaaaazo.
..oooooo.oooooo.`), side: pt(`
.....oooooo.....
....oTTTATto....
....oTTTtAAuo...
....oTTTttYuo...
....oTTttttuo...
....oTttttYuo...
....oLLLLLLLo...
....oLLLLLYLo...
...oTTTttttuo...
...oTTttttuuo...
...oTTttttuuuo..
..oTTTtttutuuo..
..oTTttttuttuo..
..oTTtttuuttuo..
..oaaaaaaaaazo..
..oooooooooooo..`) },
    robe: { front: pt(`
.....oooooo.....
...ooTTTATtoo...
...oTTTAAtttuo..
...oTTAAttttuo..
...oTAATtttuuo..
...oAATTttuuuo..
...oaaaaaaaazo..
...oTTYaattuuo..
..oTTTtaatttuuo.
..oTTTtaattttuo.
..oTTttaztttuuo.
..oTTtttttuttuo.
.oTTTtuttttuttuo
.oTTttuttttuttuo
.oTttuuttttuuuuo
.oaaaaaaaaaaaazo
..oooooooooooo..
....ob....bo....`), back: pt(`
.....oooooo.....
...ooTTTTttoo...
...oTTTTttttuo..
...oTTTTttttuo..
...oTTTTttttuo..
...oTTTttttuuo..
...oaaaaaaaazo..
...oTTttttttuo..
..oTTTttuutttuo.
..oTTTttuutttuo.
..oTTtttuutttuo.
..oTTtttttuttuo.
.oTTTtuttttuttuo
.oTTttuttttuttuo
.oTttuuttttuuuuo
.oaaaaaaaaaaaazo
..oooooooooooo..
................`), side: pt(`
.....oooooo.....
....oTTTTAAo....
....oTTTTtAAo...
....oTTTttAAo...
....oTTttttuo...
....oTTttttuo...
....oaaaaaaao...
....oTTtttauo...
...oTTTtttauo...
...oTTTtttauuo..
...oTTttttauuo..
..oTTTtuttttuo..
..oTTTtuttttuo..
..oTTttuttttuuo.
..oTttuutttuuuo.
..oaaaaaaaaaazo.
...ooooooooooo..
......obbo......`) },
  },
  apron: { front: pt(`
.LLL..LLL.
..NNNNN0..
..NNNNN0..
.NNNXNN00.
.NNXXXN00.
NNNNXNN000
NNNNNNN000
NNNNNN0000
.00000000.`), side: pt(`
.LLL.
..NN0
..NN0
..NXN
..XXX
.NNXN
.NNN0
.NNN0
.0000`) },
  tabard: { front: pt(`
.aAAAAAaz.
.aAAAAAaz.
.aAAYAAaz.
.aAYKYAaz.
.aAAYAAaz.
.aAAYAAaz.
.LLLYYLLL.
.aAAAAAaz.
.aAAAAaaz.
.zaAAAazz.
..zaAaz...
...zaz....`), side: pt(`
.AAa.
.AAAa
.AYAa
.AAAa
.AAAa
.AAaz
.LLYL
.AAaz
.AAaz
.zaaz
..zz.`) },
  fur: { front: pt(`
...oo.oooo.oo...
.ooN0oNNN0oN0oo.
oNN0NN0NN0NN00oo
o0N000N000N0000o
.oo0oo000oo0ooo.
...o..ooo..o....`), side: pt(`
....oo.ooo......
...oN0oNN0oo....
..oNN0NN0N00o...
..o0N000N000o...
...oo0oo00oo....
.....o..oo......`) },
  pauldron: pt(`
..ooo.
.oNMMo
oMMmmo
omYmno
onmnno
.ooo..`),
  arm: pt(`
.oo.
oTTo
oTto
oTuo
otuo
oSso
.xx.`), armM: pt(`
.oo.
oMMo
omno
oTuo
omno
oGgo
.oo.`), armB: pt(`
.oo.
oTTo
otuo
xSsx
xSsx
xSsx
.xx.`),
  leg: pt(`
oPPpo
oPppo
oPp4o
oPp4o
op44o
oBBbo
oBBbo
oBbbo
.ooo.`), legS: pt(`
oPPpo.
oPppo.
oPp4o.
oPp4o.
op44o.
oBBbo.
oBBbo.
oBBBbo
.oooo.`),
  item: {
    lantern: pt(`
...oo..
..oLLo.
..oLoo.
.ooLo..
oYYoo..
YNNYo..
YNNYo..
oYYoLo.
.oo.Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....Lo.
....oo.`),
    staff: pt(`
..ooo..
.oYYYo.
oYoooYo
oYo.oYo
oYoooYo
.oYYYo.
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..oLo..
..ooo..`),
    book: pt(`
ooooooo
oXXXXXo
oXYYYXo
oXXXXXo
oNNNNNo
ooooooo`),
    wrench: pt(`
oo.oo
oMoMo
oMmmo
.omo.
.omo.
.omo.
.omo.
.omno
..oo.`),
    satchel: pt(`
.ooooo.
oNNNNNo
oNNXNNo
oNXXXNo
o0NXN0o
.ooooo.`),
    sword: pt(`
oo.......
oYo......
.oYoo....
.oYLoo...
..oYMno..
...omMno.
....omMno
.....omno
......ooo`),
    shield: pt(`
.oooooo.
oMMMMmno
oMRRRRno
oMRYYrno
oMRYYrno
oMRRrrno
oMMRrmno
.oMMmno.
..omno..
...oo...`),
    shovel: pt(`
.oo.
oLLo
.oL.
.oL.
.oL.
.oL.
.oL.
.oL.
.oL.
.oL.
oMmo
oMmo
oMno
.oo.`),
    rod: pt(`
........oo
.......oL.
......oL..
......oL..
.....oL...
.....oL...
....oL....
....oL....
...oL.....
...oL.....
..oL......
..oLo.....
.oLYo.....
.oLoo.....
.oL.......
..o.......`),
    ladle: pt(`
.oo.
oMMo
oMno
.oLo
.oLo
.oLo
.oLo
..o.`),
    bow: pt(`
.....ooo
....oLLo
...oLo0.
..oLo.0.
..oLo.0.
.oLo..0.
.oLo..0.
.oLo..0.
.oLo..0.
..oLo.0.
..oLo.0.
...oLo0.
....oLLo
.....ooo`),
  },
};
CAST.hat.sedge.back = CAST.hat.sedge.side = CAST.hat.sedge.front; CAST.hat.crown.back = CAST.hat.crown.side = CAST.hat.crown.front.map(r => r.replace(/X/g, "y"));

const HAIR_BY_INDEX = ["swept", "spiky", "long", "crop", "tail"];
const edgeOf = (h, k = 0.5) => { const c = rgb(h), m = (c[0] + c[1] + c[2]) / 3; return hexOf(c.map((v, i) => (m + (v - m) * 1.15) * k + [4, 2, 14][i])); };
// drawing sheets as plain pixel arrays: thousands of tiny rectangles cost far less this way than through a canvas
const SW = CW + 16, PACK = {};
const pack = h => PACK[h] || (PACK[h] = (([r, g, b]) => (255 << 24 | b << 16 | g << 8 | r) >>> 0)(rgb(h)));
const SHEETS = [0, 1, 2].map(() => ({ buf: new Uint32Array(SW * SW), col: 0, set fillStyle(h) { this.col = pack(h); }, fillRect(x, y, w, h) { for (let j = Math.max(0, y); j < Math.min(SW, y + h); j++) for (let i = Math.max(0, x); i < Math.min(SW, x + w); i++) this.buf[j * SW + i] = this.col; } }));
gbaFrame = function (L, K, dir, p, flash) {
  const [xU, xH, xO] = SHEETS; SHEETS.forEach(q => q.buf.fill(0)); let x = xU; const X0 = 24, Y0 = 22, W0 = L.who, back = dir === "back", side = dir === "side";
  const st = (rows, dx, dy, o = {}) => rows && rows.forEach((r, j) => { const sh = Math.round((o.lean || 0) * j / Math.max(1, rows.length - 1)); [...r].forEach((ch, i) => { if (ch === ".") return; const col = ch === "o" ? o.edge || K.o : K[ch]; if (!col) return; const X = dx + sh + (o.flip ? r.length - 1 - i : i); if (o.from !== undefined && X < o.from) return; x.fillStyle = col; x.fillRect(X0 + X, Y0 + dy + j, 1, 1); }); });
  const px = (a, b, col, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(X0 + a, Y0 + b, w, h); };
  const by = p.by || 0, bx = p.bx || 0, hx0 = 0, hy = 0, [l1, l2] = p.legs, big = W0.big ? 1 : 0;
  const armS = W0.arms === "bare" ? CAST.armB : L.pauldron || W0.arms === "plate" ? CAST.armM : CAST.arm, aE = armS === CAST.armM ? K.oM : K.oT, long = W0.body === "robe";
  const spear = () => {
    if (!L.weapon || !p.sp) return; const [x0, y0, x1, y1] = p.sp, vert = x0 === x1, dr = Math.sign(vert ? y1 - y0 : x1 - x0), n = Math.abs(vert ? y1 - y0 : x1 - x0);
    const q = (a, s, col) => vert ? px(x0 + s, y0 + dr * a, col) : px(x0 + dr * a, y0 + s, col);
    for (let a = 0; a <= n - 6; a++) { q(a, -1, "#2a1a14"); q(a, 1, "#2a1a14"); q(a, 0, a % 5 === 4 ? "#5a3c28" : "#a47c50"); }
    q(n - 7, 1, K.A); q(n - 8, 1, K.a); q(n - 8, 2, K.a); q(n - 9, 2, K.z);
    for (const [a, w] of [[6, 1], [5, 1], [4, 1], [3, 1], [2, 1], [1, 0], [0, 0]]) for (let s = -w - 1; s <= w + 1; s++) q(n - a, s, Math.abs(s) > w ? "#1c2030" : a === 6 ? "#d0a450" : s < 0 ? "#f0f4f8" : s === 0 ? "#b4c0cc" : "#6c7c94"); q(n + 1, 0, "#1c2030");
  };
  const head = (v) => {
    const hat = CAST.hat[W0.hat], hdy = hy + (W0.slip && p.hy ? 1 : 0), masked = W0.hat === "helm";
    if (W0.horns) { st(CAST.horn, side ? 1 : -3, hy - 3, { edge: "#40342c" }); st(CAST.horn, side ? 8 : 13, hy - 3, { flip: true, edge: "#40342c" }); }
    if (W0.plume) st(CAST.plume, side ? 0 : back ? 4 : 3, hy - 6, { edge: K.oR, flip: back });
    if (masked) { st(hat[v], hx0, hdy, { edge: K.oM }); return; }
    if (W0.hat !== "hood" || !back) st(CAST.skull[v], hx0, hy);
    if (!back) {                                                            // what the face is doing
      const e = side ? [11] : [6, 9], brow = K[3];
      if (W0.eyes === "shut") for (const X of e) { px(hx0 + X, hy + 8, K.s); px(hx0 + X, hy + 9, K.K); if (!side) px(hx0 + X + (X < 8 ? -1 : 1), hy + 9, K.f); }
      if (W0.eyes === "glow") for (const X of e) { px(hx0 + X, hy + 8, L.eyes); px(hx0 + X, hy + 9, L.eyes); }
      if (W0.brow === "stern") { if (side) px(hx0 + 10, hy + 7, brow, 3, 1); else { px(hx0 + 4, hy + 6, brow); px(hx0 + 5, hy + 7, brow, 2, 1); px(hx0 + 9, hy + 7, brow, 2, 1); px(hx0 + 11, hy + 6, brow); } }
      if (W0.brow === "worry" && !side) { px(hx0 + 6, hy + 6, brow); px(hx0 + 5, hy + 7, brow); px(hx0 + 9, hy + 6, brow); px(hx0 + 10, hy + 7, brow); }
      if (W0.freckles && !side) for (const X of [4, 11]) { px(hx0 + X, hy + 10, K.x); }
      if (W0.scar) { px(hx0 + (side ? 11 : 10), hy + 6, "#a04840"); px(hx0 + (side ? 12 : 10), hy + 7, "#c87060"); px(hx0 + (side ? 12 : 11), hy + 9, "#a04840"); px(hx0 + (side ? 12 : 11), hy + 10, "#c87060"); }
      if (W0.lips && !side) px(hx0 + 7, hy + 11, "#a83850", 2, 1); if (!side && !L.beard && !W0.lips) px(hx0 + 7, hy + 11, K.f, 2, 1);
      if (W0.patch) { if (side) px(hx0 + 10, hy + 7, K.K, 3, 3); else { px(hx0 + 8, hy + 7, K.K, 3, 3); px(hx0 + 11, hy + 6, K.K); px(hx0 + 12, hy + 5, K.K); px(hx0 + 7, hy + 6, K.K); px(hx0 + 6, hy + 5, K.K); } }
      if (W0.blush && !side) for (const X of [4, 11]) px(hx0 + X, hy + 10, "#d87868");
    }
    if (L.beard) { const b = W0.beard === "long" ? CAST.beardLong : CAST.beardFull; if (!back) st(b, side ? hx0 + 5 : hx0 + 2, hy + 8, { edge: K.oH }); }
    if (W0.hair !== "none" && !["hood", "kettle", "cap", "bandana"].includes(W0.hat)) st(CAST.hair[W0.hair][v], hx0, hy - 1, { edge: K.oH });
    else if (W0.hair === "long" || W0.hair === "tail") st(CAST.hair[W0.hair][v].map((r, j) => j < 7 ? "" : W0.hat === "hood" ? "" : r), hx0, hy - 1, { edge: K.oH });
    if (W0.knot) st(CAST.topknot, hx0 + 5, hy - 3, { edge: K.oH });
    if (hat) { const lift = { sedge: -3, crown: -4, ranger: -3, goggles: 1, band: 0, cap: -2, kettle: -2, bandana: -1 }[W0.hat] ?? -1; st(hat[v], hx0, hdy + lift, { edge: W0.hat === "kettle" ? K.oM : W0.hat === "crown" ? "#58301c" : W0.hat === "band" ? "#584c58" : K.oQ }); }
  };
  const cloth = CAST.body[W0.body || "tee"], bodyAt = v => { st(cloth[v], bx - big, 12 + by, { edge: K.oT }); if (big) st(cloth[v], bx + 1, 12 + by, { edge: K.oT, from: 8 + bx }); };
  const scarf = v => { if (!W0.scarf) return; const e = K.oA;
    if (v === "side") { px(5 + bx, 12 + by, e, 8, 3); px(5 + bx, 12 + by, K.A, 7, 1); px(6 + bx, 13 + by, K.a, 6, 1); const f = Math.round((p.cl || 0) / 2); px(2 + bx + f, 13 + by, e, 4, 4); px(3 + bx + f, 13 + by, K.A, 3, 1); px(2 + bx + f, 14 + by, K.a, 3, 1); px(1 + bx + f, 15 + by, K.a, 3, 1); px(1 + bx + f, 16 + by, K.z, 2, 1); }
    else { px(3 + bx, 12 + by, e, 10, 3); px(4 + bx, 12 + by, K.A, 8, 1); px(3 + bx, 13 + by, K.A, 3, 1); px(6 + bx, 13 + by, K.a, 7, 1); px(5 + bx, 14 + by, K.z, 6, 1); const s = v === "back" ? 6 : 10; px(s + bx - 1, 14 + by, e, 4, 6 + (p.hy ? 1 : 0)); px(s + bx, 14 + by, K.A, 1, 5); px(s + bx + 1, 14 + by, K.a, 1, 5 + (p.hy ? 1 : 0)); } };
  if (side) {
    const leg = l => { if (!long) st(l[1] < 0 ? CAST.legS.slice(1) : CAST.legS, 5, 21, { lean: l[0], edge: K.oP }); };
    if (W0.item === "bow") st(CAST.item.bow, bx - 2, 11 + by, { edge: "#2a1a14" });
    st(armS, 7, 13 + by, { lean: p.fa || 0, edge: aE }); if (L.cloak) st(BD.cloakSide, bx - 1, 12 + by, { lean: p.cl || 0, edge: K.oC });
    leg(l1); leg(l2); bodyAt("side"); if (W0.apron) st(CAST.apron.side, bx + 8, 13 + by); if (W0.tabard) st(CAST.tabard.side, bx + 7, 13 + by);
    if (!p.front) spear(); if (W0.item === "shield") st(CAST.item.shield, bx + 8, 14 + by, { edge: K.oM });
    x = xH; head("side"); x = xO; if (W0.fur) st(CAST.fur.side, bx, 11 + by, { edge: "#40383c" }); scarf("side");
    if (["lantern", "staff"].includes(W0.item)) st(CAST.item[W0.item], bx + 11, 3 + by, { edge: "#2a1a14" });
    if (p.front) spear(); if (["wrench", "ladle", "shovel", "book"].includes(W0.item)) st(CAST.item[W0.item], bx + 9, 17 + by, { edge: "#241c20" }); if (W0.item === "rod") st(CAST.item.rod, bx + 9, 5 + by, { edge: "#2a1a14" });
    st(armS, 6 + bx, 13 + by, { lean: p.na || 0, edge: aE }); if (W0.shoulders) st(CAST.pauldron, 5 + bx, 11 + by, { edge: K.oM }); if (L.cloak && L.drape) st(BD.mantleSide, bx, 12 + by, { edge: K.oC }); if (L.cloak && L.drape) scarf("side");
    if (W0.item === "satchel") st(CAST.item.satchel, 3 + bx, 18 + by, { edge: "#40302c" }); if (W0.item === "sword") st(CAST.item.sword, bx + 1, 18 + by, { flip: true, edge: "#1c1c28" });
    if (W0.raven) st(CAST.raven, bx + 1, 5 + by - (p.hy ? 1 : 0), { flip: true, edge: "#0c0a14" });
  } else {
    const leg = (l, at, flip) => { if (!long) st(l[1] < 0 ? CAST.leg.slice(1) : CAST.leg, at, 21, { flip, edge: K.oP }); };
    if (!back && L.cloak) st(BD.cloakFront, 0, 13 + by, { edge: K.oC }); if (back) spear(); if (!back && W0.item === "bow") st(CAST.item.bow, bx + 9, 9 + by, { flip: true, edge: "#2a1a14" });
    leg(l1, 4 - big, false); leg(l2, 7 + big, true); if (!back && W0.item === "sword") st(CAST.item.sword, bx + 10, 17 + by, { edge: "#1c1c28" }); bodyAt(dir);
    if (!back && W0.apron) st(CAST.apron.front, bx + 3, 13 + by); if (!back && W0.tabard) st(CAST.tabard.front, bx + 3, 13 + by);
    st(armS, 1 - big + bx, 13 + by + (p.la || 0), { edge: aE }); st(armS, 11 + big + bx, 13 + by + (p.ra || 0), { flip: true, edge: aE });
    if (!back && L.cloak && L.drape) st(BD.mantle, bx, 12 + by, { edge: K.oC }); if (back && L.cloak) st(BD.cloakBack, bx, 12 + by, { edge: K.oC });
    if (back && W0.item === "bow") st(CAST.item.bow, bx + 4, 11 + by, { edge: "#2a1a14" });
    if (W0.shoulders) { st(CAST.pauldron, -1 - big + bx, 11 + by, { edge: K.oM }); st(CAST.pauldron, 11 + big + bx, 11 + by, { flip: true, edge: K.oM }); }
    x = xH; head(dir); x = xO; if (W0.fur) st(CAST.fur.front, bx, 11 + by, { edge: "#40383c" }); scarf(dir);
    x = xH; if (L.beard && !back && W0.beard === "long") st(CAST.beardLong, hx0 + 2, hy + 8, { edge: K.oH }); if (back && (W0.hair === "tail" || W0.hair === "long") && !["hood"].includes(W0.hat)) st(CAST.hair[W0.hair].back.map((r, j) => j < 9 ? "" : r), hx0, hy - 1, { edge: K.oH }); x = xO;
    if (!back) { spear(); if (L.weapon && p.sp) { const y = 17 + by + (p.la || 0); px(p.sp[0] - 1, y - 1, K.oG, 4, 4); px(p.sp[0], y, K.G, 2, 1); px(p.sp[0], y + 1, K.g, 2, 1); }
      const I = CAST.item[W0.item], r = p.ra || 0; if (["wrench", "ladle"].includes(W0.item)) { st(I, 12 + bx, 11 + by + r, { edge: "#241c20" }); px(13 + bx, 18 + by + r, K.S, 2, 2); } if (W0.item === "book") st(I, 9 + bx, 16 + by, { edge: "#40181c" }); if (W0.item === "satchel") { for (let i = 0; i < 8; i++) px(4 + i + bx, 13 + i + by - (i > 5 ? 1 : 0), "#5c4030"); st(I, 9 + bx, 19 + by, { edge: "#40302c" }); }
      if (W0.item === "shovel") st(I, 13 + bx, 14 + by, { edge: "#241c20" }); if (W0.item === "rod") st(I, 11 + bx, 4 + by + r, { edge: "#2a1a14" }); if (W0.item === "shield") st(I, 9 + bx, 14 + by + r, { edge: K.oM }); }
    if (["lantern", "staff"].includes(W0.item)) st(CAST.item[W0.item], back ? -2 + bx : 12 + bx, 3 + by, { edge: "#2a1a14", flip: back });
    if (W0.raven) st(CAST.raven, back ? -2 + bx : 9 + bx, 5 + by - (p.hy ? 1 : 0), { flip: !back, edge: "#0c0a14" });
  }
  for (const [a, b, w, h] of p.sw || []) px(a, b, "#ffffff", w, h);
  const c = document.createElement("canvas"); c.width = c.height = CW; const g = c.getContext("2d"), im = g.createImageData(CW, CW), out = new Uint32Array(im.data.buffer), put = (X, Y, v) => { if (v && X >= 0 && Y >= 0 && X < CW && Y < CW) out[Y * CW + X] = v; };
  const skip = [15 + by, 17 + by, 23, 27], grow = -skip.length, up = y => -skip.filter(d => d > y).length;         // rows left out (chest, waist, thigh, boot) so a full figure stands 24 high
  const body = q => { for (let y = -21; y < 40; y++) { if (skip.includes(y)) continue; const n = 1, dy = 13 + y - up(y); for (let k = 0; k < n; k++) for (let X = 0; X < CW; X++) put(X, dy + k, q.buf[(Y0 + y) * SW + X + 8]); } };
  const cut = side ? [3, 6, 8, 13] : [3, 5, 10, 12], rows = [2, 5, 9], ox = 16 + bx + (p.hx || 0), oy = 13 + by + (p.hy || 0) - grow;
  body(xU);
  for (let X = -16; X < 32; X++) { if (cut.includes(X)) continue; const dx = X + cut.filter(v => v > X).length - 2; for (let y = -14; y < 30; y++) if (!rows.includes(y)) put(ox + dx, oy + y + rows.filter(v => v > y).length, xH.buf[(Y0 + y) * SW + X0 + X]); }
  body(xO);
  // one light, high on the left: the far side falls away in two steps, and there is shade under the chin and any brim
  const brim = W0.hat && !["helm", "goggles", "crown", "band"].includes(W0.hat), d = im.data;
  for (let Y = 0; Y < CW; Y++) for (let X = 0; X < CW; X++) { const n = (Y * CW + X) * 4; if (!d[n + 3]) continue; let k = 1; if (X >= 25) k *= 0.87; if (X >= 28) k *= 0.85; if (Y >= 37) k *= 0.86; if (X > 16 && X < 31 && (Y === oy + 13 || Y === oy + 14)) k *= 0.76; if (brim && X > 17 && X < 30 && (Y === oy + 8 || Y === oy + 9)) k *= 0.8;
    if (k < 1) { d[n] = d[n] * k + 14 * (1 - k); d[n + 1] = d[n + 1] * k + 10 * (1 - k); d[n + 2] = d[n + 2] * k + 30 * (1 - k); } if (flash) for (let q = 0; q < 3; q++) d[n + q] += (255 - d[n + q]) * 0.75; }
  g.putImageData(im, 0, 0);
  return c;
};
const _lookColors = gbaLookColors;
gbaLookColors = function (L) {
  const K = _lookColors(L), W0 = L.who, v = (r, l, s) => vivid(r, l * 0.9, 1 + (s - 1) * 0.5);
  const hr = v(L.hair, Math.min(112, 34 + rgb(L.hair[1])[0] * 0.74), 1.45), hat = W0.hatRamp ? v(W0.hatRamp, 84, 1.4) : L.cloak ? v(L.cloak, 80, 1.6) : v(L.tunic, 84, 1.5), tu = v(L.tunic, 92, 1.6), ar = v(L.armor, 118, 1.35), pa = v(L.pants, 70, 1.45), cl = v(L.cloak || L.tunic, 78, 1.6), ac = v(L.accent || L.crest, 100, 1.35), cr = v(L.crest, 98, 1.35), gl = v(RAMP.leather, 84, 1.4), bo = v(RAMP.boots, 62, 1.5), sk = L.skin.map(h => rgb(h));
  const S1 = sk[0].map((q, i) => q * 1.02 + [8, 2, -2][i]), S2 = sk[0].map((q, i) => q * [0.92, 0.76, 0.68][i]), S3 = sk[0].map((q, i) => q * [0.74, 0.54, 0.5][i]), S4 = sk[0].map((q, i) => q * [0.4, 0.24, 0.26][i]);
  Object.assign(K, { H: hr[0], h: hr[1], i: hr[2], j: hr[3], 1: hr[0], 2: hr[1], 3: hr[2], S: hexOf(S1), s: hexOf(S2), f: hexOf(S3), x: hexOf(S4), K: "#16121c", E: W0.hat === "helm" ? L.eyes : L.who.player ? L.eyes : "#40507c", e: L.eyesDim, Q: hat[0], q: hat[1], v: hat[2], w: hat[3], T: tu[0], t: tu[1], u: tu[2], M: ar[0], m: ar[1], n: ar[2], P: pa[0], p: pa[1], 4: pa[2], C: cl[0], c: cl[1], d: cl[2], A: ac[0], a: ac[1], z: ac[2], R: cr[0], r: cr[2], G: gl[0], g: gl[2], B: bo[0], b: bo[2],
    N: "#e6e0d4", 0: "#a8a4ac", X: "#c03840", Y: "#e8c060", y: "#a87830", l: "#90e0dc", L: "#5a3a28", o: "#1c1622" });
  const worn = h => { const c = rgb(h), l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, t = l / 255; return hexOf(c.map((v, i) => (l + (v - l) * 0.66) * (1.07 - t * 0.24) + [3, 1, 0][i])); };
  for (const k in K) if (/^#[0-9a-f]{6}$/i.test(K[k]) && !"EeKo".includes(k)) K[k] = worn(K[k]);
  for (const [k, r] of [["oH", hr], ["oQ", hat], ["oT", tu], ["oM", ar], ["oP", pa], ["oC", cl], ["oA", ac], ["oR", cr], ["oG", gl]]) K[k] = edgeOf(worn(r[2]), 0.34);
  return K;
};
const _buildChar = buildChar;
buildChar = function (o) {
  const base = resolveLook, who = { hair: o.hairStyle || HAIR_BY_INDEX[o.hair || 0], hat: o.head === "hood" ? "hood" : o.head === "helm" ? "helm" : null, body: "soldier", scarf: !!(o.accent !== undefined || o.accentRamp) && !o.noAccent && o.head !== "helm", ...(o.who || { player: true }) };
  resolveLook = q => Object.assign(base(q), { who }); try { return _buildChar(o); } finally { resolveLook = base; }
};

// ---------------------------------------------------------------- who is who
const RM = {
  navy: ["#4c5c7c", "#34435e", "#222d42", "#141a28"], olive: ["#8c8c54", "#646838", "#444824", "#282c14"], red: ["#c04840", "#8c2c30", "#5c1c24", "#341018"], plum: ["#74547c", "#523a5c", "#36243e", "#221626"],
  cream: ["#e4d8bc", "#c0b090", "#8c7c60", "#5c4c3c"], black: ["#605c6c", "#3c3848", "#262430", "#16141c"], gold: ["#ecc868", "#b88c3c", "#7c5a24", "#483414"], teal: ["#58b0a4", "#34807c", "#205854", "#123834"], rust: ["#c47848", "#90502c", "#60341c", "#381c10"], straw: ["#dcc07c", "#b0924c", "#7c6430", "#4c3c1c"], snow: ["#f0f0f0", "#d0d0d8", "#9c9cac", "#68687c"], brown: ["#94704c", "#6c4c34", "#483020", "#2c1c14"],
};
const cast = (k, o) => { NPC_LOOKS[k] = o; };
cast("commander", { head: "bare", skin: 0, hair: 3, beard: true, tunic: RM.navy, pants: RM.black, accentRamp: RM.gold, noCloak: true, pauldron: false, weapon: null, who: { hat: "cap", hatRamp: RM.navy, body: "coat", patch: true, brow: "stern", hair: "crop" } });
cast("medic", { head: "bare", skin: 1, hair: 2, tunic: RM.teal, pants: RM.cream, noCloak: true, noAccent: true, pauldron: false, weapon: null, who: { hat: "band", body: "tee", apron: true, item: "satchel", hair: "long", blush: true, arms: "bare" } });
cast("quarter", { head: "bare", skin: 2, hair: 1, beard: true, tunic: RM.olive, pants: RM.brown, noCloak: true, noAccent: true, pauldron: false, weapon: null, who: { hat: "goggles", hair: "crop", body: "tee", big: true, arms: "bare", item: "book" } });
cast("scout", { head: "bare", skin: 0, hair: 4, cloakRamp: ["#7c9464", "#546c44", "#384a2e", "#202c1a"], armorRamp: RAMP.leather, tunic: RM.brown, pants: RM.olive, noAccent: true, drape: false, pauldron: false, weapon: null, who: { hat: "ranger", hatRamp: RM.olive, hair: "tail", body: "soldier", item: "bow", freckles: true } });
cast("rookie", { head: "bare", skin: 3, hair: 1, tunic: RM.navy, pants: RM.brown, armor: 0, noCloak: true, noAccent: true, pauldron: false, weapon: null, who: { hat: "kettle", hair: "crop", body: "tee", slip: true, brow: "worry" } });
cast("grunt", { head: "helm", armor: 2, cloak: 3, tunic: RM.black, pants: RM.black, accent: 0, drape: false, eyesHex: "#ff4a3a", crest: CHAR_OPTS.accent[0], who: { hat: "helm", body: "soldier", tabard: true, scarf: false } });
cast("officer", { head: "helm", armor: 1, cloak: 3, tunic: RM.black, pants: RM.black, accent: 0, drape: false, eyesHex: "#ff4a3a", crest: CHAR_OPTS.accent[1], who: { hat: "helm", horns: true, body: "coat", shoulders: true, item: "sword", scarf: false } , weapon: null });
cast("elite", { head: "helm", armorRamp: RM.gold, cloakRamp: RM.red, tunic: RM.red, pants: RM.black, accentRamp: RM.red, drape: false, eyesHex: "#ffb040", crest: CHAR_OPTS.accent[0], who: { hat: "helm", plume: true, body: "soldier", tabard: true, shoulders: true, big: true, item: "shield", scarf: false } });
cast("general", { head: "bare", skin: 0, hair: 3, beard: true, cloakRamp: RM.red, armor: 1, tunic: RM.red, pants: RM.black, noAccent: true, drape: false, who: { hair: "swept", body: "soldier", big: true, fur: true, shoulders: true, scar: true, brow: "stern", hat: null } });
cast("general2", { head: "bare", skin: 0, hairRamp: ["#584c80", "#382e58", "#241c3c", "#140e24"], tunic: RM.plum, accentRamp: RM.black, noCloak: true, pauldron: false, weapon: null, eyesHex: "#d8a0ff", who: { hair: "long", body: "robe", fur: false, raven: true, lips: true, brow: "stern", eyes: "glow", hat: null, scarf: false } });
cast("general3", { head: "bare", skin: 2, hairRamp: RM.snow, beard: true, tunic: RM.cream, accentRamp: RM.rust, noCloak: true, pauldron: false, weapon: null, who: { hair: "none", knot: true, beard: "long", eyes: "shut", body: "robe", item: "staff", hat: null, scarf: false } });
cast("hamon", { head: "bare", skin: 0, hairRamp: RM.black, cloakRamp: RM.red, tunic: RM.black, accentRamp: RM.gold, armorRamp: RM.gold, drape: false, weapon: null, eyesHex: "#ffc24a", who: { hair: "long", hat: "crown", body: "robe", fur: true, shoulders: true, big: true, eyes: "glow", brow: "stern", scarf: false } });
cast("rigger", { head: "bare", skin: 1, hair: 0, tunic: RM.rust, pants: RM.navy, accent: 2, noCloak: true, pauldron: false, weapon: null, who: { hat: "goggles", hair: "spiky", body: "tee", arms: "bare", item: "wrench", scarf: true } });
cast("keeper", { head: "bare", skin: 3, hairRamp: RM.snow, beard: true, tunic: RM.cream, accentRamp: RM.teal, noCloak: true, pauldron: false, weapon: null, who: { hat: "sedge", hatRamp: RM.straw, hair: "none", beard: "long", eyes: "shut", body: "robe", item: "lantern", scarf: false } });
// people who share a job do not share a face
const alt = (k, o, w = {}) => { const b = NPC_LOOKS[k]; return { ...b, ...o, who: { ...b.who, ...w } }; };
const VARIANTS = {
  recruitA: alt("rookie", { skin: 0, hair: 2, tunic: RM.olive }, { hat: "bandana", hatRamp: RM.olive, hair: "long", freckles: true, brow: null }), recruitB: alt("rookie", { skin: 2, hair: 1, tunic: RM.brown, accent: 1, noAccent: false }, { hat: null, hair: "swept", scarf: true, big: true, brow: "stern" }),
  rask: alt("grunt", { skin: 0 }, { hat: "helm", big: true, tabard: false, fur: true }), vel: alt("grunt", { head: "bare", skin: 3, hair: 2, accent: 1 }, { hat: null, hair: "long", brow: "stern", scarf: true, tabard: false }), vesk: alt("grunt", { head: "bare", skin: 1, hairRamp: RM.plum, cloakRamp: RM.navy }, { hat: "goggles", hair: "spiky", fur: true, brow: "stern" }), hesk: alt("grunt", { head: "bare", skin: 1, hair: 0, beard: true, cloakRamp: RM.black, weapon: null }, { hat: "kettle", hair: "crop", item: "lantern", brow: "worry" }),
  orderly: alt("rookie", { skin: 1, hair: 4, tunic: RM.cream }, { hat: "band", hair: "tail", item: "satchel", brow: null, freckles: true }), runner: alt("rookie", { skin: 0, hair: 4, accent: 0, noAccent: false }, { hat: null, hair: "spiky", scarf: true, brow: null, freckles: true }),
  adjutant: alt("scout", { skin: 0, hair: 4, noCloak: true, tunic: RM.navy }, { hat: "cap", hatRamp: RM.navy, hair: "tail", item: "book", freckles: false }), vet: alt("quarter", { skin: 0, hair: 3, tunic: RM.brown }, { hat: null, hair: "swept", patch: true, item: null, brow: "stern" }), recruit: alt("rookie", { skin: 2, hair: 0 }, {}),
  oda: alt("rookie", { skin: 3, hair: 1, tunic: RM.olive }, { hat: null, hair: "spiky", brow: null }), cook: alt("quarter", { skin: 1, hair: 4, tunic: RM.cream }, { hat: "bandana", hatRamp: RM.red, item: "ladle", apron: false, blush: true }), angler: alt("rookie", { skin: 0, hair: 2, tunic: RM.teal }, { hat: "sedge", hatRamp: RM.straw, item: "rod", slip: false, brow: null }), drillsgt: alt("officer", { skin: 2, hair: 1, beard: true, head: "bare", armor: 0, tunic: RM.olive, accentRamp: RM.gold }, { hat: "ranger", hatRamp: RM.brown, horns: false, shoulders: false, hair: "crop", brow: "stern" }),
  engineer: alt("rookie", { skin: 2, hair: 0, tunic: RM.rust }, { hat: "goggles", hair: "swept", item: "wrench", brow: null }), tracker: alt("scout", { skin: 2, hair: 1 }, { hat: "hood", hatRamp: RM.olive, hair: "long", freckles: false, brow: "stern" }), sapper: alt("rookie", { skin: 1, hair: 0, tunic: RM.brown }, { hat: "bandana", hatRamp: RM.navy, item: "shovel", scar: true }), digger: alt("rookie", { skin: 0, hair: 3, beard: true, tunic: RM.olive }, { hat: "kettle", item: "shovel", slip: false, brow: null }),
  medic2: alt("medic", { skin: 3, hair: 1 }, { hair: "crop" }), medic3: alt("medic", { skin: 0, hair: 4 }, { hair: "tail" }), medic4: alt("medic", { skin: 2, hair: 3, tunic: RM.navy }, { hat: "hood", hatRamp: RM.navy, hair: "swept", brow: "worry" }), quarter2: alt("quarter", { skin: 3, hair: 3 }, { hat: "bandana", hatRamp: RM.teal }), supply3: alt("quarter", { skin: 0, hair: 4 }, {}), supply4: alt("quarter", { skin: 1, hair: 0, beard: false }, { hair: "spiky" }),
  mara: alt("grunt", { head: "bare", skin: 1, hair: 4, accent: 4 }, { hat: "hood", hatRamp: RM.black, hair: "tail", brow: "stern", tabard: false, scarf: true }), pell: alt("grunt", { head: "bare", skin: 0, hair: 2, weapon: null }, { hat: "cap", hatRamp: RM.red, item: "sword", hair: "long" }), ora: alt("grunt", { head: "bare", skin: 3, hairRamp: RM.snow, accentRamp: RM.navy, cloakRamp: RM.navy }, { hat: null, hair: "tail", brow: "stern", scar: true }), rook: alt("grunt", { head: "bare", skin: 2, hair: 1, beard: true, accentRamp: RM.olive, cloakRamp: RM.olive }, { fur: true,  hat: "kettle", hair: "crop", brow: "stern" }), pike: alt("grunt", { accentRamp: RM.black }, { plume: true }), kord: alt("officer", { armor: 2 }, { fur: true }), cobb: alt("grunt", { head: "bare", skin: 0, hair: 4, beard: true }, { hat: "kettle", hair: "crop", big: true, shoulders: true, tabard: false, brow: "stern" }), dune: alt("grunt", { head: "bare", skin: 2, hair: 0, beard: true, accentRamp: RM.rust, armorRamp: RAMP.leather, tunic: RM.brown, cloakRamp: RM.brown }, { hat: "bandana", hatRamp: RM.rust, brow: "stern", scarf: true, tabard: false }), ilsk: alt("grunt", { cloakRamp: RM.navy, accent: 2 }, { fur: true }), tove: alt("grunt", { head: "bare", skin: 0, hair: 3 }, { hat: "hood", hatRamp: RM.navy, fur: true, tabard: true, hair: "swept", brow: "worry" }), fenn: alt("grunt", { armorRamp: RM.teal, accentRamp: RM.teal, cloakRamp: RM.teal }, {}), mire: alt("grunt", { head: "bare", skin: 1, hair: 1, accentRamp: RM.rust, cloakRamp: RM.brown }, { shoulders: true,  hat: null, hair: "spiky", scar: true, brow: "stern" }),
  brunt: alt("officer", { head: "bare", skin: 2, hair: 4, beard: true, tunic: RM.rust, accentRamp: RM.black }, { hat: null, hair: "none", horns: false, big: true, brow: "stern", scar: true, item: "shovel", body: "tee", arms: "bare" }), salt: alt("officer", { head: "bare", skin: 0, hairRamp: RM.teal, tunic: RM.teal, accentRamp: RM.gold }, { hat: "cap", hatRamp: RM.teal, hair: "long", horns: false, patch: true, shoulders: false }), hale: alt("officer", { head: "bare", skin: 0, hair: 2, tunic: RM.navy, cloakRamp: RM.navy }, { hat: null, hair: "swept", horns: false, fur: true, brow: "stern" }), orse: alt("officer", { armor: 2 }, { plume: true, horns: false }), venn: alt("officer", { armorRamp: RM.snow, cloakRamp: RM.navy, tunic: RM.navy }, { fur: true }), seth: alt("elite", { armorRamp: RM.black, crest: CHAR_OPTS.accent[4] }, { horns: true, plume: false }),
  fenwife: alt("keeper", { skin: 0, hair: 2, hairRamp: undefined, beard: false, tunic: RM.teal, accentRamp: RM.cream }, { hair: "long", eyes: null, blush: true }), pilgrim: alt("keeper", { skin: 1, hair: 0, hairRamp: undefined, beard: false, tunic: RM.brown }, { hat: "hood", hatRamp: RM.brown, hair: "swept", eyes: null, item: "staff" }), nenn: alt("keeper", { skin: 2, hairRamp: RM.snow, beard: false, tunic: RM.plum }, { hat: null, hair: "tail" }), bellring: alt("keeper", { skin: 0, tunic: RM.red, beard: true, hair: 3, hairRamp: undefined }, { hat: null, hair: "none", eyes: null, item: "staff" }),
};
const visOf = (id, look) => { const v = VARIANTS[id]; if (!v) return look; const k = look + "~" + id; if (!CHAR[k]) CHAR[k] = buildChar(v); return k; };
{ const _l = World.load; World.load = function (...a) { const r = _l.apply(this, a); for (const n of this.map.npcs) n.vis = visOf(n.id, n.look); return r; };
  const _f = World.frameFor; World.frameFor = function (o, look, t) { return _f.call(this, o, look !== "player" && o.vis || look, t); }; }
const trainerLook = tr => visOf(Object.keys(TRAINERS).find(k => TRAINERS[k] === tr), tr.look);
