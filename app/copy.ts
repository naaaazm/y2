export const languages = [
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
] as const;

export type Lang = (typeof languages)[number]["code"];

export type ErrorKey = "invalid" | "page" | "unreadable";

export type FeatureIcon = "unlimited" | "simple" | "quality" | "fast" | "browser" | "devices";

type Copy = {
  language: string;
  menu: string;
  title: string;
  label: string;
  placeholder: string;
  check: string;
  checking: string;
  hint: string;
  terms: { text: string; link: string };
  errors: Record<ErrorKey, string>;
  cards: { facebook: string; shorts: string };
  length: string;
  size: string;
  format: string;
  save: string;
  saving: string;
  saved: string;
  blocked: string;
  open: string;
  aboutTitle: string;
  about: string[];
  stepsTitle: string;
  steps: string[];
  perksTitle: string;
  perks: string[];
  features: { icon: FeatureIcon; title: string; text: string }[];
  faq: { q: string; a: string }[];
  tipLabel: string;
  /** Three parts: the middle one is bold. */
  tip: [string, string, string];
  tipExample: string;
  tipNext: string;
};

export const copy: Record<Lang, Copy> = {
  en: {
    language: "Language",
    menu: "Menu",
    title: "Y2mate.in - Youtube Downloader",
    label: "Link to a video or audio file",
    placeholder: "Search or paste link here...",
    check: "Start",
    checking: "Checking…",
    hint: "Works with MP4, WebM, MOV, MP3, M4A, OGG and WAV links.",
    terms: { text: "By using our service you are accepting our", link: "Terms of Use" },
    errors: {
      invalid: "That is not a complete web address. It should start with https://",
      page: "That link opens a web page, not a media file. Use a link that ends in a format such as .mp4 or .mp3.",
      unreadable: "We could not read that file. It may have moved, need a login, or use a codec your browser cannot play.",
    },
    cards: { facebook: "Facebook Video Downloader", shorts: "Youtube Shorts Downloader" },
    length: "Length",
    size: "Picture",
    format: "Format",
    save: "Save file",
    saving: "Saving…",
    saved: "Saved. Look in your downloads folder.",
    blocked: "The host does not allow saving from here. Open the file, then save it from your browser menu.",
    open: "Open file",
    aboutTitle: "Download Video and Audio from YouTube",
    about: [
      "Y2mate.in is a Popular free YouTube video Downloader that allows users to easily convert and download videos from YouTube, Facebook, TikTok, Instagram, Dailymotion, Youku, etc in High quality easily and safely. Y2mate.in offers various video and audio formats such as MP4, MP3, M4V FLV, AVI, 3GP, WEBM, WMV, etc. Also you can freely and easily save videos from YouTube videos in 360p, 720p, 1080p, and even 4K quality without installing software or applications. No registration required. Y2mate.in works seamlessly on all browsers and devices such your computer, mobile, Tablet, and other Device. It's a simple and Easy YouTube Downloader.",
      "Also Our Y2mate.in provides a search engine that allows you to search your Mp3 audio files and download it in different MP3 bit rates including 64kbps, 128kbps, 192kbps, 256kbps and 320kbps. We use the latest technology to provide our users with the best and fast experience. Y2mate.in is a reliable, user-friendly and completely free online YouTube Downloader tool that makes it easy to convert and download YouTube videos in MP3 and MP4 formats.",
    ],
    stepsTitle: "How to Download YouTube Video using Y2mate.in",
    steps: [
      "Enter a keyword in the search box or paste the video link that you want to convert and download",
      "Press the \"Start\" button and converting process start",
      "Choose the Audio and Video format would you like to download then click on the Download button.",
    ],
    perksTitle: "Y2mate.in Advantage",
    perks: [
      "Convert and Download Absolutely free and Unlimited use As many as you want",
      "We use Latest Technology so you can",
      "No Need to register and login required",
      "We support All video and audio formats conversion",
      "You will not need to install third-party applications and software",
    ],
    features: [
      { icon: "unlimited", title: "Free Unlimited conversion", text: "Download YouTube videos for free using Y2mate.in and users can download unlimited YouTube videos. Enjoy the freedom to download as many videos as you want." },
      { icon: "simple", title: "Easy and User-Friendly Interface", text: "Y2mate.in features an attractive and easy-to-use interface that simplifies the process of downloading videos from YouTube. Simply copy and paste the YouTube video URL into the designated field to begin your download." },
      { icon: "quality", title: "High-Quality Downloads", text: "Our Y2mate.in platform supports multiple high-quality downloads, ensuring that users receive the same quality as YouTube. You can download YouTube videos in 720p, 1080p, and even up to 8K resolution." },
      { icon: "fast", title: "Very Fast Download", text: "Y2mate.in is the fastest downloader that quickly converts and downloads videos, so you don't have to wait long for your video download and without sacrificing quality." },
      { icon: "browser", title: "No Software Installation", text: "Y2mate.in operates entirely online, allowing you to use the service directly in your web browser without the need to install any software. Enjoy the convenience of downloading videos without the hassle of registration or log-ins." },
      { icon: "devices", title: "Compatible with all device", text: "Y2mate.in is a web-based YouTube downloader that works seamlessly on all devices, including smartphones, computers, and tablets. It also works seamlessly with all popular browsers such as Chrome, Firefox, Safari, Microsoft Edge, and Opera." },
    ],
    faq: [
      { q: "What is Y2mate.in?", a: "Y2mate.in is the leading YouTube video downloader that allows you to quickly download audio and video from YouTube free of cost. Also, users can easily convert YouTube to MP4, and MP3 files in the highest quality. You can save YouTube videos in 1080p, 2K, 4K, and up to 8K quality." },
      { q: "Is Y2mate.in Free to use?", a: "Yes, It's a completely free YouTube downloader. You are not required to pay to download videos and audio from YouTube." },
      { q: "What is the maximum number of videos and audio files that I can download?", a: "With Y2mate.in, you can download unlimited videos and audio files. There are no restrictions on how many videos or audio tracks users can download." },
      { q: "Y2mate.in supports which video/audio formats?", a: "Our YouTube Video Downloader offers a different type of video quality such as 360p, 720p, 1080p, 2K, and up to 4k resolution. and audio quality like 64kbps, 128kbps, 192kbps, 256kbps, and 320kbps." },
      { q: "Is YouTube Downloader supported with all devices?", a: "We support multiple devices such as Android, iOS, iPhone, Windows, macOS, and more. As well as You can open this tool in multiple browsers like Chrome, Safari, Microsoft Edge, Opera, Firefox, Vivaldi, Brave, and more!" },
      { q: "Is it safe to use Y2mate.in for downloading YouTube Videos?", a: "It is safe and secure to download videos and audio files with Y2mate.in. If users download content, they should always take precautions and comply with copyright laws." },
      { q: "Can I Download YouTube Videos without installing applications using Y2mate.in?", a: "Y2mate.in YouTube Downloader is a completely web-based application, you are not required to install any application or software to convert YouTube videos to MP3 and MP4 formats. You can access this tool on your browsers and download content instantly." },
      { q: "Is it necessary to register or create an account with Y2mate.in?", a: "It is not necessary to create an account or register with Y2mate.in to download videos or audio files. Users do not need to sign up for the service." },
      { q: "Does Y2mate.in support subtitles and captions for YouTube videos?", a: "In some YouTube videos may include embedded subtitles so using Y2mate.in, you can only download videos and audio from YouTube without including subtitles." },
    ],
    tipLabel: "Tip:",
    tip: ["Add the ", "“SOS”", " word before Youtube and click Enter button this is a faster way to download video and audio from youtube."],
    tipExample: "For Example: youtube.com/watch?v=8KvjkdhuLk => sosyoutube.com/watch?v=8KvjkdhuLK",
    tipNext: "Then Choose the Format you want to download and press the Download button",
  },
  de: {
    language: "Sprache",
    menu: "Menü",
    title: "Y2mate.in - Youtube Downloader",
    label: "Link zu einer Video- oder Audiodatei",
    placeholder: "Suchen oder Link hier einfügen...",
    check: "Start",
    checking: "Prüfe…",
    hint: "Für Links zu MP4, WebM, MOV, MP3, M4A, OGG und WAV.",
    terms: { text: "Mit der Nutzung unseres Dienstes akzeptierst du unsere", link: "Nutzungsbedingungen" },
    errors: {
      invalid: "Das ist keine vollständige Webadresse. Sie sollte mit https:// beginnen.",
      page: "Der Link führt zu einer Webseite, nicht zu einer Mediendatei. Er sollte zum Beispiel auf .mp4 oder .mp3 enden.",
      unreadable: "Die Datei ist nicht lesbar. Vielleicht wurde sie verschoben, braucht eine Anmeldung oder nutzt einen unbekannten Codec.",
    },
    cards: { facebook: "Facebook Video Downloader", shorts: "Youtube Shorts Downloader" },
    length: "Länge",
    size: "Bild",
    format: "Format",
    save: "Datei speichern",
    saving: "Wird gespeichert…",
    saved: "Gespeichert. Schau in deinen Download-Ordner.",
    blocked: "Der Anbieter erlaubt das Speichern von hier nicht. Öffne die Datei und speichere sie über das Browsermenü.",
    open: "Datei öffnen",
    aboutTitle: "Video und Audio von YouTube herunterladen",
    about: [
      "Y2mate.in ist ein kostenloser YouTube-Downloader, mit dem du Videos von YouTube, Facebook, TikTok, Instagram, Dailymotion, Youku und weiteren Seiten einfach, sicher und in hoher Qualität umwandelst und speicherst. Zur Wahl stehen viele Video- und Audioformate, darunter MP4, MP3, M4V, FLV, AVI, 3GP, WEBM und WMV. YouTube-Videos gibt es in 360p, 720p, 1080p und sogar 4K, ganz ohne Software, App oder Anmeldung. Y2mate.in läuft in jedem aktuellen Browser auf Computer, Handy und Tablet.",
      "Y2mate.in hat außerdem eine eingebaute Suche für MP3-Dateien, die du mit 64, 128, 192, 256 oder 320 kbps herunterladen kannst. Wir halten unsere Technik aktuell, damit alles schnell und reibungslos läuft. Y2mate.in ist ein zuverlässiges, einfaches und völlig kostenloses Online-Werkzeug, das YouTube-Videos in MP3 und MP4 umwandelt.",
    ],
    stepsTitle: "YouTube-Videos mit Y2mate.in herunterladen",
    steps: [
      "Gib einen Suchbegriff ein oder füge den Link des gewünschten Videos ein",
      "Klicke auf „Start“, um die Umwandlung zu beginnen",
      "Wähle das gewünschte Video- oder Audioformat und klicke dann auf „Herunterladen“.",
    ],
    perksTitle: "Vorteile von Y2mate.in",
    perks: [
      "Kostenlos umwandeln und herunterladen, so oft du willst",
      "Immer aktuell und schnell",
      "Kein Konto, keine Anmeldung",
      "Für alle gängigen Video- und Audioformate",
      "Keine zusätzlichen Apps oder Programme nötig",
    ],
    features: [
      { icon: "unlimited", title: "Kostenlos und unbegrenzt", text: "Speichere YouTube-Videos kostenlos und ohne Tageslimit. Komm zurück, wann du willst, und lade so viele Lieblingsvideos herunter, wie du möchtest." },
      { icon: "simple", title: "Einfache, benutzerfreundliche Oberfläche", text: "Die klare, schlichte Oberfläche macht das Speichern von YouTube-Videos leicht. Kopiere die Adresse des Videos, füge sie oben in das Feld ein, und dein Download kann beginnen." },
      { icon: "quality", title: "Downloads in hoher Qualität", text: "Wähle die passende Qualität und behalte das Bild so scharf wie auf YouTube. Videos lassen sich in 720p, 1080p und bis zu 8K speichern, sofern verfügbar." },
      { icon: "fast", title: "Sehr schneller Download", text: "Umwandlung und Download dauern nur kurz, sodass dein Video im Nu auf deinem Gerät ist, ohne Abstriche bei Bild oder Ton." },
      { icon: "browser", title: "Keine Softwareinstallation", text: "Alles geschieht auf dieser Seite: kein Programm zum Einrichten, nichts zu aktualisieren. Öffne sie im Browser, füge einen Link ein und speichere dein Video, ganz ohne Konto und Passwort." },
      { icon: "devices", title: "Mit allen Geräten kompatibel", text: "Da alles im Web läuft, kannst du jedes Gerät nutzen: Handy, Tablet, Laptop oder Desktop-Computer. Auch alle großen Browser eignen sich, also Chrome, Firefox, Safari, Microsoft Edge und Opera." },
    ],
    faq: [
      { q: "Was ist Y2mate.in?", a: "Ein Online-Werkzeug, mit dem du Video und Audio von YouTube kostenlos speicherst. Füge einen Link ein, und das Video wird zur MP4-Datei oder, wenn du nur den Ton möchtest, zur MP3. Auch die Qualität wählst du selbst: 1080p, 2K, 4K oder bis zu 8K, sofern das Video so hochgeladen wurde." },
      { q: "Ist Y2mate.in kostenlos?", a: "Ja. Alle Funktionen sind kostenlos, für Video und Audio, und du wirst nie um eine Zahlung gebeten." },
      { q: "Wie viele Videos und Audiodateien kann ich höchstens herunterladen?", a: "Es gibt keine Obergrenze. Ob eine Datei oder hundert: Wir zählen nicht mit und bremsen oder sperren dich auch nicht ab einer bestimmten Anzahl." },
      { q: "Welche Video- und Audioformate unterstützt Y2mate.in?", a: "Videos gibt es in mehreren Größen, von 360p über 720p, 1080p und 2K bis 4K. Bei Audio wählst du die passende Bitrate: 64, 128, 192, 256 oder 320 kbps." },
      { q: "Funktioniert der YouTube-Downloader auf allen Geräten?", a: "Ja. Er läuft auf Android-Handys, iPhones und iPads sowie auf Computern mit Windows und macOS. Du brauchst nur einen aktuellen Browser wie Chrome, Safari, Microsoft Edge, Opera, Firefox, Vivaldi oder Brave." },
      { q: "Läuft mein Link über euren Server?", a: "Nein. Dein Browser spricht direkt mit dem Anbieter, wir sehen weder Link noch Datei." },
      { q: "Warum steht da „Datei öffnen“ statt „Datei speichern“?", a: "Manche Anbieter lassen nur ihre eigene Seite die Datei lesen. Öffne sie in einem neuen Tab und speichere sie über das Browsermenü oder per Rechtsklick." },
      { q: "Brauche ich ein Konto?", a: "Nein. Keine Registrierung, keine Anmeldung." },
      { q: "Was darf ich speichern?", a: "Eigene Werke, frei lizenzierte Medien und alles, was der Inhaber zum Download freigibt." },
    ],
    tipLabel: "Tipp:",
    tip: ["Drücke direkt nach dem Einfügen des Links die Taste ", "„Enter“", ", dann brauchst du den Start-Knopf nicht. So prüfst du deine Datei schneller."],
    tipExample: "Zum Beispiel: ins Feld klicken => Strg + V => Enter",
    tipNext: "Sieh dir dann die Vorschau an und drücke „Datei speichern“",
  },
  es: {
    language: "Idioma",
    menu: "Menú",
    title: "Y2mate.in - Descargador de Youtube",
    label: "Enlace a un archivo de vídeo o audio",
    placeholder: "Busca o pega el enlace aquí...",
    check: "Iniciar",
    checking: "Revisando…",
    hint: "Funciona con enlaces MP4, WebM, MOV, MP3, M4A, OGG y WAV.",
    terms: { text: "Al usar nuestro servicio aceptas nuestros", link: "Términos de uso" },
    errors: {
      invalid: "No es una dirección web completa. Debe empezar por https://",
      page: "Ese enlace abre una página web, no un archivo. Usa uno que termine en .mp4, .mp3 u otro formato.",
      unreadable: "No pudimos leer el archivo. Quizá se movió, requiere iniciar sesión o usa un códec no compatible.",
    },
    cards: { facebook: "Descargador de vídeos de Facebook", shorts: "Descargador de Youtube Shorts" },
    length: "Duración",
    size: "Imagen",
    format: "Formato",
    save: "Guardar archivo",
    saving: "Guardando…",
    saved: "Guardado. Mira en tu carpeta de descargas.",
    blocked: "El servidor no permite guardar desde aquí. Abre el archivo y guárdalo desde el menú del navegador.",
    open: "Abrir archivo",
    aboutTitle: "Descarga vídeo y audio de YouTube",
    about: [
      "Y2mate.in es un descargador de YouTube gratuito con el que puedes convertir y guardar vídeos de YouTube, Facebook, TikTok, Instagram, Dailymotion, Youku y otros sitios de forma sencilla, segura y en alta calidad. Elige entre muchos formatos de vídeo y audio, como MP4, MP3, M4V, FLV, AVI, 3GP, WEBM y WMV. Guarda vídeos de YouTube en 360p, 720p, 1080p e incluso 4K sin instalar programas ni registrarte. Y2mate.in funciona en cualquier navegador actual, en el ordenador, el móvil o la tableta.",
      "Y2mate.in también incluye un buscador para encontrar audio MP3 y descargarlo a 64, 128, 192, 256 o 320 kbps. Mantenemos nuestra tecnología al día para que todo sea rápido y fluido. Y2mate.in es una herramienta en línea fiable, fácil de usar y totalmente gratuita para convertir vídeos de YouTube en archivos MP3 y MP4.",
    ],
    stepsTitle: "Cómo descargar vídeos de YouTube con Y2mate.in",
    steps: [
      "Escribe una palabra clave en el buscador o pega el enlace del vídeo que quieras descargar",
      "Pulsa «Iniciar» para comenzar la conversión",
      "Elige el formato de vídeo o audio que prefieras y haz clic en el botón de descarga.",
    ],
    perksTitle: "Ventajas de Y2mate.in",
    perks: [
      "Convierte y descarga gratis, tantas veces como quieras",
      "Siempre actualizado y rápido",
      "Sin cuenta ni inicio de sesión",
      "Compatible con los formatos de vídeo y audio habituales",
      "Sin instalar aplicaciones ni programas adicionales",
    ],
    features: [
      { icon: "unlimited", title: "Conversión gratis e ilimitada", text: "Guarda vídeos de YouTube sin pagar nada y sin tope diario. Vuelve cuando quieras y descarga tantos de tus vídeos favoritos como te apetezca." },
      { icon: "simple", title: "Interfaz fácil e intuitiva", text: "El diseño limpio y sencillo hace que guardar vídeos de YouTube sea muy cómodo. Copia la dirección del vídeo, pégala en la casilla de arriba y tu descarga estará lista para empezar." },
      { icon: "quality", title: "Descargas de alta calidad", text: "Elige la calidad que prefieras y conserva la imagen tan nítida como en YouTube. Los vídeos se pueden guardar en 720p, 1080p y hasta en 8K cuando esté disponible." },
      { icon: "fast", title: "Descarga muy rápida", text: "La conversión y la descarga tardan muy poco, así que tendrás el vídeo en tu dispositivo enseguida, sin perder calidad de imagen ni de sonido." },
      { icon: "browser", title: "Sin instalar programas", text: "Todo ocurre en esta página: no hay programas que instalar ni que actualizar. Ábrela en tu navegador, pega un enlace y guarda tu vídeo, sin crear una cuenta ni recordar contraseñas." },
      { icon: "devices", title: "Compatible con todos los dispositivos", text: "Como funciona en la web, puedes usarlo en lo que tengas a mano: móvil, tableta, portátil u ordenador de mesa. También va bien en los principales navegadores: Chrome, Firefox, Safari, Microsoft Edge y Opera." },
    ],
    faq: [
      { q: "¿Qué es Y2mate.in?", a: "Es una herramienta en línea para guardar vídeo y audio de YouTube sin pagar. Pega un enlace y convierte el vídeo en un archivo MP4, o en MP3 si solo quieres el sonido. También eliges la calidad: 1080p, 2K, 4K o hasta 8K si el vídeo se subió así." },
      { q: "¿Y2mate.in es gratis?", a: "Sí. Todas las funciones son gratuitas, para vídeo y para audio, y nunca te pediremos un pago." },
      { q: "¿Cuántos vídeos y audios puedo descargar como máximo?", a: "No hay máximo. Descarga un archivo o cien: no los contamos, y tampoco te frenamos ni te bloqueamos a partir de cierta cantidad." },
      { q: "¿Qué formatos de vídeo y audio admite Y2mate.in?", a: "El vídeo se puede guardar en varios tamaños, desde 360p, pasando por 720p, 1080p y 2K, hasta 4K. En audio eliges la tasa de bits: 64, 128, 192, 256 o 320 kbps." },
      { q: "¿El descargador de YouTube funciona en todos los dispositivos?", a: "Sí. Funciona en móviles Android, iPhone y iPad, y en ordenadores con Windows y macOS. Solo necesitas un navegador actualizado, como Chrome, Safari, Microsoft Edge, Opera, Firefox, Vivaldi o Brave." },
      { q: "¿Mi enlace pasa por vuestro servidor?", a: "No. Tu navegador habla directamente con el servidor del archivo; nosotros no vemos ni el enlace ni el archivo." },
      { q: "¿Por qué veo «Abrir archivo» en vez de «Guardar archivo»?", a: "Algunos servidores solo dejan leer el archivo a su propia web. Ábrelo en otra pestaña y guárdalo desde el menú del navegador o con el botón derecho." },
      { q: "¿Necesito una cuenta?", a: "No. Ni registro ni inicio de sesión." },
      { q: "¿Qué puedo guardar?", a: "Tu propio trabajo, contenido con licencia abierta y lo que su dueño permita descargar." },
    ],
    tipLabel: "Consejo:",
    tip: ["Pulsa la tecla ", "«Intro»", " justo después de pegar el enlace y no tendrás que usar el botón Iniciar. Es una forma más rápida de revisar tu archivo."],
    tipExample: "Por ejemplo: haz clic en la casilla => Ctrl + V => Intro",
    tipNext: "Después mira la vista previa y pulsa «Guardar archivo»",
  },
  fr: {
    language: "Langue",
    menu: "Menu",
    title: "Y2mate.in - Téléchargeur Youtube",
    label: "Lien vers un fichier vidéo ou audio",
    placeholder: "Recherchez ou collez le lien ici...",
    check: "Démarrer",
    checking: "Vérification…",
    hint: "Compatible avec les liens MP4, WebM, MOV, MP3, M4A, OGG et WAV.",
    terms: { text: "En utilisant notre service, vous acceptez nos", link: "Conditions d’utilisation" },
    errors: {
      invalid: "Cette adresse web est incomplète. Elle doit commencer par https://",
      page: "Ce lien ouvre une page web, pas un fichier. Utilisez un lien qui finit par .mp4, .mp3 ou un autre format.",
      unreadable: "Fichier illisible. Il a peut-être été déplacé, exige une connexion ou utilise un codec non pris en charge.",
    },
    cards: { facebook: "Téléchargeur de vidéos Facebook", shorts: "Téléchargeur Youtube Shorts" },
    length: "Durée",
    size: "Image",
    format: "Format",
    save: "Enregistrer",
    saving: "Enregistrement…",
    saved: "Enregistré. Regardez dans vos téléchargements.",
    blocked: "L’hébergeur ne permet pas l’enregistrement d’ici. Ouvrez le fichier, puis enregistrez-le depuis le menu du navigateur.",
    open: "Ouvrir le fichier",
    aboutTitle: "Téléchargez vidéo et audio depuis YouTube",
    about: [
      "Y2mate.in est un téléchargeur YouTube gratuit qui permet de convertir et d’enregistrer simplement des vidéos de YouTube, Facebook, TikTok, Instagram, Dailymotion, Youku et d’autres sites, en toute sécurité et en haute qualité. Choisissez parmi de nombreux formats vidéo et audio : MP4, MP3, M4V, FLV, AVI, 3GP, WEBM, WMV. Gardez les vidéos YouTube en 360p, 720p, 1080p et même 4K, sans logiciel ni inscription. Y2mate.in fonctionne dans tout navigateur récent, sur ordinateur, téléphone ou tablette.",
      "Y2mate.in propose aussi une recherche pour trouver de l’audio MP3 et le télécharger en 64, 128, 192, 256 ou 320 kbps. Nous tenons notre technologie à jour pour une expérience rapide et fluide. Y2mate.in est un outil en ligne fiable, facile à utiliser et entièrement gratuit pour convertir des vidéos YouTube en fichiers MP3 et MP4.",
    ],
    stepsTitle: "Télécharger une vidéo YouTube avec Y2mate.in",
    steps: [
      "Saisissez un mot-clé dans la recherche ou collez le lien de la vidéo à télécharger",
      "Appuyez sur « Démarrer » pour lancer la conversion",
      "Choisissez le format vidéo ou audio souhaité, puis cliquez sur le bouton de téléchargement.",
    ],
    perksTitle: "Les avantages de Y2mate.in",
    perks: [
      "Convertissez et téléchargez gratuitement, autant que vous voulez",
      "Toujours à jour et rapide",
      "Ni compte ni connexion",
      "Compatible avec tous les formats vidéo et audio courants",
      "Aucune application ni aucun logiciel à installer",
    ],
    features: [
      { icon: "unlimited", title: "Conversion gratuite et illimitée", text: "Enregistrez des vidéos YouTube sans rien payer et sans quota quotidien. Revenez quand vous voulez et téléchargez autant de vidéos que vous le souhaitez." },
      { icon: "simple", title: "Interface simple et conviviale", text: "La présentation claire et simple facilite l’enregistrement des vidéos YouTube. Copiez l’adresse de la vidéo, collez-la dans le champ en haut de la page et votre téléchargement peut commencer." },
      { icon: "quality", title: "Téléchargements haute qualité", text: "Choisissez la qualité qui vous convient et gardez une image aussi nette que sur YouTube. Les vidéos s’enregistrent en 720p, 1080p et jusqu’en 8K si disponible." },
      { icon: "fast", title: "Téléchargement très rapide", text: "La conversion et le téléchargement prennent peu de temps : votre vidéo arrive vite sur votre appareil, sans perte d’image ni de son." },
      { icon: "browser", title: "Aucun logiciel à installer", text: "Tout se passe sur cette page : aucun programme à installer ni à mettre à jour. Ouvrez-la dans votre navigateur, collez un lien et enregistrez votre vidéo, sans compte ni mot de passe." },
      { icon: "devices", title: "Compatible avec tous les appareils", text: "Comme tout fonctionne sur le web, utilisez l’appareil de votre choix : téléphone, tablette, portable ou ordinateur de bureau. Tous les grands navigateurs conviennent : Chrome, Firefox, Safari, Microsoft Edge et Opera." },
    ],
    faq: [
      { q: "Qu’est-ce que Y2mate.in ?", a: "C’est un outil en ligne pour enregistrer gratuitement la vidéo et l’audio de YouTube. Collez un lien : la vidéo devient un fichier MP4, ou un MP3 si vous ne voulez que le son. Vous choisissez aussi la qualité : 1080p, 2K, 4K, voire 8K si la vidéo a été mise en ligne ainsi." },
      { q: "Y2mate.in est-il gratuit ?", a: "Oui. Toutes les fonctions sont gratuites, pour la vidéo comme pour l’audio, et aucun paiement ne vous sera demandé." },
      { q: "Combien de vidéos et de fichiers audio puis-je télécharger au maximum ?", a: "Il n’y a pas de maximum. Un fichier ou cent : nous ne les comptons pas, et vous ne serez ni ralenti ni bloqué au-delà d’un certain nombre." },
      { q: "Quels formats vidéo et audio Y2mate.in prend-il en charge ?", a: "La vidéo s’enregistre en plusieurs tailles, de 360p à 4K en passant par 720p, 1080p et 2K. Pour l’audio, choisissez le débit qui vous convient : 64, 128, 192, 256 ou 320 kbps." },
      { q: "Le téléchargeur YouTube fonctionne-t-il sur tous les appareils ?", a: "Oui. Il fonctionne sur les téléphones Android, les iPhone et iPad, ainsi que sur les ordinateurs Windows et macOS. Il suffit d’un navigateur à jour : Chrome, Safari, Microsoft Edge, Opera, Firefox, Vivaldi ou Brave." },
      { q: "Mon lien passe-t-il par votre serveur ?", a: "Non. Votre navigateur contacte directement l’hébergeur ; nous ne voyons ni le lien ni le fichier." },
      { q: "Pourquoi « Ouvrir le fichier » au lieu de « Enregistrer » ?", a: "Certains hébergeurs ne laissent que leur propre site lire le fichier. Ouvrez-le dans un nouvel onglet et enregistrez-le depuis le menu du navigateur ou par clic droit." },
      { q: "Faut-il un compte ?", a: "Non. Ni inscription ni connexion." },
      { q: "Que puis-je enregistrer ?", a: "Vos créations, les médias sous licence libre et ce que leur auteur autorise à télécharger." },
    ],
    tipLabel: "Astuce :",
    tip: ["Appuyez sur la touche ", "« Entrée »", " juste après avoir collé le lien, sans passer par le bouton Démarrer. C’est plus rapide pour vérifier votre fichier."],
    tipExample: "Par exemple : cliquez dans le champ => Ctrl + V => Entrée",
    tipNext: "Regardez ensuite l’aperçu et appuyez sur « Enregistrer »",
  },
};
