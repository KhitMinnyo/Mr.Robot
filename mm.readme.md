# fsociety // ANALYST

*Mr. Robot* ဇာတ်လမ်းတွဲထဲက တိုက်ခိုက်မှု ကိုးမျိုးကို ခွဲခြမ်းစိတ်ဖြာပြီး — ဒါကို ဘယ်လို ရပ်တန့်နိုင်ခဲ့မလဲ ဆိုတာ ရှာရတဲ့ blue-team လေ့ကျင့်ခန်း ဂိမ်း။

🇬🇧 English → [README.md](README.md)

**ဖွင့်ရန်** — `index.html` ကို browser တစ်ခုခုနဲ့ ဖွင့်လိုက်ရုံပါပဲ။ internet မလို၊ install မလို၊ build မလိုပါ။

ဖွင့်လိုက်တာနဲ့ **English သို့မဟုတ် မြန်မာ** ရွေးခိုင်းပါလိမ့်မယ်။ header ရဲ့ ခလုတ်ကနေ အချိန်မရွေး ပြောင်းလို့ရပါတယ်။

* * *

## Level များ

<table><tbody><tr><th>#</th><th>Episode</th><th>ခေါင်းစဉ်</th><th>အမျိုးအစား</th></tr>
<tr><td>L01</td><td>eps1.0</td><td>Tor exit node</td><td>NETWORK / OPSEC</td></tr>
<tr><td>L02</td><td>eps1.1</td><td>OSINT ကနေ password ဆီ</td><td>SOCIAL / OPSEC</td></tr>
<tr><td>L03</td><td>eps1.4–1.5</td><td>Steel Mountain — အလွှာသုံးထပ် တိုက်ခိုက်မှု</td><td>SOCIAL / PHYSICAL / NETWORK</td></tr>
<tr><td>L04</td><td>eps1.5</td><td>Bluetooth pivot</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L05</td><td>eps1.9</td><td>Five/Nine — backup ရှိလျက် ပြန်မရခြင်း</td><td>NETWORK / OPSEC</td></tr>
<tr><td>L06</td><td>eps2.0</td><td>Smart home / IoT</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L07</td><td>eps2.6</td><td>Femtocell — အတုအယောင် တာဝါတိုင်</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L08</td><td>eps2.7</td><td>ရိုက်ထည့်တတ်တဲ့ USB</td><td>PHYSICAL / SOCIAL</td></tr>
<tr><td>L09</td><td>Stage 2</td><td>ဒစ်ဂျစ်တယ်က ရုပ်ဝတ္ထုဆီ</td><td>PHYSICAL / OPSEC</td></tr>
<tr><td>L10</td><td>Aftermath</td><td>ဘယ်လို ဖမ်းမိသလဲ</td><td>OPSEC / SOCIAL</td></tr>
</tbody>
</table>

## ကစားပုံ

တစ်ဆင့်ချင်းစီမှာ လေးအဆင့် —

1.  **Evidence** — log၊ မှတ်စု၊ device scan တွေထဲက အရေးပါတာကို နှိပ်ပါ။ noise ရောထားပြီး false positive ဆို အမှတ်လျော့တယ်။
    
2.  **Questions** — တစ်ခုရွေး / အားလုံးရွေး / အစဉ်လိုက်စီ
    
3.  **Reality check** — ရုပ်ရှင်က ဘယ်လောက် မှန်လဲ၊ ဘယ်အပိုင်းက ဒရာမာလဲ။ တကယ့်ဖြစ်ရပ်တွေနဲ့ နှိုင်းယှဉ်ပြထားတယ်။
    
4.  **Defence card** — ဘယ် control က ဒါကို ရပ်နိုင်လဲ
    

အမှတ်အပြည့် **1140**။ ရာထူး လေးဆင့် — Script Kiddie → SOC Analyst → Incident Responder → Security Architect။

## ဖိုင်များ

-   `index.html` — UI နှင့် ဂိမ်း engine
    
-   `levels.js` — content အားလုံး၊ နှစ်ဘာသာ။ level ပြင်ချင်ရင် ဒီဖိုင်ကိုပဲ ထိပါ — စာကြောင်းတိုင်းက `T(မြန်မာ, english)` အတွဲ ဖြစ်ပါတယ်။
    
-   `README.md` / `mm.readme.md` — ဤစာရွက်
    

## မှတ်ချက်

-   Fan create လေ့ကျင့်ခန်းတစ်ခုဖြစ်ပြီး ဇာတ်လမ်းတွဲနှင့် တရားဝင် ဆက်နွယ်မှု မရှိပါ။
    
-   log၊ ဇာတ်လမ်းဆင်ချက်၊ အထောက်အထား အားလုံးကို ဤဂိမ်းအတွက် အသစ် ရေးထားပါသည် — ရုပ်ရှင်မှ ကူးယူထားခြင်း မဟုတ်ပါ။
    
-   command သို့မဟုတ် exploit အသေးစိတ် မပါဝင်ပါ။ ရည်ရွယ်ချက်မှာ ချို့ယွင်းချက်ကို မှတ်မိပြီး **ကာကွယ်တတ်ရန်** ဖြစ်သည်။
    
-   ခွင့်ပြုချက်မရှိဘဲ စနစ်များကို စမ်းသပ်ခြင်းသည် နိုင်ငံအများစုတွင် တရားမဝင်ပါ။ ကိုယ်ပိုင် စနစ်များ သို့မဟုတ် တရားဝင် lab များတွင်သာ လေ့ကျင့်ပါ။
    

## Reality check အတွက် ကိုးကားချက်များ

-   [Rolling Stone — Mr. Robot: Four of the Show's Best Hacks, Explained](https://www.rollingstone.com/culture/culture-news/mr-robot-four-of-the-shows-best-hacks-explained-180924/)
    
-   [Dark Reading — 5 Mr. Robot Hacks That Could Happen in Real Life](https://www.darkreading.com/cybersecurity-careers/5-mr-robot-hacks-that-could-happen-in-real-life)
    
-   [Forbes — Hacking The Hacks: Steel Mountain reality check](https://www.forbes.com/sites/abigailtracy/2015/07/15/hacking-the-hacks-mr-robot-episode-four-sam-esmail/)
    
-   [Forbes — Jail Break: Episode 6 Reality Check](https://www.forbes.com/sites/abigailtracy/2015/07/29/jail-break-mr-robot-episode-6-reality-check/)
    
-   [HackerOne — Fact or Fiction: eps2.7\_init5.fve](https://www.hackerone.com/blog/fact-or-fiction-mr-robot-eps27init5fve)
    
-   [GeekWire — Mr. Robot Rewind: Season 2 premiere (smart home)](https://www.geekwire.com/2016/mr-robot-rewind-premiere-promises-continued-hackuracy-season-2/)