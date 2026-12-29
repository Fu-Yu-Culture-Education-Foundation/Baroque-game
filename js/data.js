/* =====================================================================
   巴洛克音樂家挑戰 · Baroque Musician Challenge — 遊戲資料 Game data
   ---------------------------------------------------------------------
   要新增或修改曲目、作曲家、生日、作品，只需改這個檔案。
   To add or change melodies, composers, dates or works, edit only this file.

   MEL        每段旋律的 ABC 記譜（第一句）  ABC notation for each opening melody
   COMPOSERS  作曲家：中文名、英文名、生日、卒年、國家、作品
              作品若有 mel:'鍵名'，就會出現在「聽旋律猜曲名」
              A work with mel:'key' appears in Name That Melody
   EN         作曲家與作品的英文說明  English text for each composer and work
   ===================================================================== */
/* ---------------- DATA ---------------- */
const MEL={
 canon:`M:4/4\nL:1/4\nQ:1/4=72\nK:D\nf2 e2 | d2 c2 | B2 A2 | B2 c2 |]`,
 spring:`M:C\nL:1/8\nQ:1/4=100\nK:E\ne | gg gf/e/ b3 b/a/ | gg gf/e/ b3 b/a/ |]`,
 hallelujah:`M:4/4\nL:1/8\nQ:1/4=100\nK:D\nd3 A B A z2 |]`,
 toccata:`M:C\nL:1/16\nQ:1/4=66\nK:Dm\na/g/Ha5 z2 g/f/e/d/ ^c2 Hd4 |]`,
 jesu:`M:3/4\nL:1/8\nQ:1/4=60\nK:G\n(3zGA (3Bdc (3ced | (3dgf (3gdB (3GAB |]`,
 badinerie:`M:2/4\nL:1/16\nQ:1/4=92\nK:Bm\nB2dB F2BF | D2FD B,4 |]`,
 cello:`M:4/4\nL:1/16\nQ:1/4=72\nK:G clef=bass\nG,,D,B,A, B,D,B,D, G,,D,B,A, B,D,B,D, | G,,E,CB, CE,CE, G,,E,CB, CE,CE, |]`,
 invention:`M:4/4\nL:1/16\nQ:1/4=76\nK:C\nzCDE FDEC G2c2 B2c2 |]`
};
const COMPOSERS=[
 {id:'monteverdi',zh:'蒙台威爾第',en:'Claudio Monteverdi',born:'1567-05-15',died:1643,country:'義大利',note:'5/15 為受洗日，確切生日不明。',works:[{t:'歌劇《奧菲歐》',y:'1607'},{t:'《聖母晚禱》',y:'1610'},{t:'歌劇《波佩亞的加冕》',y:'1643'}]},
 {id:'lully',zh:'呂利',en:'Jean-Baptiste Lully',born:'1632-11-28',died:1687,country:'義大利出生，法國宮廷',works:[{t:'喜劇芭蕾《貴人迷》',y:'1670'},{t:'歌劇《阿爾米德》',y:'1686'}]},
 {id:'corelli',zh:'柯瑞里',en:'Arcangelo Corelli',born:'1653-02-17',died:1713,country:'義大利',works:[{t:'大協奏曲 Op.6 No.8《聖誕協奏曲》',y:'1714 出版'},{t:'小提琴奏鳴曲 Op.5（含〈福利亞〉）',y:'1700'}]},
 {id:'pachelbel',zh:'帕海貝爾',en:'Johann Pachelbel',born:'1653-09-01',died:1706,country:'德國',note:'9/1 為受洗日。',works:[{t:'D大調卡農',y:'約 1680–1706',mel:'canon'},{t:'管風琴曲集《阿波羅的六弦琴》',y:'1699'}]},
 {id:'purcell',zh:'普賽爾',en:'Henry Purcell',born:'1659-09-10',died:1695,country:'英國',note:'確切生日不明，9/10 是常見的推定日期。',works:[{t:'歌劇《狄朵與埃涅阿斯》',y:'約 1689'},{t:'《阿布德拉札》組曲（輪旋曲）',y:'1695'}]},
 {id:'couperin',zh:'庫普蘭',en:'François Couperin',born:'1668-11-10',died:1733,country:'法國',works:[{t:'大鍵琴曲〈神秘的屏障〉',y:'1717'},{t:'《大鍵琴演奏的藝術》',y:'1716'}]},
 {id:'albinoni',zh:'阿爾比諾尼',en:'Tomaso Albinoni',born:'1671-06-08',died:1751,country:'義大利',note:'常聽到的〈G小調慢板〉其實是 20 世紀學者 Giazotto 所作，不是阿爾比諾尼的作品。',works:[{t:'雙簧管協奏曲 Op.9 No.2',y:'1722'}]},
 {id:'vivaldi',zh:'韋瓦第',en:'Antonio Vivaldi',born:'1678-03-04',died:1741,country:'義大利（威尼斯）',works:[{t:'《四季》〈春〉第一樂章',y:'1725 出版',mel:'spring'},{t:'《榮耀頌》RV 589',y:'約 1715'},{t:'協奏曲集《和諧的靈感》Op.3',y:'1711'}]},
 {id:'telemann',zh:'泰勒曼',en:'Georg Philipp Telemann',born:'1681-03-14',died:1767,country:'德國',works:[{t:'《餐桌音樂》',y:'1733'},{t:'G大調中提琴協奏曲 TWV 51:G9',y:'約 1716–21'}]},
 {id:'rameau',zh:'拉摩',en:'Jean-Philippe Rameau',born:'1683-09-25',died:1764,country:'法國',note:'9/25 為受洗日。',works:[{t:'歌劇芭蕾《殷勤的印地安人》',y:'1735'},{t:'大鍵琴曲〈母雞〉',y:'1729'},{t:'《和聲學》（理論著作）',y:'1722'}]},
 {id:'handel',zh:'韓德爾',en:'George Frideric Handel',born:'1685-02-23',died:1759,country:'德國出生，定居英國',works:[{t:'神劇《彌賽亞》〈哈利路亞〉',y:'1741',mel:'hallelujah'},{t:'《水上音樂》',y:'1717'},{t:'《皇家煙火音樂》',y:'1749'}]},
 {id:'bach',zh:'巴赫',en:'Johann Sebastian Bach',born:'1685-03-21',died:1750,country:'德國',note:'3/21 是當時德國使用的儒略曆，換算成現行公曆是 3/31。',works:[
   {t:'D小調觸技曲與賦格 BWV 565',y:'約 1704（存疑）',mel:'toccata',note:'作者是否真為巴赫，學界仍有爭議。'},
   {t:'清唱劇 BWV 147〈耶穌，吾民仰望之喜悅〉',y:'1723',mel:'jesu'},
   {t:'B小調管弦樂組曲〈詼諧曲〉BWV 1067',y:'約 1738–39',mel:'badinerie'},
   {t:'無伴奏大提琴組曲第 1 號〈前奏曲〉',y:'約 1720',mel:'cello'},
   {t:'二聲部創意曲第 1 號 BWV 772',y:'1723',mel:'invention'},
   {t:'《布蘭登堡協奏曲》',y:'1721'},{t:'《馬太受難曲》',y:'1727'},{t:'《郭德堡變奏曲》',y:'1741'}]},
 {id:'dscarlatti',zh:'史卡拉第',en:'Domenico Scarlatti',born:'1685-10-26',died:1757,country:'義大利出生，後居西班牙',works:[{t:'555 首鍵盤奏鳴曲',y:'1738 起出版'},{t:'E大調奏鳴曲 K.380',y:'約 1750 年代'}]}
];

