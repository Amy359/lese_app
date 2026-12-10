/* Texte und Fragen für Klasse 1 bis 5.
   Aufbau eines Eintrags:
     absaetze : der Text, ein Eintrag pro Absatz
     wahl     : [Frage, passende Antwort, andere Antwort, andere Antwort, Tipp]
     luecken  : [Satz aus dem Text mit {Lückenwort}, anderes Wort, anderes Wort, Tipp]
     ordnen   : [[Sätze in der passenden Reihenfolge], Tipp]
     stellen  : [Frage, Anfang des gesuchten Satzes im Text, Tipp]
   Die App mischt alles selbst und wählt pro Runde zufällig aus. */
window.TEXTE = window.TEXTE || [];
window.TEXTE.push(

/* ---------- Klasse 1 ---------- */
{
  id: "k1-ball", klasse: 1, art: "Geschichte", titel: "Der rote Ball", bild: "🔴",
  absaetze: [
    "Mia hat einen roten Ball. Der Ball rollt weg. Er rollt unter das Auto. Oh nein! Mia ist traurig.",
    "Da kommt Hund Bello. Er will helfen. Bello ist klein. Er kriecht unter das Auto. Er holt den Ball. Mia lacht. Danke, Bello!"
  ],
  wahl: [
    ["Was hat Mia?", "einen Ball", "ein Buch", "einen Hut", "Lies den ersten Satz."],
    ["Wie ist der Ball?", "rot", "blau", "gelb", "Lies den ersten Satz."],
    ["Wo ist der Ball?", "unter dem Auto", "oben auf dem Baum", "in dem Haus", "Der Ball rollt weg. Wohin?"],
    ["Wer ist Bello?", "ein Hund", "eine Katze", "ein Kind", "Schau in den zweiten Teil."],
    ["Wie ist Bello?", "klein", "groß", "alt", "Darum passt er unter das Auto."],
    ["Wer holt den Ball?", "Bello", "Mia", "Papa", "Wer kriecht unter das Auto?"],
    ["Was macht Mia am Ende?", "Sie lacht.", "Sie weint.", "Sie schläft.", "Lies das Ende."]
  ],
  luecken: [
    ["Mia hat einen roten {Ball}.", "Hut", "Stift", "Er kann rollen."],
    ["Er rollt unter das {Auto}.", "Bett", "Haus", "Es hat vier Räder."],
    ["Bello ist {klein}.", "groß", "rot", "Er passt unter das Auto."],
    ["Mia ist {traurig}.", "froh", "müde", "Der Ball ist weg."]
  ],
  ordnen: [
    [["Der Ball rollt weg.", "Bello kommt.", "Mia lacht."], "Was ist zuerst?"],
    [["Mia ist traurig.", "Bello holt den Ball.", "Mia sagt Danke."], "Was ist am Ende?"]
  ],
  stellen: [
    ["Wo steht, wie der Ball ist?", "Mia hat einen", "Suche das Wort: roten."],
    ["Wo steht, wie Mia sich fühlt, als der Ball weg ist?", "Mia ist traurig", "Suche im ersten Teil."],
    ["Wo steht, wer kommt?", "Da kommt", "Suche im zweiten Teil."],
    ["Wo steht, dass Bello den Ball holt?", "Er holt", "Suche das Wort: holt."]
  ]
},
{
  id: "k1-igel", klasse: 1, art: "Sachtext", titel: "Der Igel", bild: "🦔",
  absaetze: [
    "Der Igel hat viele Stacheln. Er ist am Tag müde. In der Nacht ist er wach. Dann sucht er Futter. Er frisst Käfer und Würmer.",
    "Hat er Angst? Dann rollt er sich ein. Nun ist er eine Kugel.",
    "Im Winter schläft der Igel. Er schläft in einem Haufen aus Laub."
  ],
  wahl: [
    ["Was hat der Igel?", "Stacheln", "Federn", "Flügel", "Lies den ersten Satz."],
    ["Wann ist der Igel wach?", "in der Nacht", "am Tag", "im Winter", "Am Tag ist er müde."],
    ["Was frisst der Igel?", "Käfer und Würmer", "Brot und Käse", "Gras und Heu", "Suche das Wort: frisst."],
    ["Was macht der Igel, wenn er Angst hat?", "Er rollt sich ein.", "Er fliegt schnell weg.", "Er singt ein Lied.", "Lies den Teil in der Mitte."],
    ["Was macht der Igel im Winter?", "Er schläft.", "Er badet.", "Er baut ein Nest im Baum.", "Lies das Ende."],
    ["Wo schläft der Igel im Winter?", "im Laub", "im Wasser", "auf dem Baum", "Lies den letzten Satz."]
  ],
  luecken: [
    ["Der Igel hat viele {Stacheln}.", "Beine", "Federn", "Sie sind spitz."],
    ["In der {Nacht} ist er wach.", "Schule", "Sonne", "Dann ist es dunkel."],
    ["Nun ist er eine {Kugel}.", "Blume", "Kiste", "Sie ist rund."],
    ["Im {Winter} schläft der Igel.", "Sommer", "Wasser", "Dann ist es kalt."]
  ],
  ordnen: [
    [["Der Igel hat Angst.", "Er rollt sich ein.", "Er ist eine Kugel."], "Womit fängt es an?"],
    [["Am Tag ist der Igel müde.", "In der Nacht wird er wach.", "Dann sucht er Futter."], "Zuerst kommt der Tag."]
  ],
  stellen: [
    ["Wo steht, was der Igel frisst?", "Er frisst", "Suche: Käfer."],
    ["Wo steht, wann der Igel wach ist?", "In der Nacht", "Suche: wach."],
    ["Wo steht, dass der Igel rund wie ein Ball ist?", "Nun ist er", "Suche: Kugel."],
    ["Wo steht, worin der Igel schläft?", "Er schläft in", "Suche: Laub."]
  ]
},

/* ---------- Klasse 2 ---------- */
{
  id: "k2-zahn", klasse: 2, art: "Geschichte", titel: "Der Wackelzahn", bild: "🍎",
  absaetze: [
    "Emil hat einen Wackelzahn. Er wackelt beim Essen. Er wackelt beim Singen. Aber er fällt nicht heraus.",
    "In der Pause beißt Emil in seinen Apfel. Knack! Plötzlich ist der Zahn weg. Emil sucht auf dem Boden. Seine Freundin Lina hilft ihm. Sie schauen unter die Bank und in das Gras. Nichts!",
    "Da lacht Lina laut. „Schau mal in deinen Apfel“, sagt sie. Dort steckt der kleine Zahn! Emil legt ihn in eine leere Dose. Am Abend zeigt er ihn stolz seinem Opa. „Ich habe auch eine Lücke“, sagt Opa und grinst."
  ],
  wahl: [
    ["Was wackelt bei Emil?", "ein Zahn", "ein Stuhl", "ein Tisch", "Lies den ersten Satz."],
    ["Was isst Emil in der Pause?", "einen Apfel", "ein Brot", "eine Banane", "Schau, worein er beißt."],
    ["Wer hilft Emil beim Suchen?", "Lina", "Opa", "die Lehrerin", "Es ist seine Freundin."],
    ["Wo finden die Kinder den Zahn?", "im Apfel", "im Gras", "unter der Bank", "Lina lacht und zeigt es Emil."],
    ["Wohin legt Emil den Zahn?", "in eine Dose", "in seine Tasche", "unter das Kissen", "Sie ist leer."],
    ["Wem zeigt Emil den Zahn am Abend?", "seinem Opa", "seiner Mama", "seinem Hund", "Lies das Ende."],
    ["Warum grinst Opa?", "Er hat auch eine Zahnlücke.", "Er mag Äpfel.", "Er hat die Dose versteckt.", "Lies, was Opa sagt."]
  ],
  luecken: [
    ["In der Pause beißt Emil in seinen {Apfel}.", "Finger", "Keks", "Es ist ein Obst."],
    ["Seine {Freundin} Lina hilft ihm.", "Katze", "Lehrerin", "Lina und Emil mögen sich."],
    ["Emil legt ihn in eine leere {Dose}.", "Tasse", "Flasche", "Das Wort fängt mit D an."],
    ["Am Abend zeigt er ihn {stolz} seinem Opa.", "müde", "traurig", "Emil freut sich über seinen Zahn."]
  ],
  ordnen: [
    [["Emil beißt in den Apfel.", "Der Zahn ist weg.", "Lina findet den Zahn.", "Opa sieht den Zahn."], "Zuerst ist Pause. Was kommt am Abend?"],
    [["Der Zahn wackelt.", "Emil sucht auf dem Boden.", "Emil legt den Zahn in die Dose."], "Am Anfang ist der Zahn noch in Emils Mund."]
  ],
  stellen: [
    ["Wo steht, dass der Zahn noch fest genug ist?", "Aber er fällt", "Schau in den ersten Teil."],
    ["Wo steht, an welchen zwei Orten die Kinder suchen?", "Sie schauen unter", "Suche: Bank."],
    ["Welcher Satz sagt, wo Lina den Zahn entdeckt hat?", "„Schau mal", "Lina sagt es zu Emil."],
    ["Wo steht, was Opa auch hat?", "„Ich habe auch", "Es ist der letzte Satz."]
  ]
},
{
  id: "k2-bienen", klasse: 2, art: "Sachtext", titel: "Fleißige Bienen", bild: "🐝",
  absaetze: [
    "Bienen leben zusammen in einem großen Volk. In jedem Volk gibt es eine Königin. Sie legt die Eier. Die anderen Bienen haben viele Aufgaben. Manche putzen den Stock. Manche füttern die Larven. So heißen die Babys der Bienen.",
    "Andere Bienen fliegen zu den Blüten. Dort saugen sie süßen Nektar. Daraus machen die Bienen Honig. Hat eine Biene viele Blüten gefunden? Dann tanzt sie im Stock. Der Tanz zeigt den anderen den Weg.",
    "Bienen helfen auch uns. Sie tragen Blütenstaub von Blüte zu Blüte. So können Äpfel und Kirschen wachsen."
  ],
  wahl: [
    ["Wer legt die Eier?", "die Königin", "die Larven", "alle Bienen", "Es gibt nur eine in jedem Volk."],
    ["Wie heißen die Babys der Bienen?", "Larven", "Küken", "Welpen", "Schau in den ersten Teil."],
    ["Was saugen Bienen aus den Blüten?", "Nektar", "Milch", "Regen", "Er ist süß."],
    ["Was machen Bienen aus Nektar?", "Honig", "Wasser", "Blätter", "Man kann es auf Brot essen."],
    ["Warum tanzt eine Biene?", "Sie zeigt den Weg zu den Blüten.", "Sie will die Königin wecken.", "Ihr ist im Stock sehr kalt.", "Was zeigt der Tanz den anderen?"],
    ["Was tragen Bienen von Blüte zu Blüte?", "Blütenstaub", "kleine Eier", "rote Kirschen", "Lies den letzten Teil."],
    ["Wie leben Bienen?", "in einem großen Volk", "immer ganz allein", "zu zweit in einem Nest", "Lies den ersten Satz."]
  ],
  luecken: [
    ["In jedem Volk gibt es eine {Königin}.", "Lehrerin", "Katze", "Sie legt die Eier."],
    ["Manche {putzen} den Stock.", "malen", "essen", "Dann ist er sauber."],
    ["Daraus machen die Bienen {Honig}.", "Käse", "Suppe", "Er ist süß und klebrig."],
    ["Der Tanz zeigt den anderen den {Weg}.", "Regen", "Stock", "So finden sie die Blüten."]
  ],
  ordnen: [
    [["Eine Biene findet viele Blüten.", "Sie tanzt im Stock.", "Die anderen kennen nun den Weg."], "Zuerst findet die Biene etwas."],
    [["Eine Biene fliegt zu einer Blüte.", "Sie saugt Nektar.", "Die Bienen machen Honig daraus."], "Der Honig kommt am Ende."]
  ],
  stellen: [
    ["Wo steht, was die Königin macht?", "Sie legt die Eier", "Suche: Eier."],
    ["Wo steht, wer den Stock sauber macht?", "Manche putzen", "Suche: putzen."],
    ["Wo steht, wozu der Tanz gut ist?", "Der Tanz zeigt", "Suche: Weg."],
    ["Wo steht, welches Obst durch die Bienen wächst?", "So können Äpfel", "Lies den letzten Teil."]
  ]
},

/* ---------- Klasse 3 ---------- */
{
  id: "k3-baumhaus", klasse: 3, art: "Geschichte", titel: "Das Rascheln im Baumhaus", bild: "🌙",
  absaetze: [
    "Am Samstag wollten Jonas und Elif im Baumhaus übernachten. Sie hatten Schlafsäcke, Kekse und eine Taschenlampe dabei. Als es dunkel wurde, erzählten sie sich Witze.",
    "Plötzlich raschelte es. Elif hielt die Luft an. „Hast du das gehört?“, flüsterte sie. Jonas nickte und zog den Schlafsack bis zur Nase. Da raschelte es schon wieder, diesmal ganz nah bei der Kekstüte.",
    "Elif nahm ihren ganzen Mut zusammen. Sie knipste die Taschenlampe an und leuchtete in die Ecke. Zwei schwarze Augen funkelten zurück. Eine kleine Maus saß auf der Tüte und hielt einen Kekskrümel in den Pfoten!",
    "Die Maus erschrak und huschte durch einen Spalt davon. Jonas und Elif mussten so lachen, dass das Baumhaus wackelte. Bevor sie einschliefen, legten sie ein paar Krümel vor den Spalt. „Für unseren Gast“, sagte Jonas. Am Morgen waren alle Krümel verschwunden."
  ],
  wahl: [
    ["Wo wollten die Kinder übernachten?", "im Baumhaus", "im Zelt am See", "bei Oma", "Lies den ersten Satz."],
    ["Was taten die Kinder, als es dunkel wurde?", "Sie erzählten sich Witze.", "Sie sangen laute Lieder.", "Sie lasen in einem Buch.", "Schau an das Ende des ersten Absatzes."],
    ["Wer hat die Taschenlampe angeknipst?", "Elif", "Jonas", "die Maus", "Wer nahm seinen ganzen Mut zusammen?"],
    ["Wer hat geraschelt?", "eine Maus", "ein Vogel", "der Wind", "Schau, wer auf der Tüte saß."],
    ["Was machte Jonas, als es raschelte?", "Er zog den Schlafsack hoch.", "Er rannte nach Hause.", "Er rief laut um Hilfe.", "Schau in den zweiten Absatz."],
    ["Wen meint Jonas mit „unserem Gast“?", "die Maus", "Elif", "seinen Bruder", "Für wen lagen die Krümel da?"],
    ["Warum waren die Krümel am Morgen wohl weg?", "Die Maus hat sie geholt.", "Es hat geregnet.", "Elif hat aufgeräumt.", "Das steht nicht genau im Text. Denk an den Gast!"]
  ],
  luecken: [
    ["Als es dunkel wurde, erzählten sie sich {Witze}.", "Zahlen", "Märchen", "Darüber kann man lachen."],
    ["Elif hielt die {Luft} an.", "Tür", "Uhr", "Das macht man, wenn man sich erschreckt."],
    ["Zwei schwarze {Augen} funkelten zurück.", "Knöpfe", "Sterne", "Damit kann man sehen."],
    ["Die Maus erschrak und huschte durch einen {Spalt} davon.", "Tunnel", "Garten", "Das ist eine schmale Öffnung."]
  ],
  ordnen: [
    [["Die Kinder erzählen sich Witze.", "Es raschelt bei der Kekstüte.", "Elif macht die Taschenlampe an.", "Die Maus läuft weg."], "Am Anfang ist alles noch ruhig."],
    [["Die Maus erschrickt.", "Die Kinder lachen laut.", "Sie legen Krümel hin.", "Am Morgen sind die Krümel weg."], "Lies den letzten Absatz."]
  ],
  stellen: [
    ["Wo steht, was die Kinder mitgenommen haben?", "Sie hatten Schlafsäcke", "Drei Dinge werden aufgezählt."],
    ["Wo merkst du, dass Jonas Angst hat?", "Jonas nickte", "Was macht er mit dem Schlafsack?"],
    ["Wo steht, dass Elif mutig ist?", "Elif nahm", "Suche: Mut."],
    ["Wo steht, wie sehr die Kinder lachten?", "Jonas und Elif mussten", "Sogar das Baumhaus merkt es."]
  ]
},
{
  id: "k3-regenwurm", klasse: 3, art: "Sachtext", titel: "Der Regenwurm", bild: "🪱",
  absaetze: [
    "Regenwürmer haben keine Augen, keine Ohren und keine Beine. Trotzdem finden sie sich unter der Erde gut zurecht. Mit ihrer Haut spüren sie, ob es hell oder dunkel ist. Auch atmen können sie nur durch die Haut. Deshalb muss sie immer feucht bleiben.",
    "Ein Regenwurm gräbt lange Gänge in den Boden. Durch diese Gänge gelangen Luft und Wasser zu den Wurzeln der Pflanzen. Nachts zieht der Wurm welke Blätter in die Erde und frisst sie, sobald sie weich sind. Sein Kot ist ein sehr guter Dünger. Darum freuen sich Gärtner über viele Regenwürmer.",
    "Wenn es stark regnet, kommen viele Würmer nach oben. Warum sie das tun, ist noch nicht ganz geklärt. Auf der Straße sind sie in Gefahr. Vögel können sie dort leicht entdecken, und in der Sonne trocknen sie aus. Wenn du einen Regenwurm findest, kannst du ihn vorsichtig ins Gras setzen."
  ],
  wahl: [
    ["Womit atmet ein Regenwurm?", "mit der Haut", "mit der Nase", "mit den Ohren", "Lies den ersten Absatz."],
    ["Was spürt der Regenwurm mit seiner Haut?", "ob es hell oder dunkel ist", "ob ein Vogel laut singt", "welche Farbe die Blätter haben", "Schau in den ersten Absatz."],
    ["Was frisst der Regenwurm?", "welke Blätter", "kleine Vögel", "frische Äpfel", "Er zieht sie nachts in die Erde."],
    ["Warum mögen Gärtner Regenwürmer?", "Ihr Kot ist guter Dünger.", "Sie singen schön.", "Sie vertreiben Vögel.", "Lies das Ende des zweiten Absatzes."],
    ["Wann kommen viele Würmer nach oben?", "wenn es stark regnet", "wenn es schneit", "wenn die Sonne scheint", "Lies den Anfang vom letzten Absatz."],
    ["Warum ist die Sonne gefährlich für den Wurm?", "Er trocknet aus.", "Er sieht nichts mehr.", "Er schläft ein.", "Seine Haut muss feucht bleiben."],
    ["Wie kannst du einem Regenwurm helfen?", "ihn ins Gras setzen", "ihn in die Sonne legen", "ihn mit Brot füttern", "Lies den letzten Satz."]
  ],
  luecken: [
    ["Deshalb muss sie immer {feucht} bleiben.", "trocken", "sauber", "Es geht um die Haut. Trocken wäre gefährlich."],
    ["Ein Regenwurm gräbt lange {Gänge} in den Boden.", "Zäune", "Häuser", "Luft und Wasser kommen hindurch."],
    ["Sein Kot ist ein sehr guter {Dünger}.", "Kleber", "Sand", "Er hilft Pflanzen beim Wachsen."],
    ["Auf der Straße sind sie in {Gefahr}.", "Ruhe", "Eile", "Dort sind Vögel und Sonne."]
  ],
  ordnen: [
    [["Der Wurm zieht ein Blatt in die Erde.", "Das Blatt wird weich.", "Der Wurm frisst das Blatt.", "Sein Kot düngt den Boden."], "Der Wurm frisst das Blatt erst, wenn es weich ist."],
    [["Es regnet stark.", "Ein Wurm kommt nach oben.", "Du findest ihn auf der Straße.", "Du setzt ihn ins Gras."], "Zuerst geht es um das Wetter."]
  ],
  stellen: [
    ["Wo steht, was dem Regenwurm fehlt?", "Regenwürmer haben keine", "Drei Körperteile werden genannt."],
    ["Wo steht, wie Wasser zu den Wurzeln kommt?", "Durch diese Gänge", "Suche: Wurzeln."],
    ["Wo steht, dass Forscher etwas noch nicht genau wissen?", "Warum sie das tun", "Suche: geklärt."],
    ["Wo steht, welche Gefahren es auf der Straße gibt?", "Vögel können", "Es sind zwei Gefahren in einem Satz."]
  ]
},

/* ---------- Klasse 4 ---------- */
{
  id: "k4-schluessel", klasse: 4, art: "Geschichte", titel: "Der Schlüssel im Buch", bild: "🗝️",
  absaetze: [
    "In der Schulbücherei roch es nach Staub und altem Papier. Nele suchte ein Buch über Piraten. Ganz hinten im Regal fand sie eines mit einem zerkratzten blauen Einband. Als sie es aufschlug, fiel etwas klirrend zu Boden: ein kleiner, rostiger Schlüssel.",
    "In dem Buch steckte auch ein Zettel. Darauf stand in krakeliger Schrift: „Wer mich findet, schaut unter die Treppe.“ Nele rannte sofort zu ihrem Freund Tarek. Gemeinsam krochen sie unter die alte Kellertreppe. Dort war es eng, und überall hingen Spinnweben.",
    "„Hier ist nichts“, brummte Tarek. Doch Nele tastete die Wand ab und fühlte eine kleine Holztür. Der Schlüssel passte! Mit einem Quietschen sprang die Tür auf. Dahinter stand eine Blechdose voller Murmeln, Fotos und Briefe.",
    "Auf dem obersten Brief stand: „Wir sind die Klasse 4a aus dem Jahr 1974. Bitte legt etwas von euch dazu und versteckt alles neu!“ Nele und Tarek sahen sich an. Am nächsten Tag brachte jedes Kind ihrer Klasse eine Kleinigkeit mit. Den Schlüssel steckten sie in ein anderes Buch. In welches, das verraten sie niemandem."
  ],
  wahl: [
    ["Was für ein Buch suchte Nele?", "eines über Piraten", "eines über Pferde", "eines über Planeten", "Lies den zweiten Satz."],
    ["Was fiel aus dem Buch?", "ein Schlüssel", "eine Murmel", "ein Foto", "Es klirrte."],
    ["Wohin schickte der Zettel die Kinder?", "unter die Treppe", "auf den Dachboden", "in den Schulgarten", "Lies, was auf dem Zettel steht."],
    ["Wer hat die kleine Holztür gefunden?", "Nele", "Tarek", "die Lehrerin", "Wer tastete die Wand ab?"],
    ["Wer hatte die Dose versteckt?", "eine frühere Klasse 4a", "Piraten aus dem Buch", "der Hausmeister der Schule", "Lies den obersten Brief."],
    ["Was sollten die Finder tun?", "etwas dazulegen und alles neu verstecken", "die Dose mit nach Hause nehmen und behalten", "die Briefe ins Museum bringen", "Lies die Bitte im Brief."],
    ["Warum steckten die Kinder den Schlüssel wieder in ein Buch?", "Damit ihn später andere finden.", "Weil er rostig war.", "Weil sie ihn loswerden wollten.", "Denk daran, wie Nele ihn gefunden hat."]
  ],
  luecken: [
    ["In der Schulbücherei roch es nach {Staub} und altem Papier.", "Kuchen", "Seife", "Den findet man auf alten Regalen."],
    ["Dort war es eng, und überall hingen {Spinnweben}.", "Lampen", "Mäntel", "Kleine Tiere mit acht Beinen machen sie."],
    ["Mit einem {Quietschen} sprang die Tür auf.", "Lachen", "Tritt", "Es ist ein Geräusch."],
    ["Dahinter stand eine {Blechdose} voller Murmeln, Fotos und Briefe.", "Vase", "Badewanne", "Sie ist aus Metall."]
  ],
  ordnen: [
    [["Nele findet ein altes Buch.", "Sie liest den Zettel.", "Sie kriecht mit Tarek unter die Treppe.", "Der Schlüssel öffnet eine Tür."], "Alles beginnt in der Bücherei."],
    [["Die Kinder öffnen die Holztür.", "Sie lesen den obersten Brief.", "Alle in der Klasse bringen etwas mit.", "Der Schlüssel kommt in ein anderes Buch."], "Lies den dritten und vierten Absatz."]
  ],
  stellen: [
    ["Wo erfährst du, wie das Buch aussah?", "Ganz hinten im Regal", "Suche eine Farbe."],
    ["Wo merkst du, dass Tarek nicht mehr an den Schatz glaubt?", "„Hier ist nichts", "Er brummt etwas."],
    ["Wo steht, wann die Dose versteckt wurde?", "Auf dem obersten Brief", "Suche eine Jahreszahl."],
    ["Wo steht, dass das neue Versteck geheim bleibt?", "In welches", "Es ist ganz am Ende."]
  ]
},
{
  id: "k4-vulkan", klasse: 4, art: "Sachtext", titel: "Wenn Berge Feuer spucken", bild: "🌋",
  absaetze: [
    "Unter unseren Füßen ist die Erde fest und kühl. Tief im Inneren ist sie jedoch so heiß, dass an manchen Stellen Gestein schmilzt. Dieses flüssige Gestein heißt Magma. Weil es leichter ist als das feste Gestein ringsum, steigt es langsam nach oben.",
    "Unter einem Vulkan sammelt sich das Magma in einer Kammer. Im Magma sind Gase enthalten, ähnlich wie die Kohlensäure im Sprudel. Wird der Druck zu groß, bricht der Vulkan aus. Sobald das Magma an die Oberfläche kommt, nennt man es Lava. Sie kann über 1000 Grad heiß sein.",
    "Nicht jeder Ausbruch ist gleich. Bei manchen Vulkanen fließt die Lava ruhig den Hang hinunter. Andere schleudern Asche und Steine hoch in die Luft.",
    "Trotz der Gefahr leben viele Menschen in der Nähe von Vulkanen. Vulkanische Asche macht den Boden nämlich mit der Zeit fruchtbar. Dort wachsen Obst und Gemüse besonders gut. Forscher beobachten gefährliche Vulkane genau. Sie messen zum Beispiel, ob der Boden bebt. So können sie die Menschen oft rechtzeitig warnen."
  ],
  wahl: [
    ["Wie heißt flüssiges Gestein unter der Erde?", "Magma", "Lava", "Asche", "Schau in den ersten Absatz."],
    ["Wann nennt man es Lava?", "wenn es an die Oberfläche kommt", "wenn es abgekühlt ist", "wenn es in der Kammer liegt", "Schau in den zweiten Absatz."],
    ["Warum steigt Magma nach oben?", "Es ist leichter als das Gestein ringsum.", "Es wird vom Regenwasser nach oben gehoben.", "Der Wind saugt es aus dem Berg.", "Suche das Wort „Weil“."],
    ["Womit werden die Gase im Magma verglichen?", "mit der Kohlensäure im Sprudel", "mit dem Dampf im heißen Kochtopf", "mit der Luft im Ballon", "Es geht um ein Getränk."],
    ["Warum leben Menschen trotz der Gefahr nahe an Vulkanen?", "Der Boden ist dort fruchtbar.", "Dort ist es auch im Winter warm.", "Dort regnet es fast nie.", "Lies den letzten Absatz."],
    ["Was messen Forscher zum Beispiel?", "ob der Boden bebt", "wie viel Obst wächst", "wie hoch die Bäume sind", "Lies die letzten Sätze."],
    ["Was passiert, wenn der Druck zu groß wird?", "Der Vulkan bricht aus.", "Der Vulkan wird kalt.", "Das Magma sinkt nach unten.", "Suche das Wort „Druck“."]
  ],
  luecken: [
    ["Unter einem Vulkan sammelt sich das Magma in einer {Kammer}.", "Flasche", "Wolke", "Das ist ein Hohlraum, fast wie ein Zimmer."],
    ["Wird der {Druck} zu groß, bricht der Vulkan aus.", "Schatten", "Baum", "Das kennst du von einer geschüttelten Sprudelflasche."],
    ["Andere schleudern {Asche} und Steine hoch in die Luft.", "Wasser", "Blätter", "Sie ist grau und fein."],
    ["Vulkanische Asche macht den Boden nämlich mit der Zeit {fruchtbar}.", "durchsichtig", "rutschig", "Pflanzen wachsen dort gut."]
  ],
  ordnen: [
    [["Tief in der Erde schmilzt Gestein.", "Das Magma steigt nach oben.", "Es sammelt sich in einer Kammer.", "Der Vulkan bricht aus."], "Es beginnt ganz unten."],
    [["Asche fällt auf das Land.", "Der Boden wird mit der Zeit fruchtbar.", "Obst und Gemüse wachsen gut."], "Was muss zuerst da sein?"]
  ],
  stellen: [
    ["Wo steht, wie heiß Lava werden kann?", "Sie kann über", "Suche eine Zahl."],
    ["Wo steht, dass manche Ausbrüche ruhig sind?", "Bei manchen Vulkanen", "Schau in den dritten Absatz."],
    ["Wo steht, was an der Oberfläche anders heißt?", "Sobald das Magma", "Suche: Oberfläche."],
    ["Wo steht, warum Forscher Vulkane beobachten?", "So können sie", "Was können sie dadurch tun?"]
  ]
},

/* ---------- Klasse 5 ---------- */
{
  id: "k5-koffer", klasse: 5, art: "Geschichte", titel: "Der vertauschte Koffer", bild: "🧳",
  absaetze: [
    "Als Malik im Ferienlager seinen Koffer öffnete, wusste er sofort, dass etwas nicht stimmte. Obenauf lag kein Fußballtrikot, sondern ein Paar silberner Tanzschuhe. Darunter fand er Notenhefte, eine Dose Bonbons und ein Foto von einem Hund mit nur einem Ohr.",
    "„Den habe ich am Bahnhof verwechselt“, stöhnte er. Beide Koffer mussten schwarz gewesen sein, mit demselben roten Band am Griff. Ein Name stand nirgends. Nur auf der Rückseite des Fotos las Malik: „Pirat, Sommer in Lindau“.",
    "Die Betreuerin wollte beim Fundbüro anrufen, doch dort war niemand mehr zu erreichen. Also musste Malik das Abendprogramm in geliehenen Gummistiefeln überstehen. Er ärgerte sich, bis er die Notenhefte genauer ansah. Auf der letzten Seite klebte ein Zettel mit einer Adresse: Musikcamp Seeblick. Das lag auf der anderen Seite des Sees!",
    "Am nächsten Morgen ruderte die Betreuerin mit ihm hinüber. Am Steg wartete bereits ein Mädchen in einem viel zu großen Fußballtrikot. „Ich bin Romy“, rief sie. „Dein Trikot hat mir Glück gebracht. Ich habe gestern barfuß getanzt und trotzdem keinen Schritt vergessen!“",
    "Sie tauschten die Koffer. Bevor Malik wieder ins Boot stieg, löste er das rote Band von seinem Griff und steckte es ein. So würde ihm das nicht noch einmal passieren. „Schade“, sagte Romy und lachte. „Sonst hätten wir uns nächstes Jahr wieder getroffen.“ Da schrieb Malik ihr seine Adresse auf die Bonbondose."
  ],
  wahl: [
    ["Woran merkte Malik, dass es nicht sein Koffer war?", "Es lagen Tanzschuhe darin.", "Der Koffer war leer.", "Der Griff war kaputt.", "Was lag obenauf?"],
    ["Warum konnte man die Koffer leicht verwechseln?", "Beide waren schwarz mit rotem Band.", "Beide trugen denselben Namen.", "Beide standen im Ferienlager.", "Lies den zweiten Absatz."],
    ["Wer ist Pirat wahrscheinlich?", "der Hund auf dem Foto", "Romys kleiner Bruder", "der Betreuer im Musikcamp", "Der Name steht auf der Rückseite eines Fotos."],
    ["Was brachte Malik auf die richtige Spur?", "ein Zettel im Notenheft", "ein Anruf beim Fundbüro", "ein Name am Koffer", "Was fand er auf der letzten Seite?"],
    ["Wie kamen Malik und die Betreuerin zum Musikcamp?", "mit dem Ruderboot", "mit dem Linienbus", "zu Fuß um den See", "Das Camp liegt auf der anderen Seite des Sees."],
    ["Warum tanzte Romy barfuß?", "Ihre Tanzschuhe waren in Maliks Lager.", "Sie hatte eine Wette gegen Malik verloren.", "Der Boden war vom Regen nass.", "Überlege, wo ihr Koffer war."],
    ["Was zeigt, dass Malik Romy wiedersehen möchte?", "Er schreibt ihr seine Adresse auf.", "Er behält heimlich ihren schwarzen Koffer.", "Er steckt das rote Band ein.", "Lies den letzten Satz."]
  ],
  luecken: [
    ["Obenauf lag kein Fußballtrikot, sondern ein Paar silberner {Tanzschuhe}.", "Löffel", "Ohrringe", "Sie gehören Romy und passen an die Füße."],
    ["Die Betreuerin wollte beim {Fundbüro} anrufen, doch dort war niemand mehr zu erreichen.", "Zahnarzt", "Schwimmbad", "Dort werden verlorene Sachen abgegeben."],
    ["Am nächsten Morgen {ruderte} die Betreuerin mit ihm hinüber.", "flog", "wanderte", "Zwischen den Lagern liegt ein See."],
    ["Bevor Malik wieder ins Boot stieg, löste er das rote {Band} von seinem Griff und steckte es ein.", "Schloss", "Rad", "Beide Koffer hatten eines."]
  ],
  ordnen: [
    [["Malik öffnet den Koffer.", "Er entdeckt die Adresse im Notenheft.", "Er fährt über den See.", "Er trifft Romy am Steg."], "Das Treffen kommt erst am nächsten Tag."],
    [["Die Koffer werden am Bahnhof vertauscht.", "Malik trägt geliehene Gummistiefel.", "Malik und Romy tauschen zurück.", "Malik schreibt seine Adresse auf."], "Eines davon geschah schon vor dem ersten Satz."]
  ],
  stellen: [
    ["Wo steht, wo die Koffer vertauscht wurden?", "„Den habe ich", "Malik stöhnt."],
    ["An welcher Stelle ändert sich Maliks Laune?", "Er ärgerte sich", "Suche das Wort „bis“."],
    ["Wo steht, dass Romy Maliks Sachen trägt?", "Am Steg wartete", "Es ist ihr viel zu groß."],
    ["Wo steht, warum Malik das Band abmacht?", "So würde ihm", "Der Grund steht gleich im Satz danach."]
  ]
},
{
  id: "k5-woelfe", klasse: 5, art: "Sachtext", titel: "Warum Wölfe heulen", bild: "🐺",
  absaetze: [
    "Ein lang gezogenes Heulen in der Nacht: In vielen Filmen bedeutet das Gefahr. In Wirklichkeit unterhalten sich Wölfe auf diese Weise. Mit dem Mond hat ihr Heulen nichts zu tun. Dass sie dabei den Kopf heben, hat einen einfachen Grund: So trägt der Ton weiter.",
    "Wölfe leben in Familien, die man Rudel nennt. Meistens besteht ein Rudel aus den Eltern und ihren Jungen aus den letzten zwei Jahren. Bei der Suche nach Beute verteilen sich die Tiere oft über ein großes Gebiet. Durch das Heulen finden sie wieder zusammen. Außerdem teilen sie fremden Wölfen mit: Dieses Revier ist besetzt! So lassen sich Kämpfe vermeiden.",
    "Wenn mehrere Wölfe gemeinsam heulen, beginnt jeder auf einer anderen Tonhöhe. Dadurch klingt das Rudel für Zuhörer größer, als es ist.",
    "In Deutschland waren Wölfe lange Zeit ausgerottet. Um das Jahr 2000 wurden in Sachsen erstmals wieder Welpen in freier Wildbahn geboren. Seitdem haben sich die Tiere in mehreren Bundesländern ausgebreitet. Nicht alle freuen sich darüber. Viele Schäfer sorgen sich um ihre Herden und schützen sie mit Elektrozäunen oder besonderen Hunden.",
    "Dem Menschen gehen Wölfe normalerweise aus dem Weg. Wer trotzdem einem begegnet, sollte nicht weglaufen, sondern ruhig stehen bleiben und sich langsam zurückziehen."
  ],
  wahl: [
    ["Warum heben Wölfe beim Heulen den Kopf?", "Der Ton trägt dann weiter.", "Sie schauen den Mond an.", "Sie können so besser atmen.", "Lies das Ende des ersten Absatzes."],
    ["Was ist ein Rudel?", "eine Wolfsfamilie", "ein Versteck", "ein Jagdgebiet", "Lies den Anfang des zweiten Absatzes."],
    ["Was sagt das Heulen fremden Wölfen?", "Dieses Revier ist besetzt.", "Hier gibt es viel Futter.", "Kommt zu uns.", "Suche das Ausrufezeichen."],
    ["Warum klingt ein Rudel oft größer, als es ist?", "Jeder Wolf beginnt auf einer anderen Tonhöhe.", "Die Wölfe stehen beim Heulen auf hohen Bergen.", "Die Wölfe laufen beim Heulen im Kreis.", "Lies den dritten Absatz."],
    ["Wo wurden um das Jahr 2000 wieder Wolfswelpen geboren?", "in Sachsen", "in Bayern", "in Hessen", "Lies den vierten Absatz."],
    ["Wie schützen Schäfer ihre Herden?", "mit Elektrozäunen und Hunden", "mit lauter Musik in der Nacht", "mit hellen Lampen", "Lies das Ende des vierten Absatzes."],
    ["Was sollte man tun, wenn man einem Wolf begegnet?", "ruhig bleiben und langsam zurückgehen", "schnell weglaufen und laut rufen", "ihm etwas Futter hinwerfen", "Lies den letzten Absatz."]
  ],
  luecken: [
    ["Mit dem {Mond} hat ihr Heulen nichts zu tun.", "Regen", "Hunger", "Viele Menschen glauben das, weil es in Filmen so aussieht."],
    ["Durch das Heulen {finden} sie wieder zusammen.", "schlafen", "fressen", "Vorher waren die Tiere weit verteilt."],
    ["So lassen sich {Kämpfe} vermeiden.", "Gewitter", "Geräusche", "Das könnte passieren, wenn fremde Wölfe ins Revier kommen."],
    ["In Deutschland waren Wölfe lange Zeit {ausgerottet}.", "verkleidet", "eingesperrt", "Es gab hier keine mehr."]
  ],
  ordnen: [
    [["In Deutschland gibt es keine Wölfe mehr.", "In Sachsen werden Welpen geboren.", "Die Wölfe breiten sich in mehreren Bundesländern aus."], "Lies den vierten Absatz."],
    [["Das Rudel verteilt sich auf Beutesuche.", "Ein Wolf heult.", "Die anderen hören ihn.", "Das Rudel findet wieder zusammen."], "Wozu dient das Heulen? Das Ergebnis kommt am Schluss."]
  ],
  stellen: [
    ["Wo steht, was das Heulen in Wirklichkeit ist?", "In Wirklichkeit", "Schau in den ersten Absatz."],
    ["Wo steht, wer zu einem Rudel gehört?", "Meistens besteht", "Suche: Eltern."],
    ["Wo steht, dass es auch Sorgen wegen der Wölfe gibt?", "Viele Schäfer", "Wer hat Angst um seine Tiere?"],
    ["Wo steht, dass Wölfe Menschen meiden?", "Dem Menschen gehen", "Schau in den letzten Absatz."]
  ]
}
);
