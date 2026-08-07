```js
/* ==========================================================================
   fsociety // ANALYST — bilingual level data
   T(my, en) — every user-facing string carries both languages.
   ========================================================================== */
const T = (my, en) => ({ my, en });

const LEVELS = [

/* ================= L01 ================= */
{
 code:"L01", ep:"eps1.0_hellofriend.mov", tags:["NETWORK","OPSEC"],
 title:T("အလွန်မြန်လွန်းသော Wi-Fi","THE TOR EXIT NODE"),
 brief:T(
  "Elliot က Ron's Coffee မှာ ထိုင်နေရင်း တစ်ခုခု မှားနေတယ်လို့ သတိထားမိတယ် — ကော်ဖီဆိုင်ငယ်လေးတစ်ခုမှာ ဒီလောက် မြန်တဲ့ လိုင်း ဘာလုပ်ဖို့လဲ။\n\nခင်ဗျားက network analyst တစ်ယောက်။ ဒီ traffic ကို ကြည့်ပြီး ဘာဖြစ်နေလဲ ဆုံးဖြတ်ပါ။",
  "Sitting in Ron's Coffee, Elliot notices something off — why would a twelve-seat cafe need a connection like that?\n\nYou're the network analyst. Read the traffic and work out what's actually running here."),
 hint:T(
  "Tor က traffic ကို အလွှာလိုက် encrypt လုပ်တယ်။ ဒါပေမဲ့ နောက်ဆုံး hop မှာ တစ်နေရာမှာတော့ အပြင်ကမ္ဘာဆီ ထွက်ရမယ်။ အဲဒီနေရာမှာ ဘာဖြစ်လဲ?",
  "Tor wraps traffic in layers of encryption. But at the last hop it has to leave for the open internet. What happens right there?"),
 feed:[
  {src:"OBSERVATION", handle:"physical recon", stamp:"on-site",
   body:T("ထိုင်ခုံ ၁၂ လုံးသာရှိသော ကော်ဖီဆိုင်တစ်ခုတွင် စီးပွားရေးအဆင့် fibre လိုင်းနှင့် upload အမြန်နှုန်း အလွန်မြင့်မားနေသည်။",
          "A twelve-seat cafe running a business-grade fibre line with unusually high sustained upload."),
   clue:true, why:T(
    "လိုအပ်ချက်နဲ့ အရင်းအမြစ် မကိုက်ညီတာက အမြဲ ပထမဆုံး သဲလွန်စ။ ဒီလိုင်းက ဖောက်သည်တွေအတွက် မဟုတ်ဘူး။",
    "A mismatch between need and resource is always the first tell. That line isn't there for the customers.")},
  {src:"CAPTURE", handle:"outbound flows", stamp:"tcpdump summary",
   term:T("port 9001/tcp  → relay traffic, sustained\nport 9030/tcp  → directory port\npeers: <b>~2,400 distinct IPs / 24h</b>\ndirection: heavy in AND out\n\n→ ဤစက်သည် Tor <b>relay</b> တစ်ခုအဖြစ် လည်ပတ်နေသည်",
          "port 9001/tcp  → relay traffic, sustained\nport 9030/tcp  → directory port\npeers: <b>~2,400 distinct IPs / 24h</b>\ndirection: heavy in AND out\n\n→ this host is operating as a Tor <b>relay</b>"),
   clue:true, why:T(
    "9001/9030 က Tor relay ရဲ့ ပုံမှန် port တွေ။ IP ထောင်ချီနဲ့ ဆက်သွယ်နေတာက ဖောက်သည် wifi မဟုတ်ဘူး — relay တစ်ခုပဲ။",
    "9001/9030 are standard Tor relay ports. Thousands of distinct peers is not customer wifi — it's a relay.")},
  {src:"CAPTURE", handle:"exit traffic sample", stamp:"plaintext",
   term:T("GET /login HTTP/1.1\nHost: forum.example\n<b>user=•••••&pass=•••••</b>   ← cleartext (no TLS)\n\n→ exit node သည် encryption မရှိသော traffic ကို <b>အတိုင်းအတိုင်း</b> မြင်ရသည်",
          "GET /login HTTP/1.1\nHost: forum.example\n<b>user=•••••&pass=•••••</b>   ← cleartext (no TLS)\n\n→ the exit node sees unencrypted traffic <b>exactly as sent</b>"),
   clue:true, why:T(
    "ဒါက Tor ရဲ့ အခြေခံ အားနည်းချက် — exit node က traffic ကို ပြင်ပကမ္ဘာဆီ ထုတ်ပေးရတဲ့အခါ HTTPS မဟုတ်ရင် အားလုံး plaintext မြင်ရတယ်။",
    "This is Tor's structural limit — when the exit node hands traffic to the open internet, anything not wrapped in TLS is readable.")},
  {src:"CONCEPT", handle:"onion routing", stamp:"reference",
   note:T("Tor: client → guard → middle → <b>exit</b> → destination\n\nအလွှာတိုင်းက ရှေ့တစ်ဆင့်ကိုသာ သိသည်။ ထို့ကြောင့် <b>source IP ကို ဖုံးကွယ်ပေးသည်</b>။\nသို့သော် <b>content ကို မကာကွယ်ပါ</b> — ၎င်းသည် TLS ၏ တာဝန်။",
          "Tor: client → guard → middle → <b>exit</b> → destination\n\nEach hop knows only the next one. That's what hides the <b>source IP</b>.\nIt does <b>not</b> protect content — that's TLS's job."),
   clue:true, why:T(
    "anonymity နဲ့ confidentiality က မတူဘူး။ Tor က ပထမတစ်ခုကို ပေးပြီး ဒုတိယကို မပေးဘူး။ လူအများစု ဒါကို မှားလေ့ရှိတယ်။",
    "Anonymity and confidentiality are different properties. Tor gives you the first, not the second. Most people conflate them.")},
  {src:"NOISE", handle:"customer reviews", stamp:"—",
   body:T("“ကော်ဖီက အရသာ ကောင်းတယ်၊ ဝန်ထမ်းတွေလည်း ဖော်ရွေတယ်။” ★★★★☆",
          "\"Great coffee, lovely staff.\" ★★★★☆"),
   clue:false, why:T(
    "အသုံးမဝင်။ analyst ရဲ့ အလုပ်က signal နဲ့ noise ခွဲခြားတာ — အချက်အလက်တိုင်း အထောက်အထား မဟုတ်ဘူး။",
    "Nothing here. Separating signal from noise is the job — not every fact is evidence.")},
  {src:"NOISE", handle:"venue photos", stamp:"—",
   body:T("ဆိုင်၏ အတွင်းပိုင်း ဓာတ်ပုံများ၊ menu board","Interior shots and the menu board."),
   clue:false, why:T("ဒီ level က network ခွဲခြမ်းစိတ်ဖြာမှု — ရုပ်ပိုင်းဆိုင်ရာ recon မဟုတ်။",
                     "This level is network analysis, not physical recon.")}
 ],
 questions:[
  {type:"single", q:T("Tor က ဘာကို ကာကွယ်ပြီး ဘာကို မကာကွယ်ဘူးလဲ?","What does Tor protect, and what does it not?"),
   options:[
    T("source IP (မည်သူဆိုတာ) ကို ဖုံးကွယ်ပေးတယ် — ဒါပေမဲ့ encryption မရှိတဲ့ content ကို exit node မှာ မကာကွယ်ဘူး",
      "It hides the source IP (who you are) — but does not protect unencrypted content at the exit node"),
    T("content ကို ကာကွယ်တယ် — ဒါပေမဲ့ IP ကို မဖုံးဘူး","It protects content but not the IP"),
    T("နှစ်ခုလုံးကို အပြည့်အဝ ကာကွယ်တယ်","It fully protects both"),
    T("နှစ်ခုလုံးကို မကာကွယ်ဘူး","It protects neither")
   ], answer:[0],
   explain:T("Tor = anonymity layer၊ TLS/HTTPS = confidentiality layer။ နှစ်ခုက သီးခြားစီ။ Tor သုံးရုံနဲ့ password ပေါက်ကြားမှု မကာကွယ်နိုင်ဘူး — အဲဒီအတွက် HTTPS လိုတယ်။",
             "Tor is an anonymity layer; TLS/HTTPS is a confidentiality layer. They are independent. Tor alone will not stop your password leaking — that needs HTTPS.")},
  {type:"single", q:T("အသုံးပြုသူဘက်က ဒီအန္တရာယ်ကို ဘယ်လို ကာကွယ်နိုင်လဲ?","How does a user defend against this?"),
   options:[
    T("HTTPS / end-to-end encryption ရှိတဲ့ ဝန်ဆောင်မှုကိုသာ သုံးခြင်း","Only use services with HTTPS / end-to-end encryption"),
    T("Tor ကို နှစ်ထပ် သုံးခြင်း","Chain two Tor circuits"),
    T("browser ရဲ့ incognito mode ဖွင့်ခြင်း","Turn on the browser's incognito mode"),
    T("ကော်ဖီဆိုင် wifi ကို မသုံးဘဲ ဖုန်း data သုံးခြင်းသာ","Use mobile data instead of cafe wifi")
   ], answer:[0],
   explain:T("incognito က local history ကိုပဲ ဖျက်တယ် — network ပေါ်မှာ ဘာမှ မပြောင်းလဲဘူး။ ဖုန်း data ကလည်း carrier ကို ယုံရုံပဲ။ တစ်ခုတည်းသော အဖြေက content ကို encrypt လုပ်ထားခြင်း။",
             "Incognito only clears local history — it changes nothing on the wire. Mobile data just moves your trust to the carrier. The only real answer is encrypting the content itself.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — အလွန်မြင့်။</b> ၂၀၀၇ ခုနှစ်တွင် ဆွီဒင်နိုင်ငံသား Dan Egerstad သည် Tor exit node ငါးခုကို လည်ပတ်ပြီး သံရုံးများနှင့် အစိုးရအဖွဲ့အစည်း ၁၀၀ ကျော်၏ email အကောင့် အချက်အလက်များကို ဖမ်းယူနိုင်ခဲ့သည် — ဘာကိုမှ ဖောက်ထွင်းစရာ မလိုဘဲ။ ရုပ်ရှင်ထဲက ဤအပိုင်းသည် နည်းပညာအရ တိကျပါသည်။",
  "<b>Plausibility: very high.</b> In 2007 Swedish researcher Dan Egerstad ran five Tor exit nodes and harvested email credentials belonging to over a hundred embassies and government bodies — without breaking anything. This part of the show is technically sound."),
 defense:{title:T("ခုခံနည်း — အလွှာတိုင်းက သီးခြားတာဝန်","Defence — every layer has its own job"), points:[
  T("<b>HTTPS/TLS မရှိလျှင် Tor က မကယ်နိုင်ပါ။</b> browser ၏ HTTPS-only mode ကို ဖွင့်ထားပါ။",
    "<b>Without HTTPS/TLS, Tor will not save you.</b> Turn on your browser's HTTPS-only mode."),
  T("အများသုံး Wi-Fi တွင် <b>အရေးကြီး account များ မဝင်ပါနှင့်</b>။",
    "Don't sign into <b>sensitive accounts on public Wi-Fi</b>."),
  T("VPN သည် anonymity မဟုတ်ပါ — ယုံကြည်မှုကို ISP မှ VPN ကုမ္ပဏီသို့ <b>ရွှေ့ပြောင်း</b> လိုက်ရုံသာ။",
    "A VPN is not anonymity — it just <b>moves</b> your trust from the ISP to the VPN company."),
  T("အဖွဲ့အစည်းများ — အတွင်းပိုင်းစနစ်များတွင်ပါ <b>TLS everywhere</b>။ “အတွင်းလိုင်းမို့ လုံခြုံတယ်” ဆိုသည်မှာ မှားယွင်းသော ယူဆချက်။",
    "For organisations — <b>TLS everywhere</b>, including internal systems. \"It's on the internal network so it's fine\" is a broken assumption.")
 ]}
},

/* ================= L02 ================= */
{
 code:"L02", ep:"eps1.1_ones-and-zer0es.mpeg", tags:["SOCIAL","OPSEC"],
 title:T("လူတစ်ယောက်ကို စာအုပ်လို ဖတ်ခြင်း","PROFILING FOR PASSWORDS"),
 brief:T(
  "Elliot ရဲ့ လက်သုံးနည်းလမ်း — password ကို မှန်းဆတာ မဟုတ်ဘူး၊ <b>လူကို ဖတ်တာ</b>။ social media ကနေ စိတ်ကူးစိတ်သန်း စုပြီး၊ အဲဒါကနေ ဖြစ်နိုင်ခြေ စာရင်းတစ်ခု ဆောက်တယ်။\n\nဒီ target ရဲ့ profile ကို ကြည့်ပြီး ဘယ်အချက်အလက်တွေက password ဖြစ်လာနိုင်လဲ ဆုံးဖြတ်ပါ။",
  "Elliot's signature move isn't guessing passwords — it's <b>reading the person</b>. He harvests the small stuff from social media and turns it into a candidate list.\n\nLook at this profile and decide which details are going to end up inside a password."),
 hint:T("လူတွေက မှတ်မိလွယ်တာကို ရွေးတယ်။ မှတ်မိလွယ်တာက ချစ်ခင်တာ — ခွေး၊ ကလေး၊ အသင်း၊ တီးဝိုင်း၊ မွေးနေ့။",
        "People pick what they can remember. What they remember is what they love — the dog, the kid, the team, the band, the date."),
 feed:[
  {src:"PROFILE", handle:"public bio", stamp:"aggregate",
   body:T("“Knicks ရူးသွပ်ပရိသတ် 🏀 | ခွေးလေး Dylan ရဲ့ အဖေ 🐕 | Nirvana forever | est. 1987”",
          "\"Knicks diehard 🏀 | Dylan's dad 🐕 | Nirvana forever | est. 1987\""),
   clue:true, why:T("တစ်ကြောင်းတည်းမှာ password အခြေခံ လေးခု — အသင်း၊ ခွေးနာမည်၊ တီးဝိုင်း၊ မွေးနှစ်။",
                    "Four password seeds in a single line — team, pet name, band, birth year.")},
  {src:"POSTS", handle:"anniversary posts", stamp:"annual",
   body:T("နှစ်စဉ် ဇွန်လ ၁၄ ရက်တွင် လက်ထပ်နှစ်ပတ်လည် post တင်လေ့ရှိသည်။ ဇနီးအမည် အပြည့်အစုံ ပါဝင်သည်။",
          "Posts an anniversary message every 14 June, including his wife's full name."),
   clue:true, why:T("ရက်စွဲ + အမည် = password pattern အသုံးအများဆုံး တွဲ (Sarah0614!)။",
                    "Date + name is the single most common password pattern (Sarah0614!).")},
  {src:"CONCEPT", handle:"dictionary vs brute force", stamp:"reference",
   note:T("<b>Brute force</b>: ဖြစ်နိုင်သမျှ စာလုံးတွဲ အားလုံးကို စမ်း — အလွန်နှေးကွေး။\n<b>Dictionary</b>: ဖြစ်နိုင်ခြေ အများဆုံး စာရင်းတစ်ခုကိုသာ စမ်း — အလွန်မြန်။\n\nOSINT သည် dictionary ကို <b>ပုဂ္ဂိုလ်ရေးအလိုက် ချိန်ညှိပေး</b> သည်။ ထို့ကြောင့် စမ်းသပ်မှု သန်းပေါင်းများစွာ မလိုဘဲ ရာဂဏန်းသာ လိုတော့သည်။",
          "<b>Brute force</b>: try every possible combination — very slow.\n<b>Dictionary</b>: try only a list of likely candidates — very fast.\n\nOSINT <b>tunes the dictionary to the individual</b>. Instead of millions of attempts you need a few hundred."),
   clue:true, why:T("ဒါက ဒီ level ရဲ့ အနှစ်ချုပ် — OSINT က မှန်းဆမှုကို ရှာဖွေမှု ဖြစ်အောင် ပြောင်းပေးတယ်။",
                    "That's the whole level in one line — OSINT converts guessing into lookup.")},
  {src:"LOG", handle:"auth attempts", stamp:"target service",
   term:T("14:02:11  FAIL  user=m.hansen\n14:02:12  FAIL  user=m.hansen\n14:02:13  FAIL  user=m.hansen\n...\n14:09:47  <b>OK</b>    user=m.hansen   attempt #211\n\n→ rate limit မရှိ · lockout မရှိ · alert မရှိ",
          "14:02:11  FAIL  user=m.hansen\n14:02:12  FAIL  user=m.hansen\n14:02:13  FAIL  user=m.hansen\n...\n14:09:47  <b>OK</b>    user=m.hansen   attempt #211\n\n→ no rate limit · no lockout · no alert"),
   clue:true, why:T("ဒီမှာ တကယ့် ချို့ယွင်းချက်က password မဟုတ်ဘူး — စမ်းသပ်မှု ၂၁၁ ကြိမ်ကို ဘယ်သူမှ မတားတာ။",
                    "The real failure here isn't the password — it's that 211 attempts went unchallenged.")},
  {src:"NOISE", handle:"food photos", stamp:"—",
   body:T("ညနေစာ ဓာတ်ပုံ ၄၀ ကျော်","Forty-odd dinner photos."),
   clue:false, why:T("credential value မရှိ။","No credential value.")},
  {src:"NOISE", handle:"reshared memes", stamp:"—",
   body:T("ပြန်လည်မျှဝေထားသော ဟာသပုံများ","Reshared memes."),
   clue:false, why:T("noise။","Noise.")}
 ],
 questions:[
  {type:"single", q:T("OSINT က password ခန့်မှန်းမှုကို ဘယ်လို ပြောင်းလဲစေသလဲ?","How does OSINT change password guessing?"),
   options:[
    T("ဖြစ်နိုင်ခြေ အားလုံးမှ ဖြစ်နိုင်ခြေ အနည်းငယ်သို့ လျှော့ချပေးသည် (targeted dictionary)",
      "It collapses the search space from everything to a short candidate list (targeted dictionary)"),
    T("encryption ကို ဖျက်ပေးသည်","It breaks the encryption"),
    T("server ကို နှေးကွေးစေသည်","It slows the server down"),
    T("password ကို တိုက်ရိုက် ဖတ်ပေးသည်","It reads the password directly")
   ], answer:[0],
   explain:T("password ရဲ့ သင်္ချာအရ ခိုင်မာမှုက အရေးမကြီးတော့ဘူး — လူတစ်ယောက်က ရွေးလိုက်တဲ့ password က သူ့ဘဝထဲက အရာတစ်ခုဖြစ်နေရင် ဖြစ်နိုင်ခြေ အာကာသက ရုတ်တရက် ကျဉ်းသွားတယ်။",
             "The mathematical strength stops mattering. If the password comes from the person's life, the search space collapses.")},
  {type:"multi", q:T("အမှန်တကယ် အလုပ်ဖြစ်တဲ့ ခုခံနည်းတွေကို ရွေးပါ","Select the defences that actually work"),
   options:[
    T("password manager ဖြင့် ကျပန်း password တစ်ခုစီ","A password manager with a unique random password per site"),
    T("MFA (အထူးသဖြင့် hardware key သို့မဟုတ် authenticator app)","MFA — ideally a hardware key or authenticator app"),
    T("rate limiting နှင့် ထပ်ခါထပ်ခါ ကျရှုံးမှုအတွက် alert","Rate limiting and alerting on repeated failures"),
    T("passphrase ရှည် (စကားလုံး ၄–၅ လုံး)","Long passphrases (four or five words)"),
    T("password ကို ၃ လတစ်ကြိမ် မဖြစ်မနေ ပြောင်းခိုင်းခြင်း","Forcing a password change every 90 days")
   ], answer:[0,1,2,3],
   explain:T("မဖြစ်မနေ ပုံမှန်ပြောင်းခိုင်းခြင်းကို NIST က ၂၀၁၇ ကတည်းက <b>အကြံမပြုတော့ပါ</b> — လူတွေက Summer2024! → Autumn2024! လို ခန့်မှန်းရလွယ်တဲ့ ပုံစံဆီ ရောက်သွားလို့။ ပေါက်ကြားမှု သက်သေရှိမှသာ ပြောင်းသင့်တယ်။",
             "NIST has <b>advised against</b> forced rotation since 2017 — it pushes people into predictable patterns like Summer2024! → Autumn2024!. Change on evidence of compromise, not on a calendar.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — အလွန်မြင့်။</b> ဤသည်မှာ ယနေ့ credential attack အများစု၏ ပုံစံအတိအကျပင် — password spraying နှင့် targeted wordlist များသည် အလိုအလျောက် tool များဖြင့် နေ့စဉ် လုပ်ဆောင်နေကြသည်။ ရုပ်ရှင်ထဲက စက္ကန့်ပိုင်းအတွင်း ရလိုက်တာကတော့ အချိန်တိုချုံ့ထားခြင်းသာ။",
  "<b>Plausibility: very high.</b> This is exactly how most credential attacks work today — password spraying and targeted wordlists run automatically, every day. The show's near-instant result is just compressed screen time."),
 defense:{title:T("ခုခံနည်း — မှတ်မိလွယ်ခြင်းကို စွန့်လွှတ်ပါ","Defence — give up on memorability"), points:[
  T("<b>password ကို လုံးဝ မမှတ်ပါနှင့်</b> — manager ကို မှတ်ခိုင်းပါ။ ကိုယ်မှတ်ရမယ့်တစ်ခုက manager ရဲ့ master passphrase သာ။",
    "<b>Stop memorising passwords</b> — let the manager do it. The only one you memorise is the master passphrase."),
  T("အရေးကြီး account တိုင်းတွင် <b>MFA</b>။ password ခန့်မှန်းမိလျှင်တောင် ဒုတိယအလွှာက ရပ်တန့်ပေးသည်။",
    "<b>MFA</b> on every account that matters. Even a guessed password stops at the second factor."),
  T("အဖွဲ့အစည်းများ — <b>rate limiting + ကျရှုံးမှု alert</b>။ ၂၁၁ ကြိမ် စမ်းသပ်မှုကို မမြင်ရခြင်းသည် detection ချို့ယွင်းချက်။",
    "For organisations — <b>rate limiting plus failure alerting</b>. Not seeing 211 attempts is a detection failure."),
  T("social media တွင် <b>ခွေးနာမည်၊ မွေးနှစ်၊ လက်ထပ်ရက်</b> ကို ဂုဏ်ယူစွာ တင်ခြင်းသည် password hint တစ်ခု တင်ခြင်းနှင့် တူသည်။",
    "Posting the <b>pet's name, birth year and anniversary</b> is functionally posting a password hint.")
 ]}
},

/* ================= L03 ================= */
{
 code:"L03", ep:"eps1.4 / eps1.5 — Steel Mountain", tags:["SOCIAL","PHYSICAL","NETWORK"],
 title:T("Steel Mountain — အလွှာသုံးထပ် တိုက်ခိုက်မှု","THE COMPOSITE ATTACK"),
 brief:T(
  "“ဘယ်သူမှ မဖောက်ထွင်းနိုင်တဲ့ အဆောက်အအုံ” လို့ ကြော်ငြာထားတဲ့ data storage facility တစ်ခု။ fsociety က firewall ကို လုံးဝ မထိဘဲ ဝင်သွားတယ် — အဓိက တံခါးက <b>လူ</b> ဖြစ်နေလို့။\n\nဒီတိုက်ခိုက်မှုမှာ အလွှာ ဘယ်နှစ်ထပ် ပါဝင်လဲ ရှာပါ။",
  "A storage facility marketed as impenetrable. fsociety never touches the firewall — because the front door is a <b>person</b>.\n\nWork out how many distinct layers this attack actually stacks."),
 hint:T("တိုက်ခိုက်မှုတစ်ခုကို 'ဝင်ခွင့်ရခြင်း' နဲ့ 'ပျက်စီးစေခြင်း' နှစ်ပိုင်း ခွဲကြည့်ပါ။ တစ်ခုချင်းစီအတွက် ဘယ်နည်းလမ်း သုံးထားလဲ?",
        "Split the attack into 'getting in' and 'causing damage'. What method serves each?"),
 feed:[
  {src:"PRETEXT", handle:"fabricated identity", stamp:"pre-op",
   body:T("တိုက်ခိုက်မှု မလုပ်မီ ရက်အနည်းငယ်အလိုတွင် — ကုမ္ပဏီရှင် အသစ်တစ်ဦးအဖြစ် <b>Wikipedia စာမျက်နှာ၊ သတင်းဆောင်းပါး၊ social profile များ</b> ကို ကြိုတင် ဖန်တီးထားသည်။",
          "Days before the operation, a <b>Wikipedia page, press mentions and social profiles</b> were seeded for a fictitious young founder."),
   clue:true, why:T(
    "ဒါက အရေးအကြီးဆုံး အပိုင်း — ဝန်ထမ်းက “သံသယရှိရင် Google မှာ ရှာမယ်” လို့ ထင်ထားပြီး၊ တိုက်ခိုက်သူက <b>Google ရလဒ်ကို ကြိုဆောက်ထား</b> တယ်။ verification လုပ်တယ်လို့ ထင်ရပေမဲ့ တကယ်တော့ attacker ရဲ့ ဇာတ်လမ်းကို ဖတ်လိုက်တာ။",
    "This is the key move. Staff assume \"if in doubt, I'll Google them\" — so the attacker <b>pre-builds the Google results</b>. It feels like verification; it's actually reading the attacker's own script.")},
  {src:"HUMINT", handle:"target employee dossier", stamp:"recon",
   body:T("အဆောက်အအုံ လှည့်လည်ပြသပေးမည့် ဝန်ထမ်း၏ ကိုယ်ရေးအချက်အလက် — အလုပ်တွင် အသိအမှတ်ပြုမခံရမှု၊ တစ်ကိုယ်တည်း နေထိုင်မှု။",
          "A dossier on the employee who gives site tours — passed over at work, lives alone."),
   clue:true, why:T("pretext ကို ပစ်မှတ်နဲ့ ချိန်ညှိထားတယ်။ social engineering က နည်းပညာ မဟုတ်ဘဲ စိတ်ပညာ — လူတစ်ယောက်ရဲ့ လိုအပ်ချက်ကို အသုံးချတာ။",
                    "The pretext is tuned to the target. Social engineering isn't technology, it's psychology — it exploits an unmet need.")},
  {src:"DEVICE", handle:"RFID badge reader", stamp:"long-range",
   note:T("အကွာအဝေး ~<b>1m</b> မှ ဝန်ထမ်း badge ကို ဖတ်ယူနိုင်သည်။\nbadge အများစုသည် <b>encryption / mutual authentication မပါသော</b> နည်းပညာဟောင်း (125kHz) ကို အသုံးပြုနေဆဲ။\n→ ကူးယူပြီး ပြန်လည်အသုံးပြုနိုင်သည်",
          "Reads an employee badge from about <b>1m</b> away.\nMost badges still run legacy 125kHz tech with <b>no encryption and no mutual authentication</b>.\n→ trivially cloned and replayed"),
   clue:true, why:T("badge cloning က တကယ့် pentest တွေမှာ အသုံးအများဆုံး တစ်ခု။ ဒီအန္တရာယ်ကို အဖွဲ့အစည်း အများစု လျစ်လျူရှုထားတယ်။",
                    "Badge cloning is a staple of real physical pentests, and one of the most widely ignored risks.")},
  {src:"NETWORK", handle:"HVAC controller", stamp:"discovered",
   term:T("device: climate control unit\nauth:   <b>admin / admin</b>  (factory default)\nvlan:   <b>same as corporate LAN</b>\nreach:  storage floor sensors, alarms\n\n→ building system နှင့် data system တစ်ခုတည်းသော network ပေါ်တွင်",
          "device: climate control unit\nauth:   <b>admin / admin</b>  (factory default)\nvlan:   <b>same as corporate LAN</b>\nreach:  storage floor sensors, alarms\n\n→ building systems and data systems share one network"),
   clue:true, why:T("ဒါက တကယ့် ချို့ယွင်းချက်။ HVAC က data ကို မကိုင်ဘူး — ဒါပေမဲ့ data ရှိတဲ့ network ပေါ်မှာ ရှိနေတယ်။ ဒါကို flat network လို့ခေါ်တယ်။",
                    "Here's the real flaw. HVAC handles no data — but it sits on the network that does. That's a flat network.")},
  {src:"DEVICE", handle:"implant", stamp:"placed",
   note:T("ခြေရာမခံနိုင်သော ကွန်ပျူတာငယ် (Raspberry Pi အရွယ်) ကို HVAC ကွန်ရက်တွင် ချိတ်ဆက်ပြီး၊\n<b>cellular modem</b> မှတစ်ဆင့် အပြင်မှ ထိန်းချုပ်နိုင်စေသည်။",
          "A palm-sized computer (Raspberry Pi class) plugged into the HVAC network,\nreachable from outside via its own <b>cellular modem</b>."),
   clue:true, why:T("cellular ကနေ ထိန်းချုပ်တာက ကုမ္ပဏီရဲ့ firewall ကို လုံးဝ ကျော်သွားတယ် — ဒါကို out-of-band C2 လို့ခေါ်တယ်။",
                    "Controlling it over cellular bypasses the corporate firewall entirely — out-of-band command and control.")},
  {src:"NOISE", handle:"facility brochure", stamp:"—",
   body:T("“ကျွန်ုပ်တို့၏ အဆောက်အအုံသည် ငလျင်ဒဏ်ခံနိုင်ပြီး လုံခြုံရေး ၂၄/၇ ရှိပါသည်။”",
          "\"Our facility is earthquake-rated with 24/7 security.\""),
   clue:false, why:T("marketing။ ရုပ်ပိုင်းဆိုင်ရာ ခိုင်မာမှုက social engineering ကို မတားနိုင်ဘူး။",
                     "Marketing. Structural strength does nothing against social engineering.")}
 ],
 questions:[
  {type:"single", q:T("“Wikipedia စာမျက်နှာ ကြိုဆောက်ခြင်း” က ဘာကြောင့် ထိရောက်သလဲ?","Why does pre-seeding a Wikipedia page work so well?"),
   options:[
    T("ဝန်ထမ်း၏ အတည်ပြုမှု လုပ်ငန်းစဉ်က ရှာဖွေရေးအင်ဂျင်ကို အားကိုးနေပြီး၊ ထိုရလဒ်ကို တိုက်ခိုက်သူက ကြိုတင် ထိန်းချုပ်ထားလို့",
      "Because the employee's verification process is a search engine — and the attacker controls those results"),
    T("Wikipedia က တရားဝင် အထောက်အထား ဖြစ်လို့","Because Wikipedia is a legal document"),
    T("ဝန်ထမ်းက အင်တာနက် မသုံးတတ်လို့","Because the employee is not internet-literate"),
    T("အဆောက်အအုံမှာ လုံခြုံရေး မရှိလို့","Because the site has no security")
   ], answer:[0],
   explain:T("ဒါက <b>verification theatre</b> — အတည်ပြုတယ်လို့ ခံစားရပေမဲ့ တကယ်တော့ ဘာမှ မအတည်ပြုဖြစ်ဘူး။ တကယ့် verification ဆိုတာ <b>သီးခြားလမ်းကြောင်း</b> တစ်ခုကနေ ပြန်စစ်တာ (ဥပမာ — ကုမ္ပဏီရဲ့ တရားဝင် နံပါတ်ကို ကိုယ်တိုင် ရှာပြီး ပြန်ခေါ်ဆိုခြင်း)။",
             "This is <b>verification theatre</b> — it feels like checking, but nothing was checked. Real verification uses an <b>independent channel</b>: look up the company's official number yourself and call back.")},
  {type:"multi", q:T("ဤတိုက်ခိုက်မှုတွင် ပါဝင်သော အလွှာများကို ရွေးပါ","Select the layers this attack combines"),
   options:[
    T("Social engineering (pretext + ကြိုတင်ဆောက်ထားသော footprint)","Social engineering (pretext plus a pre-built footprint)"),
    T("ရုပ်ပိုင်းဆိုင်ရာ ဝင်ရောက်မှု (badge cloning, tailgating)","Physical access (badge cloning, tailgating)"),
    T("ကွန်ရက် (default credentials, flat VLAN)","Network (default credentials, flat VLAN)"),
    T("Hardware implant (အပြင်မှ ထိန်းချုပ်သော out-of-band C2)","Hardware implant (out-of-band C2)"),
    T("Encryption ဖောက်ထွင်းမှု","Breaking encryption")
   ], answer:[0,1,2,3],
   explain:T("encryption ကို ဘယ်တော့မှ မဖောက်ခဲ့ရဘူး — ဒါက ဒီဇာတ်လမ်းတစ်ခုလုံးရဲ့ အဓိက အချက်။ တကယ့် တိုက်ခိုက်မှုတွေက သင်္ချာကို မတိုက်ဘဲ လုပ်ငန်းစဉ်ကို တိုက်တယ်။",
             "Encryption was never broken — that's the point of the whole storyline. Real attacks don't fight the maths, they fight the process.")},
  {type:"single", q:T("HVAC စနစ်က ဘာကြောင့် အန္တရာယ်ရှိလာသလဲ?","Why does the HVAC system become dangerous?"),
   options:[
    T("အရေးကြီး data စနစ်များနှင့် တူညီသော network ပေါ်တွင် ရှိနေလို့ (segmentation မရှိ)",
      "Because it shares a network with critical data systems (no segmentation)"),
    T("အပူချိန် တိုင်းတာလို့","Because it measures temperature"),
    T("လျှပ်စစ် သုံးစွဲမှု များလို့","Because it draws a lot of power"),
    T("ဝန်ထမ်းများ အသုံးပြုလို့","Because staff use it")
   ], answer:[0],
   explain:T("OT (operational technology) နဲ့ IT ကို မခွဲထားတာက ဒီနေ့ခေတ် အဖြစ်များဆုံး architecture ချို့ယွင်းချက်။ ၂၀၁၃ Target ဖြစ်ရပ်မှာလည်း HVAC vendor account ကနေ ဝင်ခဲ့တာ။",
             "Failing to separate OT from IT is one of the most common architecture flaws today. The 2013 Target breach began through an HVAC vendor account.")}
 ],
 reality:T(
  "<b>ရောပြွမ်း။</b> RFID badge cloning (Tastic RFID Thief ကဲ့သို့ ကိရိယာများ)၊ pretexting၊ Raspberry Pi implant နှင့် default credentials — အားလုံး တကယ်ရှိပြီး pentester များ ပုံမှန်သုံးသည်။ ၂၀၁၃ Target ဖောက်ထွင်းမှုသည် HVAC ဆက်သွယ်ရေးမှတစ်ဆင့် စတင်ခဲ့သည်။ သို့သော် <b>အပူချိန်တင်ခြင်းဖြင့် tape များ ဖျက်ဆီးခြင်း</b>ကတော့ ဒရာမာဆန်သည် — LTO tape များသည် ခံနိုင်ရည် ပိုမိုမြင့်မားပြီး data centre များတွင် အပူချိန် အလိုအလျောက် alarm များ ရှိသည်။",
  "<b>Mixed.</b> RFID badge cloning (tools like the Tastic RFID Thief), pretexting, Raspberry Pi implants and default credentials are all real and routine in physical pentests. The 2013 Target breach genuinely started via HVAC connectivity. But <b>destroying tape archives by raising the temperature</b> is dramatised — LTO tape is far more tolerant than that, and data centres alarm on thermal drift."),
 defense:{title:T("ခုခံနည်း — အလွှာတိုင်းကို ပိတ်ပါ","Defence — close every layer"), points:[
  T("<b>Out-of-band verification</b> — ဧည့်သည်၏ အထောက်အထားကို Google ဖြင့် မဟုတ်ဘဲ၊ တရားဝင် လမ်းကြောင်းမှ ပြန်စစ်ပါ။",
    "<b>Out-of-band verification</b> — confirm a visitor through an official channel, not through Google."),
  T("badge များကို <b>encryption ပါသော နည်းပညာ</b> (13.56MHz + mutual auth) သို့ အဆင့်မြှင့်ပါ။ shielded holder သုံးပါ။",
    "Upgrade badges to <b>encrypted tech</b> (13.56MHz with mutual auth) and issue shielded holders."),
  T("<b>OT/IT segmentation</b> — HVAC, CCTV, lift, badge reader များကို သီးခြား VLAN တွင် ထားပါ။",
    "<b>OT/IT segmentation</b> — put HVAC, CCTV, lifts and badge readers on their own VLANs."),
  T("device တိုင်း၏ <b>default credentials ကို ပြောင်းပါ</b>။ ဤတစ်ခုတည်းက တိုက်ခိုက်မှု အများအပြားကို ရပ်တန့်စေသည်။",
    "<b>Change default credentials</b> on every device. This one item stops a surprising share of attacks."),
  T("ဧည့်သည်တိုင်းကို <b>လိုက်ပါပို့ဆောင်ရမည်</b> (escort policy)၊ မည်သည့်အခန်းတွင်မှ တစ်ယောက်တည်း မထားပါနှင့်။",
    "<b>Escort every visitor</b>. Never leave one alone in a room."),
  T("ကွန်ရက်ပေါ်ရှိ <b>အသိအမှတ်မပြုသော device</b> များအတွက် စောင့်ကြည့်မှု (NAC / 802.1X)။",
    "Monitor for <b>unrecognised devices</b> on the network (NAC / 802.1X).")
 ]}
},

/* ================= L04 ================= */
{
 code:"L04", ep:"eps1.5_br4ve-trave1er.asf", tags:["NETWORK","PHYSICAL"],
 title:T("ရဲကားထဲက ဝင်ပေါက်","BLUETOOTH PIVOT"),
 brief:T(
  "အကျဉ်းထောင်ရဲ့ core network က ပြင်ပကနေ ဝင်လို့ မရဘူး။ ဒါပေမဲ့ ထောင်ဝန်ထမ်းရဲ့ ကားထဲက laptop က cellular လိုင်းနဲ့ တိုက်ရိုက် ချိတ်ထားတယ် — အဲဒီ laptop ကို ဘာက ထိန်းချုပ်နေလဲ?\n\nPivot ဆိုတာ ဘာလဲ ဆိုတာ ဒီ level မှာ မြင်ရမယ်။",
  "The prison's core network isn't reachable from outside. But an officer's in-car laptop rides a cellular link straight into it — so what controls that laptop?\n\nThis level is about what a pivot actually is."),
 hint:T("ကွန်ပျူတာက keyboard ကို ဘယ်လောက် ယုံလဲ? keyboard ကနေ ရိုက်ထည့်တဲ့ command တွေကို malware လို့ သတ်မှတ်လား?",
        "How much does a computer trust a keyboard? Does anything treat typed commands as malware?"),
 feed:[
  {src:"SCAN", handle:"bluetooth discovery", stamp:"street level",
   term:T("scanning...\n[00:1A:7D:••:••:••]  class: <b>PERIPHERAL / KEYBOARD</b>\n[00:1A:7D:••:••:••]  state: paired, discoverable\n[--:--:--:--:--:--]  host: mobile data terminal\n\n→ keyboard သည် <b>ဖော်ထုတ်နိုင်သော အခြေအနေ</b> တွင် ရှိနေသည်",
          "scanning...\n[00:1A:7D:••:••:••]  class: <b>PERIPHERAL / KEYBOARD</b>\n[00:1A:7D:••:••:••]  state: paired, discoverable\n[--:--:--:--:--:--]  host: mobile data terminal\n\n→ the keyboard is left in <b>discoverable</b> state"),
   clue:true, why:T("discoverable ဖြစ်နေတဲ့ peripheral က attack surface တစ်ခု။ ခေတ်သစ် device တွေမှာ ပိတ်ထားလို့ရပေမဲ့ လူအများစု မပိတ်ဘူး။",
                    "A discoverable peripheral is attack surface. Modern devices let you turn this off; almost nobody does.")},
  {src:"PATTERN", handle:"vehicle schedule", stamp:"3-day obs",
   body:T("ကားသည် နေ့စဉ် တူညီသောအချိန်၊ တူညီသောနေရာတွင် မိနစ် ၂၀ ခန့် ရပ်နားသည်။",
          "The vehicle stops in the same place at the same time each day for about twenty minutes."),
   clue:true, why:T("ရုပ်ပိုင်းဆိုင်ရာ pattern of life။ Bluetooth က အကွာအဝေး တိုတယ် — ဒါကြောင့် ဘယ်အချိန် ဘယ်နေရာ ဆိုတာ သိဖို့ လိုတယ်။",
                    "Physical pattern of life. Bluetooth is short range, so the attack needs to know exactly when and where.")},
  {src:"CONCEPT", handle:"HID trust model", stamp:"reference",
   note:T("ကွန်ပျူတာသည် <b>keyboard မှ ဝင်လာသော input ကို အမြဲ ယုံကြည်သည်</b>။\nအဘယ်ကြောင့်ဆိုသော် ၎င်းသည် “အသုံးပြုသူ ကိုယ်တိုင် ရိုက်နေသည်” ဟု ယူဆလို့။\n\n→ ထို့ကြောင့် antivirus သည် keyboard input ကို မစစ်ပါ",
          "A computer <b>always trusts keyboard input</b>,\nbecause it assumes \"the user is typing this\".\n\n→ which is why antivirus never inspects it"),
   clue:true, why:T("ဒါက L08 (Rubber Ducky) နဲ့ တူညီတဲ့ အခြေခံ ချို့ယွင်းချက်။ input device ကို ယုံကြည်မှုက attack surface တစ်ခု။",
                    "The same underlying flaw as L08. Trust in input devices is itself attack surface.")},
  {src:"ARCH", handle:"prison network map", stamp:"post-incident",
   term:T("vehicle laptop\n   └─ cellular VPN\n        └─ <b>prison core network</b>\n             ├─ door control system\n             ├─ CCTV\n             └─ inmate records\n\n→ jump host မရှိ · segmentation မရှိ · MFA မရှိ",
          "vehicle laptop\n   └─ cellular VPN\n        └─ <b>prison core network</b>\n             ├─ door control system\n             ├─ CCTV\n             └─ inmate records\n\n→ no jump host · no segmentation · no MFA"),
   clue:true, why:T("ဒါက တကယ့် ချို့ယွင်းချက်။ ကားထဲက laptop တစ်လုံးက critical control system အားလုံးကို တိုက်ရိုက် မြင်နေတယ်။",
                    "The real flaw: one laptop in a car has direct line of sight to every critical control system.")},
  {src:"NOISE", handle:"vehicle description", stamp:"—",
   body:T("ကား၏ အရောင်၊ မော်ဒယ်၊ နံပါတ်ပြား","Colour, model and plate of the vehicle."),
   clue:false, why:T("ဒီအဆင့်မှာ မလိုအပ်။","Not needed at this stage.")},
  {src:"NOISE", handle:"weather log", stamp:"—",
   body:T("ထိုရက်များ၏ ရာသီဥတု မှတ်တမ်း","Weather records for those days."),
   clue:false, why:T("noise။","Noise.")}
 ],
 questions:[
  {type:"single", q:T("Bluetooth keyboard က ဘာကြောင့် ဝင်ပေါက် ဖြစ်လာသလဲ?","Why is the Bluetooth keyboard a way in?"),
   options:[
    T("ကွန်ပျူတာက HID (keyboard) input ကို အတည်ပြုစရာမလိုဘဲ ယုံကြည်လို့","Because the computer trusts HID input without validating it"),
    T("Bluetooth မှာ encryption လုံးဝ မရှိလို့","Because Bluetooth has no encryption at all"),
    T("keyboard မှာ virus ရှိလို့","Because the keyboard is infected"),
    T("laptop က password မရှိလို့","Because the laptop has no password")
   ], answer:[0],
   explain:T("ပြဿနာက Bluetooth encryption မဟုတ်ဘူး — <b>ယုံကြည်မှု မော်ဒယ်</b>။ keyboard အဖြစ် လက်ခံခံရပြီးရင် ရိုက်ထည့်သမျှက အသုံးပြုသူရဲ့ လုပ်ဆောင်ချက် ဖြစ်သွားတယ်။",
             "The problem isn't Bluetooth crypto, it's the <b>trust model</b>. Once accepted as a keyboard, everything typed counts as the user's own action.")},
  {type:"single", q:T("ဤဖြစ်ရပ်၏ အကြီးမားဆုံး architecture ချို့ယွင်းချက်က ဘာလဲ?","What is the biggest architectural flaw here?"),
   options:[
    T("ကွင်းဆင်း device တစ်လုံးမှ critical control system သို့ တိုက်ရိုက် ရောက်ရှိနိုင်ခြင်း","A single field device has direct reach into critical control systems"),
    T("ကား၌ laptop ထားရှိခြင်း","Keeping a laptop in a vehicle"),
    T("cellular လိုင်း အသုံးပြုခြင်း","Using a cellular link"),
    T("ဝန်ထမ်းက Bluetooth keyboard သုံးခြင်း","The officer using a Bluetooth keyboard")
   ], answer:[0],
   explain:T("device တစ်လုံး ကျဆုံးတာက မလွှဲမရှောင်သာ။ ဒါပေမဲ့ device တစ်လုံး ကျဆုံးရုံနဲ့ တံခါးထိန်းချုပ်မှု စနစ်တစ်ခုလုံး ကျဆုံးသွားတာက <b>ဒီဇိုင်း</b> ချို့ယွင်းချက်။ ဒါကို blast radius လို့ခေါ်တယ်။",
             "One device getting compromised is inevitable. One device taking down the entire door control system is a <b>design</b> failure. That's blast radius.")}
 ],
 reality:T(
  "<b>ရောပြွမ်း။</b> Bluetooth scanning နှင့် HID spoofing ကိရိယာများ (btscanner, spooftooph, Ubertooth) သည် တကယ်ရှိသည်။ သို့သော် ခေတ်သစ် Bluetooth pairing (Secure Simple Pairing/LE Secure Connections) တွင် ဤသို့ လွယ်ကူစွာ အတုပြုလုပ်၍ မရတော့ပါ။ ထို့အပြင် တကယ့် အကျဉ်းထောင် တံခါးထိန်းချုပ်မှုစနစ်များသည် ယေဘုယျအားဖြင့် <b>air-gapped</b> ဖြစ်ပြီး၊ တစ်ချိန်တည်း အခန်းအားလုံး ဖွင့်၍မရအောင် ရုပ်ပိုင်းဆိုင်ရာ interlock များ ရှိသည်။",
  "<b>Mixed.</b> Bluetooth scanning and HID spoofing tools (btscanner, spooftooph, Ubertooth) are real. But modern pairing — Secure Simple Pairing and LE Secure Connections — makes this kind of impersonation much harder. And real prison door control is generally <b>air-gapped</b>, with physical interlocks that prevent opening every cell at once."),
 defense:{title:T("ခုခံနည်း — Blast radius ကို ချုံ့ပါ","Defence — shrink the blast radius"), points:[
  T("<b>Bluetooth discoverable mode ကို ပိတ်ပါ</b>။ မလိုအပ်လျှင် Bluetooth ကိုယ်တိုင်ကို ပိတ်ပါ။",
    "<b>Turn off Bluetooth discoverability</b> — and Bluetooth itself where it isn't needed."),
  T("အရေးကြီး endpoint များတွင် <b>USB/HID device allowlist</b> နှင့် MDM မူဝါဒ ချမှတ်ပါ။",
    "Enforce a <b>USB/HID allowlist</b> and MDM policy on sensitive endpoints."),
  T("<b>Segmentation + jump host</b> — ကွင်းဆင်း device မှ core system သို့ တိုက်ရိုက် လမ်းကြောင်း မထားပါနှင့်။",
    "<b>Segmentation plus a jump host</b> — never leave a direct path from field device to core."),
  T("life-safety control system များ (တံခါး၊ မီး၊ ဓာတ်လှေကား) ကို <b>ရုပ်ပိုင်းဆိုင်ရာ interlock</b> ဖြင့် ကာကွယ်ပါ — software တစ်ခုတည်းကို မအားကိုးပါနှင့်။",
    "Protect life-safety systems (doors, fire, lifts) with <b>physical interlocks</b> — never software alone."),
  T("ကွင်းဆင်း device များအတွက် <b>device attestation + MFA</b>။","<b>Device attestation and MFA</b> for field endpoints.")
 ]}
},

/* ================= L05 ================= */
{
 code:"L05", ep:"eps1.9_zer0-day.avi", tags:["NETWORK","OPSEC"],
 title:T("Five/Nine — ဒေတာ ပျောက်ကွယ်ခြင်း","THE BACKUP THAT WASN'T"),
 brief:T(
  "တိုက်ခိုက်မှုကြီးရဲ့ နေ့။ ဒါပေမဲ့ ဒီ level မှာ ခင်ဗျားက fsociety မဟုတ်ဘူး — <b>E Corp ရဲ့ incident response အဖွဲ့</b> ဝင်တစ်ယောက်။\n\nဘာဖြစ်သွားလဲ ပြန်တည်ဆောက်ပြီး၊ ဘယ်အဆင့်မှာ ရပ်တန့်နိုင်ခဲ့လဲ ဆုံးဖြတ်ပါ။",
  "The day of the big one. Except here you're not fsociety — you're on <b>E Corp's incident response team</b>.\n\nReconstruct what happened, and identify where it could have been stopped."),
 hint:T("DDoS က တစ်ခါတလေ ရည်မှန်းချက် မဟုတ်ဘူး — မီးခိုးလုံးပဲ။ SOC က ဘယ်ဟာကို ကြည့်နေချိန်မှာ ဘာဖြစ်နေလဲ?",
        "A DDoS is sometimes not the goal — it's the smoke. While the SOC watches one thing, what's happening elsewhere?"),
 feed:[
  {src:"ALERT", handle:"volumetric DDoS", stamp:"T-0",
   term:T("inbound: <b>~1.2 Tbps</b>  (edge saturated)\nSOC status: ALL HANDS · war room opened\nduration: 4h 20m\n\n→ လူအင်အားနှင့် အာရုံစိုက်မှု အားလုံး edge သို့ ရွှေ့သွားသည်",
          "inbound: <b>~1.2 Tbps</b>  (edge saturated)\nSOC status: ALL HANDS · war room opened\nduration: 4h 20m\n\n→ every analyst and every eye moves to the edge"),
   clue:true, why:T("DDoS က ဒီမှာ ရည်မှန်းချက် မဟုတ်ဘူး — <b>အာရုံလွှဲ</b> တာ။ SOC က တံခါးဝကို ကြည့်နေချိန်မှာ တကယ့်အလုပ်က အထဲမှာ ဖြစ်နေတယ်။",
                    "The DDoS isn't the objective — it's <b>misdirection</b>. While the SOC watches the doorway, the real work happens inside.")},
  {src:"FORENSIC", handle:"dwell time", stamp:"post-incident",
   term:T("first implant timestamp:  <b>T-71 days</b>\ndetection timestamp:      T-0\n\ndwell time = <b>71 days</b>\n(industry median: 10–20 days)",
          "first implant timestamp:  <b>T-71 days</b>\ndetection timestamp:      T-0\n\ndwell time = <b>71 days</b>\n(industry median: 10–20 days)"),
   clue:true, why:T("တိုက်ခိုက်မှုက အဲဒီနေ့မှာ မစခဲ့ဘူး — ရက် ၇၁ ကြာ အထဲမှာ ရှိနေခဲ့တယ်။ dwell time က incident response ရဲ့ အရေးအကြီးဆုံး တိုင်းတာချက်။",
                    "The attack didn't start that day — it had been inside for 71 days. Dwell time is the single most telling IR metric.")},
  {src:"FORENSIC", handle:"encryption event", stamp:"T-0 +02:40",
   term:T("scope:  production DB + file shares + <b>online backup targets</b>\nmethod: strong symmetric encryption\nkeys:   <b>destroyed / never retained</b>\n\n→ ဤသည်မှာ ငွေညှစ်မှု မဟုတ် — <b>ဖျက်ဆီးမှု</b>",
          "scope:  production DB + file shares + <b>online backup targets</b>\nmethod: strong symmetric encryption\nkeys:   <b>destroyed / never retained</b>\n\n→ this is not extortion — it's <b>destruction</b>"),
   clue:true, why:T("key ကို မသိမ်းထားဘူးဆိုတာက ransomware မဟုတ်ဘဲ wiper ဖြစ်ကြောင်း ပြတယ်။ ransomware ဆို ငွေယူဖို့ key လိုတယ်။",
                    "Not retaining keys proves this is a wiper, not ransomware. Ransomware needs the key to get paid.")},
  {src:"FORENSIC", handle:"backup posture", stamp:"assessment",
   note:T("backup ရှိသည် — သို့သော်:\n · online / network-reachable (တိုက်ခိုက်သူ ရောက်နိုင်)\n · offsite မိတ္တူ <b>တစ်နေရာတည်း</b> တွင် စုစည်း\n · <b>restore test ကို ၂ နှစ်ကျော် မလုပ်ခဲ့</b>\n · immutable / offline မိတ္တူ မရှိ",
          "Backups existed — but:\n · online and network-reachable (so the attacker reached them)\n · offsite copies all in <b>one location</b>\n · <b>no restore test in over two years</b>\n · no immutable or offline copy"),
   clue:true, why:T("“backup ရှိတယ်” နဲ့ “ပြန်ရနိုင်တယ်” က မတူဘူး။ စမ်းသပ်မထားတဲ့ backup က backup မဟုတ်ဘူး — မျှော်လင့်ချက်ပဲ။",
                    "\"We have backups\" and \"we can recover\" are different claims. An untested backup isn't a backup, it's a hope.")},
  {src:"NOISE", handle:"market reaction", stamp:"—",
   body:T("ကုမ္ပဏီ၏ ရှယ်ယာဈေးနှုန်း ကျဆင်းမှု ဇယား","Chart of the share price collapse."),
   clue:false, why:T("ရလဒ်ပဲ — အကြောင်းရင်း မဟုတ်။ incident response မှာ အကြောင်းရင်းကို ရှာရမယ်။",
                     "That's a consequence, not a cause. IR chases causes.")},
  {src:"NOISE", handle:"press statement", stamp:"—",
   body:T("“အလွန်ခေတ်မီသော တိုက်ခိုက်မှုတစ်ခု ဖြစ်ပါသည်။”","\"This was a highly sophisticated attack.\""),
   clue:false, why:T("“ခေတ်မီတယ်” ဆိုတာ အများအားဖြင့် “ကျွန်တော်တို့ အခြေခံတွေ မလုပ်ခဲ့ဘူး” ရဲ့ အလှဆင်ထားတဲ့ ပုံစံ။",
                     "\"Sophisticated\" is usually a dressed-up way of saying \"we skipped the basics\".")}
 ],
 questions:[
  {type:"single", q:T("DDoS ရဲ့ တကယ့် ရည်ရွယ်ချက်က ဘာလဲ?","What was the DDoS actually for?"),
   options:[
    T("တစ်ပြိုင်နက် ဖြစ်ပွားနေသော တကယ့်လုပ်ဆောင်ချက်မှ အာရုံလွှဲရန်","To divert attention from the real operation running at the same time"),
    T("server များကို အပြီးတိုင် ဖျက်ဆီးရန်","To permanently destroy the servers"),
    T("ဒေတာကို ခိုးယူရန်","To exfiltrate data"),
    T("ငွေတောင်းခံရန်","To demand a ransom")
   ], answer:[0],
   explain:T("ဒါက တကယ့် ဖြစ်ရပ်တွေမှာ ပုံမှန် နည်းဗျူဟာ — DDoS ဖြစ်နေချိန်မှာ SOC ရဲ့ အာရုံ ၁၀၀% က edge ပေါ်ရောက်သွားပြီး၊ တခြား alert တွေ လျစ်လျူရှုခံရတယ်။",
             "This is a standard real-world tactic. During a DDoS the SOC's full attention is at the edge, and other alerts get triaged away.")},
  {type:"single", q:T("backup ရှိလျက်နဲ့ ဘာကြောင့် ပြန်မရသလဲ?","Why couldn't they recover despite having backups?"),
   options:[
    T("backup များသည် တိုက်ခိုက်သူ ရောက်ရှိနိုင်သော network ပေါ်တွင်ရှိပြီး၊ restore ကို တစ်ခါမှ မစမ်းသပ်ခဲ့လို့",
      "The backups sat on a network the attacker could reach, and restore was never tested"),
    T("backup software က ဈေးကြီးလို့","The backup software was expensive"),
    T("tape များ ဟောင်းနွမ်းလို့","The tapes were degraded"),
    T("ဝန်ထမ်းများ မလုံလောက်လို့","They were understaffed")
   ], answer:[0],
   explain:T("ဒီနေ့ ransomware အဖွဲ့တိုင်းက <b>backup ကို အရင် ရှာဖျက်တယ်</b>။ online backup က တိုက်ခိုက်မှုရဲ့ အပိုင်းတစ်ခုသာ ဖြစ်သွားတယ်။",
             "Every modern ransomware crew <b>hunts the backups first</b>. An online backup just becomes part of the blast radius.")},
  {type:"multi", q:T("“3-2-1-1-0” backup စည်းမျဉ်း၏ အစိတ်အပိုင်းများကို ရွေးပါ","Select the components of the 3-2-1-1-0 backup rule"),
   options:[
    T("မိတ္တူ ၃ ခု","3 copies"),
    T("မီဒီယာ အမျိုးအစား ၂ မျိုး","2 different media types"),
    T("offsite ၁ ခု","1 offsite"),
    T("offline သို့မဟုတ် immutable ၁ ခု","1 offline or immutable"),
    T("restore စမ်းသပ်မှုတွင် အမှား <b>၀</b> ခု","<b>0</b> errors on restore testing"),
    T("cloud provider ၅ ခု","5 cloud providers")
   ], answer:[0,1,2,3,4],
   explain:T("နောက်ဆုံး “၀” က အရေးအကြီးဆုံး — <b>restore ကို တကယ် စမ်းသပ်ခြင်း</b>။ ဒါမလုပ်ဘဲ ကျန်တာအားလုံး လုပ်ထားလည်း အလဟဿ။",
             "The final zero matters most — <b>actually testing the restore</b>. Without it, everything else is decoration.")}
 ],
 reality:T(
  "<b>ရောပြွမ်း။</b> နည်းဗျူဟာ — အာရုံလွှဲ DDoS၊ ရေရှည် dwell time၊ backup ကို ဦးစွာ ပစ်မှတ်ထားခြင်း၊ key ဖျက်ဆီးခြင်း — အားလုံး တကယ့် ransomware/wiper ဖြစ်ရပ်များနှင့် ကိုက်ညီသည် (NotPetya 2017, Maersk ကို ရက်အနည်းငယ်အတွင်း ရပ်တန့်စေခဲ့)။ သို့သော် <b>ကမ္ဘာ့ချေးငွေမှတ်တမ်း တစ်ညအတွင်း လုံးဝ ပျောက်ကွယ်ခြင်း</b>ကတော့ မဖြစ်နိုင်ပါ — ငွေရေးကြေးရေး ဒေတာသည် ဘဏ်များ၊ ကြားခံအဖွဲ့အစည်းများ၊ စည်းမျဉ်းထိန်းသိမ်းသူများတွင် အလွှာများစွာ မိတ္တူ ရှိနေသည်။",
  "<b>Mixed.</b> The tradecraft — diversionary DDoS, long dwell time, backups targeted first, keys destroyed — matches real ransomware and wiper incidents (NotPetya in 2017 halted Maersk within days). But <b>erasing global debt records overnight</b> is not realistic: financial data is mirrored across banks, clearing houses and regulators in many redundant layers."),
 defense:{title:T("ခုခံနည်း — ပြန်လည်ရယူနိုင်မှုသာ အရေးကြီး","Defence — recoverability is the only metric"), points:[
  T("<b>Immutable / offline backup</b> အနည်းဆုံး တစ်ခု — network မှ လုံးဝ မရောက်နိုင်သော မိတ္တူ။",
    "At least one <b>immutable or offline backup</b> — a copy the network genuinely cannot reach."),
  T("<b>Restore drill</b> — အနည်းဆုံး ၆ လတစ်ကြိမ်။ backup ရှိသည်ဟု မယူဆဘဲ တကယ် ပြန်ဆွဲကြည့်ပါ။",
    "<b>Restore drills</b> at least twice a year. Don't assume — actually pull the data back."),
  T("DDoS ဖြစ်နေချိန်တွင် <b>ကျန် alert များကို လျစ်လျူမရှုပါနှင့်</b> — playbook ထဲတွင် ဤအချက်ကို ရေးထည့်ပါ။",
    "During a DDoS, <b>do not deprioritise other alerts</b> — write that line into the playbook."),
  T("<b>Dwell time</b> ကို တိုင်းတာပါ။ EDR + log retention + threat hunting မရှိလျှင် ရက် ၇၁ ကို ဘယ်တော့မှ မမြင်ရပါ။",
    "Measure <b>dwell time</b>. Without EDR, log retention and threat hunting you will never see day 71."),
  T("backup account များကို <b>သီးခြား credential</b> ဖြင့် ခွဲထားပါ — domain admin ကျဆုံးလျှင် backup မပါသွားစေရန်။",
    "Keep backup systems on <b>separate credentials</b> so a domain admin compromise doesn't take them too.")
 ]}
},

/* ================= L06 ================= */
{
 code:"L06", ep:"eps2.0_unm4sk", tags:["NETWORK","PHYSICAL"],
 title:T("အိမ်က ရန်သူဖြစ်လာချိန်","THE SMART HOME"),
 brief:T(
  "fsociety က ရှေ့နေချုပ်တစ်ဦးရဲ့ အိမ်ကို လိုချင်တယ် — ဒါပေမဲ့ တံခါးဖောက်တာ မဟုတ်။ သူမကို <b>အိမ်ကနေ ထွက်သွားအောင်</b> လုပ်တာ။\n\nမီး၊ အသံစနစ်၊ အပူချိန်၊ ရေပူအေးစနစ် — အားလုံးက အင်တာနက်နဲ့ ချိတ်ထားတယ်။",
  "fsociety wants a general counsel's house — but not by breaking in. By making her <b>leave</b>.\n\nLights, audio, heating, hot water — all of it is on the internet."),
 hint:T("IoT device တွေရဲ့ အားနည်းချက်က အများအားဖြင့် ရှုပ်ထွေးတဲ့ အရာမဟုတ်ဘူး — ဘူးထဲကနေ ထွက်လာကတည်းက ပါလာတဲ့ အရာပဲ။",
        "IoT weaknesses are rarely exotic — they usually ship in the box."),
 feed:[
  {src:"DEVICE", handle:"smart hub", stamp:"scan",
   term:T("model:  home automation hub\nauth:   <b>default credentials unchanged</b>\nfw:     3 versions behind (known CVEs)\nvlan:   <b>same as laptops, phones, NAS</b>",
          "model:  home automation hub\nauth:   <b>default credentials unchanged</b>\nfw:     3 versions behind (known CVEs)\nvlan:   <b>same as laptops, phones, NAS</b>"),
   clue:true, why:T("default credential + firmware ဟောင်း + segmentation မရှိ — IoT ဖောက်ထွင်းမှု အများစုရဲ့ တူညီတဲ့ ပုံစံ။",
                    "Default credentials, stale firmware, no segmentation — the standard shape of almost every IoT compromise.")},
  {src:"NETWORK", handle:"router config", stamp:"scan",
   term:T("UPnP: <b>ENABLED</b>\nauto-forwarded ports: 7\nremote admin: <b>ENABLED</b> (WAN side)\n\n→ device များက firewall တွင် မိမိဘာသာ အပေါက်ဖောက်နိုင်သည်",
          "UPnP: <b>ENABLED</b>\nauto-forwarded ports: 7\nremote admin: <b>ENABLED</b> (WAN side)\n\n→ devices can punch their own holes in the firewall"),
   clue:true, why:T("UPnP က device တွေကို firewall မှာ port ဖွင့်ခွင့် ပေးလိုက်တာ — အသုံးပြုသူ မသိဘဲ။ အိမ်သုံး router အများစုမှာ default အနေနဲ့ ဖွင့်ထားတယ်။",
                    "UPnP lets devices open firewall ports without the owner knowing. Most home routers ship with it enabled.")},
  {src:"OSINT", handle:"exposure search", stamp:"public index",
   body:T("အများပြည်သူ ရှာဖွေနိုင်သော device ညွှန်းကိန်း (Shodan ကဲ့သို့) တွင် ဤအိမ်၏ hub သည် <b>အင်တာနက်မှ တိုက်ရိုက် မြင်နိုင်သည်</b>။",
          "In public device indexes (Shodan and similar) this house's hub is <b>directly visible from the internet</b>."),
   clue:true, why:T("အင်တာနက်နဲ့ ချိတ်ထားတဲ့ device တိုင်းက ရှာဖွေနိုင်တဲ့ ညွှန်းကိန်းတွေမှာ ပါဝင်နေတယ် — “ငါ့ကို ဘယ်သူ ရှာမလဲ” ဆိုတာ မှားယွင်းတဲ့ ယူဆချက်။",
                    "Anything on the internet is already indexed. \"Why would anyone look for me?\" is a broken assumption.")},
  {src:"ARCH", handle:"single point of control", stamp:"assessment",
   note:T("hub တစ်ခုတည်းက ထိန်းချုပ်သည်:\n · မီးအလင်းရောင်နှင့် ကာလာ\n · အသံစနစ်နှင့် တီဗီ\n · အပူချိန်\n · <b>လုံခြုံရေး အချက်ပေးစနစ်</b>\n · ရေပူအေး ထိန်းညှိမှု",
          "One hub controls:\n · lighting and colour\n · audio and TV\n · heating\n · <b>the security alarm</b>\n · hot water"),
   clue:true, why:T("အဆင်ပြေမှုအတွက် အားလုံးကို တစ်နေရာမှာ စုထားတာက တစ်ချိန်တည်းမှာ ချို့ယွင်းချက် တစ်ခုတည်း ဖန်တီးလိုက်တာ။ လုံခြုံရေးစနစ်ကို ဒီထဲ ထည့်တာက အန္တရာယ် အကြီးဆုံး။",
                    "Convenience centralisation creates a single point of failure. Putting the alarm inside it is the worst part.")},
  {src:"NOISE", handle:"interior design", stamp:"—",
   body:T("အိမ်၏ ဒီဇိုင်း၊ ပရိဘောဂ ဓာတ်ပုံများ","Interior design and furniture photos."),
   clue:false, why:T("noise။","Noise.")},
  {src:"NOISE", handle:"neighbourhood stats", stamp:"—",
   body:T("ရပ်ကွက်၏ ရာဇဝတ်မှု စာရင်းအင်း","Local crime statistics."),
   clue:false, why:T("ဒီတိုက်ခိုက်မှုက ရုပ်ပိုင်းဆိုင်ရာ ဖောက်ထွင်းမှု မဟုတ်ဘူး။","This isn't a physical burglary.")}
 ],
 questions:[
  {type:"multi", q:T("ဤ hack ကို ဖြစ်နိုင်စေသည့် အကြောင်းရင်းများကို ရွေးပါ","Select what made this hack possible"),
   options:[
    T("မပြောင်းလဲထားသော default credentials","Unchanged default credentials"),
    T("အင်တာနက်မှ တိုက်ရိုက် ရောက်ရှိနိုင်ခြင်း (UPnP / remote admin)","Direct internet reachability (UPnP / remote admin)"),
    T("firmware အဆင့်မြှင့်မှု မလုပ်ခြင်း","Firmware never updated"),
    T("IoT နှင့် ကိုယ်ရေးကိရိယာများ တူညီသော network ပေါ်တွင် ရှိခြင်း","IoT sharing a network with personal devices"),
    T("အိမ်၏ တံခါးသော့ အားနည်းခြင်း","A weak front door lock")
   ], answer:[0,1,2,3],
   explain:T("ဒီလေးခုက IoT ဖောက်ထွင်းမှု အများစုရဲ့ တူညီတဲ့ အခြေခံ။ ၂၀၁၆ Mirai botnet က ဒီထဲက ပထမတစ်ခုတည်းနဲ့ device သန်းချီ သိမ်းပိုက်ခဲ့တာ။",
             "These four underpin most IoT compromises. The 2016 Mirai botnet took over millions of devices using only the first one.")},
  {type:"single", q:T("အိမ်တွင်း အကောင်းဆုံး တစ်ဆင့်တည်းသော တန်ပြန်နည်းက ဘာလဲ?","What's the single best control at home?"),
   options:[
    T("IoT device များအတွက် သီးခြား network (guest VLAN/SSID) ခွဲထားခြင်း","Put IoT devices on their own network (guest VLAN/SSID)"),
    T("router ကို ပိုမြန်တဲ့ မော်ဒယ် ပြောင်းခြင်း","Buy a faster router"),
    T("antivirus ထည့်သွင်းခြင်း","Install antivirus"),
    T("wifi password ကို ရှည်အောင် လုပ်ခြင်း","Make the wifi password longer")
   ], answer:[0],
   explain:T("IoT ကို ခွဲထားလိုက်ရင် device တစ်ခု ကျဆုံးလည်း laptop၊ NAS၊ ဖုန်းတွေဆီ မကူးနိုင်တော့ဘူး။ router အများစုမှာ guest network feature ရှိပြီးသား — မိနစ် ၅ နဲ့ လုပ်လို့ရတယ်။",
             "Separating IoT means one compromised gadget can't reach your laptop, NAS or phone. Most routers already have a guest network — it's a five-minute change.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — မြင့်။</b> IoT ဖောက်ထွင်းမှုသည် ခေတ်ပြိုင်ဖြစ်ရပ်များနှင့် ကိုက်ညီသည် — ၂၀၁၆ Mirai botnet သည် default credentials သာ အသုံးပြု၍ device သန်းပေါင်းများစွာကို သိမ်းပိုက်ခဲ့သည်။ smart lock, camera, thermostat များကို အဝေးမှ ထိန်းချုပ်နိုင်သော ဖြစ်ရပ်များ မှတ်တမ်းတင်ထားသည်။ <b>ရေပူချိန်ဖြင့် ထိခိုက်စေခြင်း</b> ကဲ့သို့ အစွန်းရောက် အသုံးချမှုကတော့ device အများစုတွင် ရုပ်ပိုင်းဆိုင်ရာ ကန့်သတ်ချက် (thermostatic mixing valve) များကြောင့် ခက်ခဲသည်။",
  "<b>Plausibility: high.</b> This tracks real incidents — the 2016 Mirai botnet enslaved millions of devices using default credentials alone, and remote takeover of smart locks, cameras and thermostats is well documented. The extreme use — <b>scalding via water temperature</b> — is harder in practice, since most installations have a physical thermostatic mixing valve."),
 defense:{title:T("ခုခံနည်း — IoT ကို သီးခြားထားပါ","Defence — isolate the gadgets"), points:[
  T("<b>Guest/IoT VLAN သို့မဟုတ် သီးခြား SSID</b> ဖန်တီးပါ။ device အားလုံးကို အဲဒီမှာ ထားပါ။",
    "Create a <b>guest/IoT VLAN or separate SSID</b> and put every gadget on it."),
  T("device တိုင်း၏ <b>default password ကို ပြောင်းပါ</b>။ ဤတစ်ခုတည်းက အန္တရာယ်အများစုကို ဖယ်ရှားသည်။",
    "<b>Change every default password.</b> This alone removes most of the risk."),
  T("router တွင် <b>UPnP နှင့် WAN-side remote admin ကို ပိတ်ပါ</b>။",
    "Disable <b>UPnP and WAN-side remote admin</b> on the router."),
  T("<b>Firmware auto-update</b> ဖွင့်ပါ။ update မရတော့သော device များကို အသုံးမပြုတော့ပါနှင့်။",
    "Enable <b>firmware auto-update</b>, and retire devices that no longer get updates."),
  T("လုံခြုံရေး အချက်ပေးစနစ်ကို <b>အဆင်ပြေမှု hub နှင့် မတွဲပါနှင့်</b> — အရေးအကြီးဆုံး စနစ်ကို အားအနည်းဆုံး စနစ်နှင့် မချိတ်ပါနှင့်။",
    "<b>Don't wire the alarm into the convenience hub</b> — never couple your most critical system to your weakest one."),
  T("cloud account များတွင် <b>MFA</b> — device က လုံခြုံလည်း account ကျဆုံးလျှင် အတူတူပင်။",
    "<b>MFA on the cloud accounts</b> — a secure device with a compromised account is still compromised.")
 ]}
},

/* ================= L07 ================= */
{
 code:"L07", ep:"eps2.6_succ3ss0r.p12", tags:["NETWORK","PHYSICAL"],
 title:T("အတုအယောင် တာဝါတိုင်","THE FEMTOCELL"),
 brief:T(
  "FBI အဖွဲ့တစ်ခုလုံးရဲ့ ဖုန်းတွေကို တစ်ပြိုင်နက် နားထောင်ဖို့ — ဖုန်းတိုင်းကို hack လုပ်စရာ မလိုဘူး။ ဖုန်းတွေ ကိုယ်တိုင် လာချိတ်အောင် <b>လိုင်းအကောင်းဆုံး တာဝါတိုင်</b> တစ်ခု ဖြစ်အောင် လုပ်လိုက်ရုံပဲ။\n\nဒါက cellular network ရဲ့ အခြေခံ ယုံကြည်မှု ချို့ယွင်းချက်ကို အသုံးချတာ။",
  "To listen to an entire FBI floor at once, you don't hack every phone. You just become <b>the best signal in the room</b> and let them connect to you.\n\nThis exploits a foundational trust flaw in cellular networks."),
 hint:T("ဖုန်းက တာဝါတိုင်ကို ဘယ်လို ရွေးလဲ? ဘယ်တာဝါတိုင်က တကယ့် တာဝါတိုင်လဲ ဆိုတာ ဖုန်းက ဘယ်လို စစ်ဆေးလဲ?",
        "How does a phone choose a tower? And how does it check that a tower is genuine?"),
 feed:[
  {src:"DEVICE", handle:"femtocell", stamp:"deployed",
   note:T("Femtocell = အဆောက်အအုံအတွင်း လိုင်းကောင်းစေရန် operator က ပေးသော <b>ငယ်သော base station</b>။\n\nပြုပြင်ထားပါက — ဝန်းကျင်ရှိ ဖုန်းများကို <b>မိမိဘက်သို့ ဆွဲယူ</b> နိုင်သည်။",
          "A femtocell is a <b>miniature base station</b> operators hand out to improve indoor coverage.\n\nModified, it can <b>pull nearby phones onto itself</b>."),
   clue:true, why:T("တရားဝင် ပစ္စည်းတစ်ခုကို လက်နက်အဖြစ် ပြောင်းလိုက်တာ။ ဒါက “dual-use” hardware ရဲ့ ဥပမာ။",
                    "A legitimate piece of kit turned into a weapon — a classic dual-use hardware problem.")},
  {src:"CONCEPT", handle:"cellular trust model", stamp:"reference",
   note:T("ဖုန်းသည် <b>အားအကောင်းဆုံး signal</b> ကို ရွေးသည်။\nနည်းပညာဟောင်း (2G/GSM) တွင် — <b>ဖုန်းက network ကို authenticate မလုပ်ပါ</b>။\nnetwork ကသာ ဖုန်းကို စစ်သည် (one-way authentication)။\n\n→ ထို့ကြောင့် အတုအယောင် တာဝါတိုင်သည် အလုပ်ဖြစ်သည်",
          "A phone picks the <b>strongest signal</b>.\nIn legacy 2G/GSM the <b>phone does not authenticate the network</b>.\nOnly the network authenticates the phone — one-way authentication.\n\n→ which is exactly why fake towers work"),
   clue:true, why:T("ဒါက ဒီ level ရဲ့ အနှစ်ချုပ်။ ချို့ယွင်းချက်က device မှာ မဟုတ်ဘဲ <b>protocol ဒီဇိုင်း</b> မှာ။ ၁၉၉၀ ကတည်းက ပါလာတဲ့ အမွေအနှစ်။",
                    "This is the level in one line. The flaw isn't in the device, it's in the <b>protocol design</b> — inherited from the 1990s.")},
  {src:"CAPTURE", handle:"intercepted layer", stamp:"live",
   term:T("SMS (plaintext)          → <b>readable</b>\nvoice (2G fallback)      → <b>readable</b>\nHTTP traffic             → <b>readable</b>\n\nSignal / WhatsApp (E2E)  → ciphertext only\nHTTPS/TLS                → ciphertext only\nVPN tunnel               → ciphertext only",
          "SMS (plaintext)          → <b>readable</b>\nvoice (2G fallback)      → <b>readable</b>\nHTTP traffic             → <b>readable</b>\n\nSignal / WhatsApp (E2E)  → ciphertext only\nHTTPS/TLS                → ciphertext only\nVPN tunnel               → ciphertext only"),
   clue:true, why:T("ဒီဇယားက အဖြေကို တိုက်ရိုက် ပြထားတယ် — E2E encryption ရှိတဲ့ အလွှာက ကျန်နေတယ်။ ဒါကြောင့် SMS-based 2FA က မလုံခြုံဘူး။",
                    "The table hands you the answer — anything end-to-end encrypted survives. Which is exactly why SMS-based 2FA is weak.")},
  {src:"OPERATION", handle:"physical placement", stamp:"required",
   body:T("femtocell ကို ပစ်မှတ်နှင့် <b>နီးကပ်စွာ</b> (တိုက်ခန်း/အထပ်တွင်း) ထားရန် လိုအပ်သည်။",
          "The femtocell must sit <b>physically close</b> to the target — same floor or same suite."),
   clue:true, why:T("ဒါက ကန့်သတ်ချက်တစ်ခု — cellular attack တွေက ရုပ်ပိုင်းဆိုင်ရာ နီးကပ်မှု လိုတယ်။ ဒါကြောင့် ရုပ်ပိုင်းဆိုင်ရာ လုံခြုံရေးက cyber လုံခြုံရေးရဲ့ အစိတ်အပိုင်း။",
                    "That's a real constraint — cellular attacks need proximity. Which makes physical security part of cyber security.")},
  {src:"NOISE", handle:"office layout", stamp:"—",
   body:T("အထပ်၏ ရုံးခန်း အပြင်အဆင် ပုံကြမ်း","Floor plan sketch of the office."),
   clue:false, why:T("noise။","Noise.")},
  {src:"NOISE", handle:"phone models", stamp:"—",
   body:T("ဝန်ထမ်းများ အသုံးပြုသော ဖုန်းအမျိုးအစား စာရင်း","Inventory of staff handset models."),
   clue:false, why:T("ဒီတိုက်ခိုက်မှုက ဖုန်းအမျိုးအစားပေါ် မမူတည်ဘူး — network layer ကို တိုက်တာ။",
                     "The attack is handset-agnostic — it targets the network layer.")}
 ],
 questions:[
  {type:"single", q:T("ဖုန်းက ဘာကြောင့် အတုအယောင် တာဝါတိုင်ကို ချိတ်ဆက်သွားသလဲ?","Why do phones attach to a fake tower?"),
   options:[
    T("နည်းပညာဟောင်းများတွင် ဖုန်းက network ကို authenticate မလုပ်နိုင်ဘဲ၊ signal အားအကောင်းဆုံးကိုသာ ရွေးလို့",
      "Because on legacy standards the phone can't authenticate the network and simply picks the strongest signal"),
    T("ဖုန်းတွင် malware ရှိလို့","Because the phone is infected"),
    T("အသုံးပြုသူက ခွင့်ပြုလိုက်လို့","Because the user approved it"),
    T("SIM card ကို ပြောင်းထားလို့","Because the SIM was swapped")
   ], answer:[0],
   explain:T("ဒါက <b>one-way authentication</b> ရဲ့ အမွေ။ 3G/4G/5G မှာ mutual authentication ထည့်လာပေမဲ့၊ device အများစုက 2G ကို fallback အနေနဲ့ ခွင့်ပြုထားဆဲ — အဲဒါက အားနည်းချက် ကျန်နေစေတယ်။",
             "It's the legacy of <b>one-way authentication</b>. 3G/4G/5G added mutual authentication, but most devices still allow 2G fallback — which keeps the hole open.")},
  {type:"single", q:T("ဤတိုက်ခိုက်မှုကို ဘာက အထိရောက်ဆုံး တန်ပြန်နိုင်သလဲ?","What counters this most effectively?"),
   options:[
    T("end-to-end encryption (Signal ကဲ့သို့ app, HTTPS, VPN) — cellular အလွှာကို လုံးဝ မယုံခြင်း",
      "End-to-end encryption (Signal-class apps, HTTPS, VPN) — treating the cellular layer as untrusted"),
    T("ဖုန်းကို airplane mode ထားခြင်း","Keeping the phone in airplane mode"),
    T("SIM card အသစ် ဝယ်ခြင်း","Buying a new SIM"),
    T("ဖုန်းနံပါတ် ပြောင်းခြင်း","Changing the phone number")
   ], answer:[0],
   explain:T("အခြေခံသဘောတရား — <b>zero trust</b>။ သယ်ဆောင်ပေးတဲ့ လမ်းကြောင်းကို မယုံဘဲ၊ ဒေတာကိုယ်တိုင်ကို encrypt လုပ်ထားလိုက်ရင် လမ်းကြောင်း ကျဆုံးလည်း ဒေတာ လုံခြုံနေတယ်။",
             "The principle is <b>zero trust</b>: assume the transport is hostile and encrypt the payload, so a compromised path doesn't mean compromised data.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — မြင့်။</b> ၂၀၁၃ Black Hat တွင် သုတေသီများသည် femtocell တစ်ခုကို IMSI-catcher (stingray) အဖြစ် ပြုပြင်၍ ဝန်းကျင်ရှိ ဖုန်းများ၏ ခေါ်ဆိုမှုနှင့် SMS များကို ဖမ်းယူပြသခဲ့သည် — ရုပ်ရှင်၏ နည်းပညာအကြံပေးက ထိုသုတေသနမှ လှုံ့ဆော်မှု ရယူခဲ့ကြောင်း ဝန်ခံထားသည်။ IMSI-catcher များကို ဥပဒေစိုးမိုးရေးအဖွဲ့များ တကယ် အသုံးပြုသည်။ <b>ဖုန်းအားလုံးကို တစ်ပြိုင်နက် malware တင်နိုင်ခြင်း</b>ကတော့ ချဲ့ကားထားသည်။",
  "<b>Plausibility: high.</b> At Black Hat 2013 researchers demonstrated converting a femtocell into an IMSI-catcher (stingray) that intercepted nearby calls and texts — the show's technical consultant has credited that research as the inspiration. IMSI-catchers are genuinely used by law enforcement. <b>Pushing malware to every phone simultaneously</b> is the dramatised part."),
 defense:{title:T("ခုခံနည်း — လမ်းကြောင်းကို မယုံပါနှင့်","Defence — don't trust the transport"), points:[
  T("အရေးကြီး ဆက်သွယ်မှုအတွက် <b>E2E encrypted app</b> သုံးပါ။ SMS နှင့် ပုံမှန် ဖုန်းခေါ်ဆိုမှုကို လျှို့ဝှက်ချက်အတွက် မသုံးပါနှင့်။",
    "Use <b>end-to-end encrypted apps</b> for anything sensitive. Never treat SMS or a normal call as confidential."),
  T("<b>SMS ဖြင့် 2FA ကို ရှောင်ပါ</b> — authenticator app သို့မဟုတ် hardware key သုံးပါ။",
    "<b>Avoid SMS 2FA</b> — use an authenticator app or hardware key."),
  T("ဖုန်းတွင် <b>2G ကို ပိတ်ပါ</b> (Android တွင် ရနိုင်သည်၊ iOS တွင် Lockdown Mode)။",
    "<b>Disable 2G</b> where you can (available on Android; Lockdown Mode on iOS)."),
  T("အဖွဲ့အစည်းများ — <b>always-on VPN</b> နှင့် MDM မူဝါဒ။",
    "For organisations — <b>always-on VPN</b> and MDM policy."),
  T("အရေးကြီး အဆောက်အအုံများတွင် <b>ခွင့်ပြုချက်မရှိသော radio device</b> များအတွက် ရုပ်ပိုင်းဆိုင်ရာ စစ်ဆေးမှု။",
    "In sensitive facilities, physically sweep for <b>unauthorised radio devices</b>.")
 ]}
},

/* ================= L08 ================= */
{
 code:"L08", ep:"eps2.7_init5.fve", tags:["PHYSICAL","SOCIAL"],
 title:T("စက္ကန့် ၁၅ နဲ့ ရုံးခန်းတစ်ခု","THE USB THAT TYPES"),
 brief:T(
  "ဒီတစ်ခါ ဟက်ကာက ဘာမှ မတတ်ကျွမ်းဘူး — သူ့မှာ ရှိတာက <b>အခြားသူတစ်ယောက် ကြိုပြင်ပေးထားတဲ့ USB တစ်ချောင်း</b> နဲ့ ရုံးခန်းတစ်ခုထဲ တစ်မိနစ် အချိန်ပဲ။\n\nဒါက အခုခေတ် insider risk ရဲ့ ပုံစံအတိအကျ။",
  "This time the attacker has no technical skill at all — just <b>a USB stick someone else prepared</b> and about a minute alone in an office.\n\nThis is what modern insider risk actually looks like."),
 hint:T("ဒီတိုက်ခိုက်မှုမှာ နည်းပညာ အပိုင်းက တစ်ဝက်ပဲ။ ကျန်တစ်ဝက်က — အဲဒီအခန်းထဲ ဘယ်လို ရောက်သွားလဲ?",
        "The technical half is only half. The other half is — how did she get into that room?"),
 feed:[
  {src:"PRETEXT", handle:"diversion call", stamp:"T-90s",
   body:T("အတွင်းရေးမှူးထံ ဖုန်းခေါ်ဆိုပြီး အောက်ထပ် ဧည့်ခန်းသို့ ဆင်းလာစေရန် အကြောင်းပြချက် တစ်ခု ပေးလိုက်သည်။",
          "A phone call to the secretary gives her a reason to go down to reception."),
   clue:true, why:T("တိုက်ခိုက်မှုရဲ့ အစိတ်အပိုင်း အများစုက ကီးဘုတ်မှာ မဟုတ်ဘဲ ဖုန်းမှာ။ လူတစ်ယောက်ကို နေရာတစ်ခုကနေ ဖယ်လိုက်ရုံနဲ့ အခန်းက လွတ်သွားတယ်။",
                    "Most of this attack happens on the phone, not the keyboard. Move one person and the room empties.")},
  {src:"OBSERVATION", handle:"office state", stamp:"T-0",
   note:T("အခန်းတံခါး — <b>မသော့ခတ်ထား</b>\nကွန်ပျူတာ — <b>ဖွင့်ထားပြီး screen lock မလုပ်ထား</b>\nUSB port — <b>ဖွင့်ထား၊ ကန့်သတ်ချက်မရှိ</b>\nဧည့်သည် — <b>လိုက်ပါပို့ဆောင်သူ မရှိ</b>",
          "office door — <b>unlocked</b>\nworkstation — <b>logged in, no screen lock</b>\nUSB port — <b>open, unrestricted</b>\nvisitor — <b>unescorted</b>"),
   clue:true, why:T("လေးခုစလုံးက အခမဲ့ ပြင်ဆင်နိုင်တဲ့ အရာတွေ။ ဒီလေးခုထဲက တစ်ခုပဲ ရှိရင် တိုက်ခိုက်မှု အလုပ်မဖြစ်ဘူး။",
                    "All four are free to fix. Any single one of them would have broken the attack.")},
  {src:"DEVICE", handle:"HID-emulating USB", stamp:"the tool",
   note:T("ရုပ်ပိုင်းအားဖြင့် USB drive တစ်ချောင်းနှင့် တူသည်။\nသို့သော် ကွန်ပျူတာက ၎င်းကို <b>keyboard</b> အဖြစ် မြင်သည်။\n\nထည့်လိုက်သည်နှင့် ကြိုတင်သိမ်းထားသော လုပ်ဆောင်ချက်များကို\n<b>အလွန်မြန်စွာ ရိုက်ထည့်</b> သည်။",
          "Physically it looks like a USB drive.\nThe computer sees a <b>keyboard</b>.\n\nOn insertion it <b>types a stored sequence</b> extremely fast."),
   clue:true, why:T("ဒါက L04 နဲ့ တူညီတဲ့ ယုံကြည်မှု ချို့ယွင်းချက် — HID ကို ကွန်ပျူတာက အမြဲ ယုံတယ်။",
                    "Same trust flaw as L04 — computers always trust HID.")},
  {src:"CONCEPT", handle:"why AV misses it", stamp:"reference",
   note:T("antivirus သည် <b>ဖိုင်</b> နှင့် <b>လုပ်ဆောင်နေသော process</b> များကို စစ်သည်။\nကီးဘုတ်မှ ရိုက်ထည့်မှုကို မစစ်ပါ — ၎င်းသည် အသုံးပြုသူ၏ လုပ်ဆောင်ချက်ဟု ယူဆသည်။\n\n→ ထို့ကြောင့် ဤတိုက်ခိုက်မှုတွင် <b>malware ဖိုင် တစ်ခုမှ မလို</b>",
          "Antivirus inspects <b>files</b> and <b>running processes</b>.\nIt does not inspect keystrokes — those are assumed to be the user.\n\n→ so this attack needs <b>no malware file at all</b>"),
   clue:true, why:T("“antivirus ရှိတယ်” ဆိုတာ ဒီအမျိုးအစားကို ဘာမှ မကူညီဘူး။ ဒီအချက်က security control တွေရဲ့ ကန့်သတ်ချက်ကို နားလည်ဖို့ အရေးကြီးတယ်။",
                    "\"We have antivirus\" does nothing here. Understanding what each control actually covers matters.")},
  {src:"NOISE", handle:"office kitchen", stamp:"—",
   body:T("ကော်ဖီစက် နှင့် မီးဖိုချောင် အသေးစိတ်","Details of the coffee machine and kitchen."),
   clue:false, why:T("noise။","Noise.")},
  {src:"NOISE", handle:"building history", stamp:"—",
   body:T("အဆောက်အအုံ၏ သမိုင်းကြောင်း","History of the building."),
   clue:false, why:T("noise။","Noise.")}
 ],
 questions:[
  {type:"single", q:T("HID-emulating USB ကို antivirus က ဘာကြောင့် မတားနိုင်သလဲ?","Why doesn't antivirus stop an HID-emulating USB?"),
   options:[
    T("၎င်းသည် keyboard အဖြစ် ပြသပြီး၊ keyboard input ကို AV က မစစ်လို့","Because it presents as a keyboard, and AV doesn't inspect keystrokes"),
    T("၎င်းသည် encryption သုံးထားလို့","Because it's encrypted"),
    T("AV က USB ကို လုံးဝ မမြင်လို့","Because AV can't see USB devices"),
    T("USB က အလွန်မြန်လို့","Because it types too fast")
   ], answer:[0],
   explain:T("security control တိုင်းမှာ ယူဆချက်တစ်ခု ရှိတယ်။ AV ရဲ့ ယူဆချက်က “ဆိုးသောအရာက ဖိုင် သို့မဟုတ် process ဖြစ်မယ်” ဆိုတာ။ ဒီတိုက်ခိုက်မှုက အဲဒီယူဆချက်ကို ရှောင်လိုက်တာ — ဒါကို <b>living off the land</b> လို့ ခေါ်တယ်။",
             "Every control rests on an assumption. AV assumes bad things are files or processes. This sidesteps that assumption — the same idea as <b>living off the land</b>.")},
  {type:"multi", q:T("ဤတိုက်ခိုက်မှုကို ရပ်တန့်နိုင်မည့် control များကို ရွေးပါ","Select the controls that would have stopped this"),
   options:[
    T("အလိုအလျောက် screen lock (မိနစ် အနည်းငယ်အတွင်း)","Automatic screen lock after a few minutes"),
    T("USB device ထိန်းချုပ်မှု / HID allowlist","USB device control / HID allowlist"),
    T("ဧည့်သည် လိုက်ပါပို့ဆောင်ရေး မူဝါဒ","Visitor escort policy"),
    T("အရေးကြီး ရုံးခန်းများ သော့ခတ်ခြင်း","Locking sensitive offices"),
    T("မထင်မှတ်သော ဖုန်းခေါ်ဆိုမှုများကို out-of-band ပြန်စစ်ခြင်း","Verifying unexpected phone calls out-of-band"),
    T("antivirus signature ကို နေ့စဉ် အဆင့်မြှင့်ခြင်း","Updating antivirus signatures daily")
   ], answer:[0,1,2,3,4],
   explain:T("AV signature က ဒီမှာ အသုံးမဝင်ဘူး။ ကျန် ငါးခုက အားလုံး လုပ်ငန်းစဉ်နဲ့ configuration — ဈေးမကြီးပေမဲ့ လျစ်လျူရှုခံရဆုံး အရာတွေ။",
             "Signatures are irrelevant here. The other five are process and configuration — cheap, and the most commonly neglected.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — အလွန်မြင့်။</b> HID-emulating USB devices (Hak5 Rubber Ducky စသည်) သည် လွတ်လပ်စွာ ဝယ်ယူရရှိနိုင်ပြီး၊ penetration tester များ ပုံမှန် အသုံးပြုသည်။ ရုပ်ရှင်ထဲက စက္ကန့် ၁၅ ဆိုသည်မှာ ချုံ့ထားခြင်းဖြစ်ပြီး၊ တကယ်တမ်း ရလဒ်သည် စက်၏ configuration နှင့် ခွင့်ပြုချက်အဆင့်ပေါ် မူတည်သည်။ သို့သော် <b>အခြေခံသဘောတရားမှာ လုံးဝ မှန်ကန်သည်</b> — ရုပ်ပိုင်းဆိုင်ရာ ဝင်ရောက်ခွင့်ရလျှင် ကျန်တာ အများကြီး လွယ်သွားသည်။",
  "<b>Plausibility: very high.</b> HID-emulating USB devices (Hak5 Rubber Ducky and friends) are sold openly and used routinely by penetration testers. The show's fifteen seconds is compressed — real results depend on the machine's configuration and privilege level. But <b>the principle is exactly right</b>: physical access makes everything else far easier."),
 defense:{title:T("ခုခံနည်း — ရုပ်ပိုင်းဆိုင်ရာ = cyber","Defence — physical is cyber"), points:[
  T("<b>Auto screen-lock</b> ကို ၅ မိနစ် သို့မဟုတ် အောက်တွင် သတ်မှတ်ပါ။ ထွက်တိုင်း <kbd>Win+L</kbd> / <kbd>Ctrl+Cmd+Q</kbd>။",
    "Set <b>auto screen-lock</b> to five minutes or less. Lock manually every time you stand up: <kbd>Win+L</kbd> / <kbd>Ctrl+Cmd+Q</kbd>."),
  T("<b>USB device control</b> — endpoint မူဝါဒဖြင့် အသစ်ချိတ်သော HID device များကို ပိတ်ပင် သို့မဟုတ် အတည်ပြုခိုင်းပါ။",
    "<b>USB device control</b> — block or prompt on newly attached HID devices via endpoint policy."),
  T("<b>Escort policy</b> — ဧည့်သည်တိုင်းကို လိုက်ပါပို့ဆောင်ပါ။ badge မပါသူကို ယဉ်ကျေးစွာ မေးမြန်းရန် ဝန်ထမ်းများကို အားပေးပါ။",
    "<b>Escort policy</b> — accompany every visitor, and make it culturally safe to politely challenge anyone without a badge."),
  T("<b>Clean desk</b> — မှတ်စု၊ password၊ badge များကို စားပွဲပေါ် မထားပါနှင့်။",
    "<b>Clean desk</b> — no notes, passwords or badges left out."),
  T("<b>ဖုန်းခေါ်ဆိုမှုတိုင်းက အာရုံလွှဲမှု ဖြစ်နိုင်သည်</b> — မထင်မှတ်သော အရေးပေါ်ခေါ်ဆိုမှုပြီးနောက် ပတ်ဝန်းကျင်ကို ပြန်စစ်ရန် လေ့ကျင့်ပေးပါ။",
    "<b>Treat unexpected urgent calls as possible diversions</b> — train staff to re-check their surroundings afterwards.")
 ]}
},

/* ================= L09 ================= */
{
 code:"L09", ep:"Stage 2 (season 3)", tags:["PHYSICAL","OPSEC"],
 title:T("ဒစ်ဂျစ်တယ်က ရုပ်ဝတ္ထုဆီ","CYBER-PHYSICAL"),
 brief:T(
  "အဆင့်နှစ်က ဒေတာအကြောင်း မဟုတ်တော့ဘူး — <b>ရုပ်ဝတ္ထု</b> အကြောင်း။ စာရွက်စာတမ်း အားလုံးကို နေရာတစ်ခုတည်းသို့ စုစည်းစေပြီး၊ အဲဒီအဆောက်အအုံရဲ့ ရုပ်ပိုင်းဆိုင်ရာ စနစ်ကို လက်နက်အဖြစ် ပြောင်းလဲတာ။\n\nဒီ level မှာ ဆုံးဖြတ်ချက်တစ်ခုက ဘယ်လို ချို့ယွင်းချက် ဖြစ်လာလဲ ကြည့်ပါ။",
  "Stage 2 isn't about data any more — it's about <b>matter</b>. Get every paper record consolidated into one building, then weaponise that building's own systems.\n\nWatch how a single business decision becomes the vulnerability."),
 hint:T("တိုက်ခိုက်သူရဲ့ အကူအညီ အကြီးဆုံးက တစ်ခါတလေ ကုမ္ပဏီရဲ့ ကိုယ်ပိုင် စီမံခန့်ခွဲမှု ဆုံးဖြတ်ချက်ပဲ။",
        "Sometimes the attacker's biggest helper is the company's own management decision."),
 feed:[
  {src:"DECISION", handle:"records consolidation", stamp:"board approved",
   body:T("ကုန်ကျစရိတ် လျှော့ချရန်အတွက် စာရွက်စာတမ်း မှတ်တမ်းအားလုံးကို <b>အဆောက်အအုံတစ်ခုတည်း</b> သို့ စုစည်းရန် ဆုံးဖြတ်သည်။",
          "To cut costs, all paper records are to be consolidated into <b>a single facility</b>."),
   clue:true, why:T("ဒါက တိုက်ခိုက်မှု မဟုတ်ဘူး — စီးပွားရေး ဆုံးဖြတ်ချက်။ ဒါပေမဲ့ ဒါက <b>single point of failure</b> တစ်ခုကို ဖန်တီးလိုက်တာ။ တိုက်ခိုက်သူက ဒီဆုံးဖြတ်ချက်ကို လှုံ့ဆော်ပေးခဲ့တာ။",
                    "This isn't an attack, it's a business decision — but it manufactures a <b>single point of failure</b>. The attackers nudged it into existence.")},
  {src:"SYSTEM", handle:"backup power controller", stamp:"firmware",
   term:T("device:   UPS / battery management\nfirmware: <b>unsigned, remotely writable</b>\nnetwork:  reachable from corporate VLAN\nsafety:   <b>limits enforced in software only</b>\n\n→ ရုပ်ပိုင်းဆိုင်ရာ ကန့်သတ်ချက် (hardware interlock) မရှိ",
          "device:   UPS / battery management\nfirmware: <b>unsigned, remotely writable</b>\nnetwork:  reachable from corporate VLAN\nsafety:   <b>limits enforced in software only</b>\n\n→ no hardware interlock"),
   clue:true, why:T("ဒါက cyber-physical တိုက်ခိုက်မှုရဲ့ အနှစ်ချုပ် — လုံခြုံရေး ကန့်သတ်ချက်ကို software မှာပဲ ထားရင်၊ software ကို ထိန်းချုပ်နိုင်သူက ကန့်သတ်ချက်ကို ဖယ်နိုင်တယ်။",
                    "That's the essence of cyber-physical risk: if the safety limit lives only in software, whoever controls the software controls the limit.")},
  {src:"INSIDER", handle:"privileged access", stamp:"assessment",
   body:T("အတွင်းလူတစ်ဦးတွင် စနစ်များစွာသို့ ဝင်ရောက်ခွင့် ရှိပြီး၊ ၎င်း၏ လုပ်ဆောင်ချက်များကို <b>ဒုတိယလူတစ်ဦး၏ အတည်ပြုမှု မလိုအပ်</b> ပါ။",
          "One insider holds access across multiple systems, and their actions require <b>no second approver</b>."),
   clue:true, why:T("insider risk ရဲ့ အခြေခံ — လူတစ်ယောက်တည်းက အရေးကြီး ပြောင်းလဲမှုတစ်ခုကို လုပ်နိုင်တာ။",
                    "The core of insider risk — one person able to make a critical change alone.")},
  {src:"PROCESS", handle:"change control", stamp:"gap",
   note:T("firmware update များအတွက်:\n · ခွင့်ပြုချက် လုပ်ငန်းစဉ် <b>မရှိ</b>\n · integrity စစ်ဆေးမှု <b>မရှိ</b>\n · မှတ်တမ်းတင်ခြင်း <b>အနည်းငယ်သာ</b>\n · rollback အစီအစဉ် <b>မရှိ</b>",
          "For firmware updates:\n · <b>no</b> approval workflow\n · <b>no</b> integrity verification\n · <b>minimal</b> logging\n · <b>no</b> rollback plan"),
   clue:true, why:T("အန္တရာယ်ဟာ device မှာ မဟုတ်ဘဲ လုပ်ငန်းစဉ်မှာ။ ဘယ်သူ ဘာပြောင်းလဲ ဆိုတာ မသိရင် တိုက်ခိုက်မှုက ပုံမှန်လုပ်ငန်းလို ပေါ်နေမယ်။",
                    "The exposure is in the process, not the device. Without knowing who changed what, an attack looks like normal operations.")},
  {src:"NOISE", handle:"building photos", stamp:"—",
   body:T("အဆောက်အအုံ၏ ပြင်ပ ဓာတ်ပုံများ","Exterior photos of the facility."),
   clue:false, why:T("noise။","Noise.")},
  {src:"NOISE", handle:"staff directory", stamp:"—",
   body:T("ဝန်ထမ်း ၄၀၀ ကျော်၏ အမည်စာရင်း","A directory of 400+ staff names."),
   clue:false, why:T("ဒီအဆင့်မှာ မလိုအပ် — ချို့ယွင်းချက်က လုပ်ငန်းစဉ်မှာ။","Not needed — the flaw is in process.")}
 ],
 questions:[
  {type:"single", q:T("အန္တရာယ် အကြီးမားဆုံး ဆုံးဖြတ်ချက်က ဘာလဲ?","Which decision created the most risk?"),
   options:[
    T("မှတ်တမ်းအားလုံးကို နေရာတစ်ခုတည်းသို့ စုစည်းခြင်း","Consolidating all records into one location"),
    T("UPS စနစ် အသုံးပြုခြင်း","Using a UPS system"),
    T("ဝန်ထမ်း အရေအတွက် လျှော့ချခြင်း","Reducing headcount"),
    T("အဆောက်အအုံ အသစ် ဝယ်ယူခြင်း","Buying a new building")
   ], answer:[0],
   explain:T("ထိရောက်မှု (efficiency) နဲ့ ခံနိုင်ရည် (resilience) က တစ်ခါတလေ ဆန့်ကျင်ဘက်။ တစ်နေရာတည်းသို့ စုစည်းတာက ကုန်ကျစရိတ် သက်သာပေမဲ့ ချို့ယွင်းချက်တစ်ခုတည်းနဲ့ အားလုံး ဆုံးရှုံးနိုင်တဲ့ အခြေအနေ ဖန်တီးလိုက်တာ။",
             "Efficiency and resilience often pull against each other. Consolidation saves money and creates a state where one failure loses everything.")},
  {type:"single", q:T("firmware ကို ဘယ်လို ကာကွယ်သင့်သလဲ?","How should firmware be protected?"),
   options:[
    T("လက်မှတ်ထိုးထားသော firmware သာ လက်ခံခြင်း + integrity စောင့်ကြည့်မှု + change control",
      "Accept only signed firmware, plus integrity monitoring and change control"),
    T("firmware ကို လုံးဝ မ update လုပ်ခြင်း","Never update firmware"),
    T("device ကို အင်တာနက်နှင့် ချိတ်ခြင်း","Connect the device to the internet"),
    T("antivirus ထည့်သွင်းခြင်း","Install antivirus")
   ], answer:[0],
   explain:T("update မလုပ်တာက ပိုဆိုးတယ် — အားနည်းချက် ဟောင်းတွေ ကျန်နေတယ်။ အဖြေက <b>ထိန်းချုပ်ထားသော</b> update လုပ်ငန်းစဉ် — signed image, verified boot, ခွင့်ပြုချက် နှစ်ဆင့်၊ မှတ်တမ်း။",
             "Never updating is worse — old vulnerabilities stay open. The answer is a <b>controlled</b> update process: signed images, verified boot, two-stage approval, logging.")},
  {type:"multi", q:T("Cyber-physical စနစ်များအတွက် လိုအပ်သော ကာကွယ်မှုများကို ရွေးပါ","Select the protections cyber-physical systems need"),
   options:[
    T("ရုပ်ပိုင်းဆိုင်ရာ interlock (software မဟုတ်သော ကန့်သတ်ချက်)","Physical interlocks — limits that aren't software"),
    T("OT network ကို corporate network မှ ခွဲထားခြင်း","Separating OT from the corporate network"),
    T("အရေးကြီး ပြောင်းလဲမှုများအတွက် လူနှစ်ဦး အတည်ပြုမှု","Two-person approval for critical changes"),
    T("ပထဝီအရ ဖြန့်ကျက် သိမ်းဆည်းခြင်း","Geographic distribution of storage"),
    T("password ကို ရှည်အောင် လုပ်ခြင်း","Longer passwords")
   ], answer:[0,1,2,3],
   explain:T("ရုပ်ပိုင်းဆိုင်ရာ အကျိုးဆက် ရှိနိုင်တဲ့ စနစ်တွေမှာ <b>software မဟုတ်တဲ့ လုံခြုံရေးအလွှာ</b> တစ်ခု အမြဲ လိုတယ် — ဥပမာ ဖိအားလျှော့ချ valve၊ လျှပ်စစ် fuse၊ mechanical governor။",
             "Anything with physical consequences needs a <b>non-software safety layer</b> — a pressure relief valve, a fuse, a mechanical governor.")}
 ],
 reality:T(
  "<b>ရောပြွမ်း — သဘောတရားမှန်၊ အကောင်အထည်ဖော်မှု ချဲ့ကား။</b> Cyber-physical တိုက်ခိုက်မှုများ တကယ်ရှိသည် — Stuxnet (၂၀၁၀) သည် centrifuge များကို ပျက်စီးစေခဲ့ပြီး၊ ယူကရိန်း ဓာတ်အားလိုင်း တိုက်ခိုက်မှုများ (၂၀၁၅/၂၀၁၆) သည် လူထောင်ပေါင်းများစွာကို မီးပြတ်စေခဲ့သည်။ Aurora Generator Test (၂၀၀၇) တွင် ကုဒ်ဖြင့် generator တစ်လုံးကို ရုပ်ပိုင်းဆိုင်ရာ ဖျက်ဆီးပြခဲ့သည်။ သို့သော် <b>battery firmware ဖြင့် အဆောက်အအုံတစ်ခုလုံး ပြိုကျစေခြင်း</b>ကတော့ ရုပ်ရှင်ဆန်သည်။",
  "<b>Mixed — right principle, dramatised execution.</b> Cyber-physical attacks are real: Stuxnet (2010) destroyed centrifuges, and the Ukrainian grid attacks (2015/2016) cut power to hundreds of thousands. The 2007 Aurora Generator Test physically wrecked a generator using code alone. But <b>collapsing an entire building via battery firmware</b> is pure cinema."),
 defense:{title:T("ခုခံနည်း — ဖြန့်ကျက်ပါ၊ လက်မှတ်ထိုးပါ၊ နှစ်ဦးဖြင့် အတည်ပြုပါ","Defence — distribute, sign, and require two people"), points:[
  T("<b>ပထဝီအရ ဖြန့်ကျက်ခြင်း</b> — အရေးကြီး မှတ်တမ်းများကို နေရာတစ်ခုတည်းတွင် မထားပါနှင့်။",
    "<b>Geographic distribution</b> — never keep critical records in one place."),
  T("<b>Signed firmware + verified boot</b> — လက်မှတ်မထိုးထားသော image ကို device က လက်မခံစေရ။",
    "<b>Signed firmware and verified boot</b> — devices must refuse unsigned images."),
  T("<b>OT/BMS segmentation</b> — UPS, HVAC, lift, generator များကို corporate network မှ ခွဲပါ။",
    "<b>OT/BMS segmentation</b> — separate UPS, HVAC, lifts and generators from the corporate network."),
  T("<b>Two-person rule</b> — အရေးကြီး ပြောင်းလဲမှုတိုင်းတွင် ဒုတိယလူ၏ အတည်ပြုမှု လိုအပ်စေပါ။",
    "<b>Two-person rule</b> — require a second approver for every critical change."),
  T("<b>Hardware interlock</b> — safety ကို software တစ်ခုတည်းအပေါ် မထားပါနှင့်။",
    "<b>Hardware interlocks</b> — never rest safety on software alone."),
  T("<b>Insider risk program</b> — ပြစ်တင်ရှုတ်ချမှု မဟုတ်ဘဲ၊ ဝင်ရောက်ခွင့် ပြန်လည်သုံးသပ်မှု၊ မှတ်တမ်း၊ ခွဲခြားထားသော တာဝန်များ။",
    "<b>Insider risk programme</b> — not suspicion, but access reviews, logging and separation of duties.")
 ]}
},

/* ================= L10 ================= */
{
 code:"L10", ep:"aftermath — OPSEC", tags:["OPSEC","SOCIAL"],
 title:T("ဘယ်လို ဖမ်းမိသလဲ","HOW THEY GET CAUGHT"),
 brief:T(
  "နောက်ဆုံး level မှာ ခင်ဗျားက စုံစမ်းစစ်ဆေးသူ ဖြစ်နေတယ်။\n\nဇာတ်လမ်းတစ်ခုလုံးမှာ တိုက်ခိုက်မှုတွေက အောင်မြင်ခဲ့တယ်။ ဒါပေမဲ့ <b>ဖုံးကွယ်ထားဖို့က တိုက်ခိုက်ဖို့ထက် အဆများစွာ ပိုခက်တယ်</b> — ဒါက ဇာတ်လမ်းရဲ့ တကယ့် အဆုံးသတ်။",
  "For the last level you're the investigator.\n\nAcross the whole story the attacks succeeded. But <b>staying hidden is far harder than breaking in</b> — and that's the story's real ending."),
 hint:T("တကယ့်ဖြစ်ရပ်တွေမှာ ဟက်ကာ အများစုက နည်းပညာ ချို့ယွင်းချက်ကြောင့် မဖမ်းမိဘူး — အလေ့အထ ချို့ယွင်းချက်ကြောင့် ဖမ်းမိတယ်။",
        "In real cases hackers are rarely caught by a technical failure — they're caught by a habit."),
 feed:[
  {src:"ARTEFACT", handle:"handle reuse", stamp:"attribution",
   body:T("အဖွဲ့ဝင်တစ်ဦးသည် လွန်ခဲ့သော နှစ်များက forum တစ်ခုတွင် အသုံးပြုခဲ့သည့် <b>အမည်ပြောင်ကို ပြန်လည် အသုံးပြု</b> ခဲ့သည် — ထို account တွင် အမှန်တကယ် email ပါဝင်သည်။",
          "One member <b>reused a handle</b> from an old forum account — and that account carried a real email address."),
   clue:true, why:T("ဒါက အမှတ်တရ အဖြစ်ဆုံး OPSEC ချို့ယွင်းချက်။ Ross Ulbricht (Silk Road) ကို ဒီအတိအကျ နည်းလမ်းနဲ့ ဖမ်းမိခဲ့တာ — နှစ်အနည်းငယ်အလိုက post တစ်ခုမှာ handle ပြန်သုံးထားလို့။",
                    "The classic OPSEC failure. Ross Ulbricht (Silk Road) was found exactly this way — a years-old post reusing the same handle.")},
  {src:"ARTEFACT", handle:"internal surveillance", stamp:"seized device",
   body:T("အဖွဲ့ဝင်တစ်ဦးက <b>မိမိအဖွဲ့ဝင်များကိုပင် keylogger ဖြင့် စောင့်ကြည့်</b> ထားပြီး၊ ထိုမှတ်တမ်းသည် သိမ်းဆည်းခံရသည်။",
          "One member had been <b>keylogging his own crew</b> — and those logs were seized."),
   clue:true, why:T("အဖွဲ့တွင်းယုံကြည်မှု ကင်းမဲ့ခြင်းက အထောက်အထား ဖန်တီးလိုက်တာ။ ကိုယ့်လူတွေကို စောင့်ကြည့်ဖို့ လုပ်ထားတဲ့ မှတ်တမ်းက စုံစမ်းသူတွေအတွက် လက်ဆောင် ဖြစ်သွားတယ်။",
                    "Distrust inside the group manufactured evidence. Logs made to watch your own people become a gift to investigators.")},
  {src:"ARTEFACT", handle:"physical base", stamp:"OPSEC failure",
   body:T("အဖွဲ့သည် <b>ပုံသေနေရာတစ်ခု</b> (စွန့်ပစ်ထားသော အဆောက်အအုံ) ကို အခြေစိုက်စခန်းအဖြစ် အသုံးပြုသည်။ CCTV၊ မိုဘိုင်းတာဝါ မှတ်တမ်း၊ မျက်မြင်သက်သေ အားလုံး ထိုနေရာသို့ ညွှန်းသည်။",
          "The crew used a <b>fixed physical base</b> — a derelict building. CCTV, cell-tower records and witnesses all point to it."),
   clue:true, why:T("ဒစ်ဂျစ်တယ် OPSEC ဘယ်လောက် ကောင်းကောင်း၊ ပုံသေ ရုပ်ပိုင်းဆိုင်ရာ နေရာတစ်ခုက ခြေရာ ချန်ထားခဲ့တယ် — ဖုန်း၊ ကားနံပါတ်၊ ကင်မရာ။",
                    "However good the digital hygiene, a fixed physical location leaves a trail — phones, plates, cameras.")},
  {src:"ARTEFACT", handle:"financial trail", stamp:"blockchain",
   body:T("ငွေပေးချေမှုများသည် <b>အများပြည်သူ ကြည့်ရှုနိုင်သော ledger</b> ပေါ်တွင် ရှိပြီး၊ exchange တစ်ခုတွင် KYC ဖြင့် ငွေသားပြောင်းလဲမှုသို့ ဆက်စပ်နေသည်။",
          "Payments sit on a <b>public ledger</b> and connect to a KYC-verified cash-out at an exchange."),
   clue:true, why:T("Bitcoin က anonymous မဟုတ်ဘဲ pseudonymous။ ငွေက ဒစ်ဂျစ်တယ်ကနေ တကယ့်ကမ္ဘာဆီ ထွက်တဲ့ အချက်မှာ အမြဲ အမည်တစ်ခု လိုတယ်။",
                    "Bitcoin is pseudonymous, not anonymous. Wherever money leaves the digital world, a name is required.")},
  {src:"ARTEFACT", handle:"document metadata", stamp:"leaked file",
   body:T("ဖြန့်ဝေခဲ့သော ဖိုင်တစ်ခုတွင် <b>ဖန်တီးသူအမည်၊ ဆော့ဖ်ဝဲ လိုင်စင်၊ အချိန်ဇုန်</b> ကျန်ရှိနေသည်။",
          "A distributed file still carried its <b>author name, software licence and timezone</b>."),
   clue:true, why:T("metadata က L03 (OSINT ဂိမ်း) မှာလိုပဲ — ဒီတစ်ခါ တိုက်ခိုက်သူဘက်ကို ပြန်လှည့်တယ်။ ဒါက အလွန်ဖြစ်များတဲ့ attribution လမ်းကြောင်း။",
                    "Metadata again — this time pointed back at the attacker. It's one of the most common attribution paths there is.")},
  {src:"NOISE", handle:"mask iconography", stamp:"—",
   body:T("အဖွဲ့၏ သင်္ကေတနှင့် ဝတ်စုံ ဒီဇိုင်း","The group's mask and iconography."),
   clue:false, why:T("သင်္ကေတက အထောက်အထား မဟုတ်ဘူး — ဒါပေမဲ့ ဇာတ်လမ်းက ပြောချင်တာက ပုံရိပ်ဖန်တီးမှုက OPSEC ကို အန္တရာယ်ပေးတယ် ဆိုတာ။",
                     "Iconography isn't evidence — though the story's point is that building a brand is itself an OPSEC risk.")},
  {src:"NOISE", handle:"media coverage", stamp:"—",
   body:T("သတင်းဌာနများ၏ ဖော်ပြချက်များ","Press coverage."),
   clue:false, why:T("noise။","Noise.")}
 ],
 questions:[
  {type:"multi", q:T("OPSEC ချို့ယွင်းချက်များကို ရွေးပါ","Select the OPSEC failures"),
   options:[
    T("အမည်ပြောင် ပြန်လည်အသုံးပြုခြင်း","Handle reuse"),
    T("ပုံသေ ရုပ်ပိုင်းဆိုင်ရာ အခြေစိုက်စခန်း","A fixed physical base"),
    T("ခြေရာခံနိုင်သော ငွေကြေး လမ်းကြောင်း","A traceable money trail"),
    T("ဖိုင် metadata မဖယ်ရှားခြင်း","Unstripped file metadata"),
    T("အဖွဲ့တွင်း စောင့်ကြည့်မှု မှတ်တမ်း သိမ်းဆည်းထားခြင်း","Retained internal surveillance logs"),
    T("မျက်နှာဖုံး ဒီဇိုင်း ရွေးချယ်မှု","The choice of mask design")
   ], answer:[0,1,2,3,4],
   explain:T("ငါးခုစလုံးက တကယ့် ဖြစ်ရပ်တွေမှာ ထပ်ခါထပ်ခါ ပေါ်လာတဲ့ ပုံစံတွေ။ တိုက်ခိုက်မှု အောင်မြင်ဖို့က တစ်ခါပဲ မှန်ရမယ်၊ ဖုံးကွယ်ဖို့ကတော့ <b>အမြဲတမ်း</b> မှန်နေရမယ် — ဒါက အလွန်ခက်တယ်။",
             "All five recur throughout real cases. To succeed you must be right once; to stay hidden you must be right <b>every single time</b> — which is brutally hard.")},
  {type:"order", q:T("စုံစမ်းစစ်ဆေးမှု အဆင့်များကို မှန်ကန်သော အစဉ်လိုက် ရွေးပါ (၅ ဆင့်)","Put the investigation stages in the right order (5 steps)"),
   options:[
    T("ဖြစ်ရပ်နေရာမှ ဒစ်ဂျစ်တယ် အထောက်အထား စုဆောင်းခြင်း","Collect digital artefacts from the scene"),
    T("artefact များကို အများမြင် မှတ်တမ်းများနှင့် တိုက်ဆိုင်ခြင်း (handle, metadata)","Correlate artefacts against public records (handles, metadata)"),
    T("ငွေကြေး လမ်းကြောင်းကို ခြေရာခံခြင်း","Follow the money trail"),
    T("သံသယရှိသူများကို ရုပ်ပိုင်းဆိုင်ရာ စောင့်ကြည့်ခြင်း","Put suspects under physical surveillance"),
    T("ဖမ်းဝရမ်း ရယူ၍ ကိရိယာများ သိမ်းဆည်းခြင်း","Obtain warrants and seize devices")
   ], answer:[0,1,2,3,4],
   explain:T("စုံစမ်းမှုက အမြဲ artefact ကနေ စတယ် — ပြီးမှ attribution၊ ပြီးမှ ရုပ်ပိုင်းဆိုင်ရာ အတည်ပြုမှု။ တရားရုံးမှာ ခံနိုင်ဖို့ ဒီအစဉ်လိုက် လိုအပ်တယ်။",
             "Investigations always start with artefacts, then attribution, then physical confirmation. That order is what makes the case hold up in court.")},
  {type:"single", q:T("ဇာတ်လမ်းတစ်ခုလုံးရဲ့ အဓိက သင်ခန်းစာက ဘာလဲ?","What's the core lesson of the whole story?"),
   options:[
    T("တိုက်ခိုက်မှု အများစုသည် နည်းပညာကို မဟုတ်ဘဲ လူသားနှင့် လုပ်ငန်းစဉ်ကို တိုက်သည် — ခုခံမှုလည်း ထိုနေရာမှ စရမည်",
      "Most attacks target people and process, not technology — so defence has to start there too"),
    T("ကုဒ်ရေးတတ်လျှင် ဘယ်စနစ်ကိုမဆို ဖောက်နိုင်သည်","If you can code, you can break anything"),
    T("antivirus ကောင်းကောင်း တစ်ခုဖြင့် လုံလောက်သည်","A good antivirus is enough"),
    T("နည်းပညာက အန္တရာယ်ရှိသည်၊ ရှောင်ရမည်","Technology is dangerous and should be avoided")
   ], answer:[0],
   explain:T("Level ၉ ခုလုံးမှာ encryption ကို တစ်ခါမှ မဖောက်ခဲ့ရဘူး။ default password၊ မခွဲထားတဲ့ network၊ မစမ်းသပ်ထားတဲ့ backup၊ ကူညီလိုစိတ်ရှိတဲ့ ဝန်ထမ်း၊ မလော့ခ်ထားတဲ့ screen — ဒါတွေက <b>အားလုံး ပြင်လို့ရတဲ့ အရာတွေ</b>။ ဒါက အားငယ်စရာ မဟုတ်ဘဲ အားရစရာ။",
             "Across nine levels, encryption was never broken. Default passwords, flat networks, untested backups, a helpful employee, an unlocked screen — <b>all of it is fixable</b>. That's not depressing; it's encouraging.")}
 ],
 reality:T(
  "<b>တကယ်ဖြစ်နိုင်ချေ — အလွန်မြင့်။</b> ကျော်ကြားသော ဖြစ်ရပ်များတွင် ဖမ်းဆီးရမိမှု အများစုသည် နည်းပညာအရ ကျွမ်းကျင်မှု ချို့ယွင်းချက်ကြောင့် မဟုတ်ဘဲ OPSEC ချို့ယွင်းချက်ကြောင့် ဖြစ်သည် — Ross Ulbricht (အမည်ပြောင် ပြန်သုံးမှု)၊ Hector Monsegur/LulzSec (VPN မပါဘဲ တစ်ကြိမ် ချိတ်ဆက်မိမှု)၊ Jeremy Hammond (password မှာ ချစ်သူ၏ အမည်)။ တိုက်ခိုက်သူသည် အမြဲ မှန်ကန်နေရပြီး၊ စုံစမ်းသူသည် တစ်ကြိမ်သာ မှန်ဖို့ လိုသည်။",
  "<b>Plausibility: very high.</b> In famous cases, arrests usually follow OPSEC failures rather than technical ones — Ross Ulbricht (handle reuse), Hector Monsegur of LulzSec (one connection without a VPN), Jeremy Hammond (his partner's name in a password). The attacker must be right every time; the investigator only once."),
 defense:{title:T("နောက်ဆုံး blue-team စစ်ဆေးစာရင်း","Final blue-team checklist"), points:[
  T("<b>Identity</b> — password manager, MFA (hardware key ဦးစားပေး), SMS 2FA ဖယ်ရှား",
    "<b>Identity</b> — password manager, MFA (prefer hardware keys), drop SMS 2FA"),
  T("<b>Network</b> — IoT/OT ကို သီးခြား VLAN, UPnP ပိတ်, default credentials ပြောင်း",
    "<b>Network</b> — IoT/OT on separate VLANs, UPnP off, defaults changed"),
  T("<b>Endpoint</b> — auto screen-lock, USB/HID control, EDR, firmware update",
    "<b>Endpoint</b> — auto screen-lock, USB/HID control, EDR, firmware updates"),
  T("<b>Backup</b> — 3-2-1-1-0, offline မိတ္တူ, restore drill ၆ လတစ်ကြိမ်",
    "<b>Backup</b> — 3-2-1-1-0, an offline copy, restore drills twice a year"),
  T("<b>People</b> — out-of-band verification, escort policy, clean desk, ဖိအားပေးမှု = သံသယ",
    "<b>People</b> — out-of-band verification, escort policy, clean desk, treat pressure as a red flag"),
  T("<b>Process</b> — change control, two-person rule, ဝင်ရောက်ခွင့် ပြန်လည်သုံးသပ်မှု",
    "<b>Process</b> — change control, two-person rule, regular access reviews"),
  T("<b>Detection</b> — log retention, dwell time တိုင်းတာမှု, DDoS အတွင်း ကျန် alert မလျစ်လျူရှု",
    "<b>Detection</b> — log retention, dwell-time measurement, never deprioritise alerts during a DDoS"),
  T("<b>Comms</b> — E2E encryption, cellular အလွှာကို မယုံ, 2G ပိတ်",
    "<b>Comms</b> — end-to-end encryption, distrust the cellular layer, disable 2G")
 ]}
}
];
```