const EN={
 monteverdi:{ce:'Italy',ne:'15 May is his baptism date; his exact birthday is unknown.',w:["Opera <i>L'Orfeo</i>","<i>Vespers of 1610</i>","Opera <i>The Coronation of Poppea</i>"]},
 lully:{ce:'Born in Italy, served the French court',w:["Comédie-ballet <i>Le Bourgeois gentilhomme</i>","Opera <i>Armide</i>"]},
 corelli:{ce:'Italy',w:["Concerto grosso Op. 6 No. 8, “Christmas Concerto”","Violin Sonatas Op. 5 (incl. “La Folia”)"]},
 pachelbel:{ce:'Germany',ne:'1 September is his baptism date.',w:["Canon in D major","Organ collection <i>Hexachordum Apollinis</i>"]},
 purcell:{ce:'England',ne:'His exact birthday is unknown; 10 September is the commonly assumed date.',w:["Opera <i>Dido and Aeneas</i>","<i>Abdelazer</i> Suite (Rondeau)"]},
 couperin:{ce:'France',w:["Harpsichord piece <i>Les Barricades mystérieuses</i>","<i>L'Art de toucher le clavecin</i>"]},
 albinoni:{ce:'Italy',ne:'The famous “Adagio in G minor” was actually written by the 20th-century scholar Remo Giazotto, not by Albinoni.',w:["Oboe Concerto Op. 9 No. 2"]},
 vivaldi:{ce:'Italy (Venice)',w:["<i>The Four Seasons</i>: “Spring”, 1st movement","Gloria RV 589","Concertos <i>L'estro armonico</i> Op. 3"]},
 telemann:{ce:'Germany',w:["<i>Tafelmusik</i> (Table Music)","Viola Concerto in G major TWV 51:G9"]},
 rameau:{ce:'France',ne:'25 September is his baptism date.',w:["Opéra-ballet <i>Les Indes galantes</i>","Harpsichord piece <i>La Poule</i> (The Hen)","<i>Treatise on Harmony</i> (music theory)"]},
 handel:{ce:'Born in Germany, settled in England',w:["Oratorio <i>Messiah</i>: “Hallelujah” chorus","<i>Water Music</i>","<i>Music for the Royal Fireworks</i>"]},
 bach:{ce:'Germany',ne:'21 March is in the Julian calendar then used in Germany; in today’s Gregorian calendar it is 31 March.',
   w:["Toccata and Fugue in D minor BWV 565","Cantata BWV 147: “Jesu, Joy of Man’s Desiring”","Orchestral Suite No. 2 in B minor BWV 1067: “Badinerie”","Cello Suite No. 1: Prelude (BWV 1007)","Two-Part Invention No. 1 BWV 772","<i>Brandenburg Concertos</i>","<i>St Matthew Passion</i>","<i>Goldberg Variations</i>"],
   wn:{0:'Whether Bach really wrote it is still debated.'}},
 dscarlatti:{ce:'Born in Italy, later lived in Spain',w:["555 keyboard sonatas","Sonata in E major K. 380"]}
};
COMPOSERS.forEach(c=>{const e=EN[c.id]||{};c.ce=e.ce||'';c.ne=e.ne||'';c.works.forEach((w,i)=>{w.te=(e.w||[])[i]||'';w.ne=(e.wn||{})[i]||''})});
const yEn=y=>y.replace(/^約\s*/,'c. ').replace(/\s*年代$/,'s').replace('（存疑）',' (disputed)').replace(/^(\d{4}) 起出版$/,'publ. from $1').replace(/^(\d{4}) 出版$/,'publ. $1');
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmtDateEn=s=>{const [y,m,d]=s.split('-');return `${+d} ${MONTHS[+m-1]} ${y}`};
// bilingual helpers: Chinese line with its English underneath
const E=(zh,en)=>`${zh}<span class="en-sub">${en}</span>`;
const surname=en=>en.split(' ').slice(-1)[0];
