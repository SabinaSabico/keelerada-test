/** Hardcoded Õpilasele sample lessons (PoC). */

export type PupilSample = {
  id: '1' | '2'
  label: string
  classLevel?: string
  subject: string
  topic: string
  sourceText: string
}

export const PUPIL_SAMPLES: PupilSample[] = [
  {
    id: '1',
    label: 'Näidis 1',
    classLevel: '6',
    subject: 'Ajalugu',
    topic: 'Muinasaeg',
    /**
     * Full source text as provided by the teacher, including optional
     * inline gloss markers like `[mõiste: …]` (stripped for display).
     */
    sourceText: `Muinasaeg on väga pikk periood inimkonna ajaloos. See algas umbes 3,3 miljonit aastat tagasi, mil Aafrikas elav inimene hakkas tuld kasutama ja tööriistu valmistama. Aja jooksul muutusid tööriistad üha keerukamaks ning aitasid inimestel oma tegevusi tõhusamalt teha, näiteks hakati lihtsamaid elamuid ehitama ja põldu harima.

Muinasaja üks olulisemaid arenguid oli see, et inimesed hakkasid lisaks toidu korjamisele ja jahipidamisele tegelema põlluharimise ja karjakasvatusega. See võimaldas neil saada rohkem saaki ja tekitada suurema toiduvaru, kujunesid välja püsiasulad, mis viisid lõpuks tsivilisatsioonide tekkimiseni.

Muinasajal inimesed kirjutada ei osanud, seega puuduvad selle aja kohta kirjalikud allikad. Nende tegemistest saame teadmisi esemeliste allikate kaudu. Arheoloogid kaevavad maa seest kiht kihi haaval välja tuhandeid aastaid vanu inimeste tehtud ehitisi ja esemeid. Kui leitakse näiteks kivist tööriistu, on tegemist kiviaja leiukohaga, kui rauast tööriistu, on tegemist rauaaegsete leidudega. See tähendab, et leitud tööriistade materjali põhjal jagatakse muinasaeg kaheks perioodiks: kiviaeg ja metalliaeg.

Kiviaeg algas umbes 3,3 miljonit aastat tagasi ja lõppes pronksi kasutuselevõtuga umbes 3000 aastat eKr. Kiviajal valmistati tööriistu peamiselt kivist, aga ka luust, sarvest ja puidust. Kiviaeg on jagatud vanemaks, keskmiseks ja nooremaks kiviajaks, sest inimeste oskused ja teadmised arenesid selle pika aja jooksul märkimisväärselt.

Vanem kiviaeg oli alates esimeste kiviesemete valmistamisest umbes 3,3 miljonit aastat tagasi kuni viimase jääaja lõpuni umbes 12 000 aastat tagasi. Seega oli see pikim kiviaja periood. Vanemal kiviajal elasid varajaste inimeste liigid – osavinimene, püstine inimene, neandertallane ja lõpuks tarkinimene.

Üks tähtsamaid oskusi, mis eristab inimesi loomadest, on tööriistade valmistamine. Varaseid inimesi iseloomustabki kivitööriistade kasutamine. Esimesed tööriistad olid väga lihtsad – ränikivi ehk tulekivi küljest löödi teise kiviga teravaid kilde, mida sai lõikeriistana kasutada. Ränikivi tükk võis sobida ka kirveks. Ränikivikilluga sai loomanahkadelt näiteks rasva kaapida. Samuti töödelda tugevaid materjale, nagu luu, sarv ja puit, et meisterdada oda- ja nooleotsi. Luust tehti veel õngekonkse, harpuuniotsi[mõiste: Harpuun – viskeoda mere­loomade küttimiseks] ja õmblusnõelu.

Varasel kiviajal elatati end küttimise, koriluse ja kalapüügiga. Elati karjana kindlas piirkonnas, kus liiguti ja toitu otsiti. Selle aja inimesed hakkasid küttima suuri imetajaid, näiteks piisoneid, mammuteid, hirvi, kuid nad sõid ka putukaid, roomajaid, linde ja väiksemaid imetajaid. Külma ilma eest otsiti varju koopast või ehitati varjualune. Sel ajal õppis inimene loomanahkadest ka riideid valmistama ja näiteks jõe ületamiseks paati ehitama. Ilmselt kodustati ka koer vanemal kiviajal.

Vanimad teadaolevad inimeste matmispaigad, mida arheoloogid on leidnud, on umbes 100 000 aastat vanad. Arvatakse, et matmiskombestik tekkis siis, kui inimesed hakkasid ette kujutama inimese elu pärast surma. Tekkis mingit laadi usund, mis aitas maailmas toimuvat selgitada.`,
  },
  {
    id: '2',
    label: 'Näidis 2',
    subject: 'Meditsiin',
    topic: 'Tervis',
    sourceText: `Kuidas immuunsüsteem eristab ohtlikku kahjutust?

Immuunsüsteemi ülesanne ei ole lihtsalt võõrkehi hävitada, vaid eristada organismile ohtlikke struktuure nendest, mis on kahjutud või organismi enda omad. Selleks kasutavad immuunrakud erinevaid retseptoreid, mis tunnevad ära antigeene ja teatud molekulaarseid mustreid. Kui selline äratundmine toimub, võib vallanduda kaasasündinud immuunvastus, mille käigus aktiveeruvad näiteks makrofaagid, neutrofiilid ja muud põletikureaktsioonis osalevad rakud.

Oluline roll on antigeeni esitlemisel. Mõned immuunrakud töötlevad võõrast materjali ja eksponeerivad selle fragmente oma rakupinnal MHC-molekulide abil. T-lümfotsüüdid saavad neid komplekse kontrollida ning sobiva äratundmise korral aktiveeruda. Kui T-raku retseptor ei tunne kompleksi piisavalt täpselt ära või puuduvad vajalikud kostimulatoorsed signaalid, ei pruugi täielikku immuunvastust tekkida.

Aktiveerunud T-lümfotsüüdid võivad diferentseeruda erinevateks alarühmadeks. Tsütotoksilised T-rakud suudavad hävitada nakatunud või muutunud keharakke, abistavad T-rakud aga mõjutavad teiste immuunrakkude tegevust tsütokiinide kaudu. Tsütokiinid toimivad signaalmolekulidena ning võivad soodustada põletikku, rakkude paljunemist, migratsiooni või mõne teise immuunvastuse osa pärssimist. Seetõttu sõltub immuunvastuse tulemus suuresti sellest, millised tsütokiinid, retseptorid ja rakutüübid parajasti aktiveeruvad.

B-lümfotsüüdid osalevad humoraalses immuunvastuses. Pärast sobiva antigeeni äratundmist ja vajalike signaalide saamist võivad nad diferentseeruda plasmarakkudeks, mis toodavad antikehi. Antikehad seonduvad kindlate antigeenidega ja võivad neid neutraliseerida, märgistada fagotsütoosiks või aktiveerida komplemendisüsteemi. Komplemendisüsteem koosneb mitmest veres leiduvast valgust, mis aktiveeruvad järjestikuse kaskaadina ja võivad tugevdada põletikku või kahjustada mikroobi rakumembraani.

Immuunvastus peab olema samal ajal piisavalt tugev ja piisavalt kontrollitud. Kui tolerants organismi enda struktuuride suhtes häirub, võivad tekkida autoreaktiivsed lümfotsüüdid ning kujuneda autoimmuunne reaktsioon. Teisalt võib liiga nõrk või pärsitud immuunvastus võimaldada patogeenidel organismis paljuneda. Immuunsüsteemi regulatsioon sõltub seetõttu tasakaalust aktivatsiooni, inhibeerivate signaalide, rakusurma ja regulatoorsete T-rakkude vahel.

Pärast nakkuse taandumist ei kao kõik aktiveerunud lümfotsüüdid. Osa neist muutub mälurakkudeks, mis võimaldavad sama antigeeniga hiljem kiiremini reageerida. Sekundaarne immuunvastus võib seetõttu olla esmasest vastusest kiirem ja tugevam. Samas ei pruugi immuunmälu alati tagada täielikku kaitset, sest patogeenide antigeenne varieeruvus võib vähendada varem kujunenud antikehade ja retseptorite sobivust.`,
  },
]

export const DEFAULT_PUPIL_SAMPLE_ID = PUPIL_SAMPLES[0].id
