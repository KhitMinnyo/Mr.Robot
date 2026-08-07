# fsociety // ANALYST

A blue-team training game: take apart nine attacks from *Mr. Robot* and work out how you'd have stopped each one.

🇲🇲 မြန်မာဘာသာဖြင့် ဖတ်ရန် → [mm.readme.md](mm.readme.md)

**To run** — open `index.html` in any browser. No install, no internet, no build step.

On launch you choose **English or မြန်မာ**. You can switch at any point from the header button; the whole game re-renders in the new language and your score carries over.

* * *

## Levels

<table><tbody><tr><th>#</th><th>Episode</th><th>Title</th><th>Domain</th></tr>
<tr><td>L01</td><td>eps1.0</td><td>The Tor exit node</td><td>NETWORK / OPSEC</td></tr>
<tr><td>L02</td><td>eps1.1</td><td>Profiling for passwords</td><td>SOCIAL / OPSEC</td></tr>
<tr><td>L03</td><td>eps1.4–1.5</td><td>Steel Mountain — the composite attack</td><td>SOCIAL / PHYSICAL / NETWORK</td></tr>
<tr><td>L04</td><td>eps1.5</td><td>Bluetooth pivot</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L05</td><td>eps1.9</td><td>Five/Nine — the backup that wasn't</td><td>NETWORK / OPSEC</td></tr>
<tr><td>L06</td><td>eps2.0</td><td>The smart home</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L07</td><td>eps2.6</td><td>The femtocell</td><td>NETWORK / PHYSICAL</td></tr>
<tr><td>L08</td><td>eps2.7</td><td>The USB that types</td><td>PHYSICAL / SOCIAL</td></tr>
<tr><td>L09</td><td>Stage 2</td><td>Cyber-physical</td><td>PHYSICAL / OPSEC</td></tr>
<tr><td>L10</td><td>Aftermath</td><td>How they get caught</td><td>OPSEC / SOCIAL</td></tr>
</tbody>
</table>

## How it plays

Each level runs in four stages:

1.  **Evidence** — flag the items that matter from logs, analyst notes and device scans. Noise is mixed in; false positives cost you points.
    
2.  **Questions** — single choice, multiple choice, or put a chain in order.
    
3.  **Reality check** — how much of this would actually work, and which part is television. Compared against real incidents.
    
4.  **Defence card** — which control would have stopped it.
    

Maximum score **1140**. Four ranks: Script Kiddie → SOC Analyst → Incident Responder → Security Architect.

## Files

-   `index.html` — interface and game engine
    
-   `levels.js` — all content, bilingual. Edit this file to change or add levels; every string is a `T(myanmar, english)` pair.
    
-   `README.md` / `mm.readme.md` — this document
    

## Notes

-   An unofficial fan-made training exercise, with no affiliation to the series.
    
-   Every log, scenario and piece of evidence was written from scratch for this game — nothing is copied from the show.
    
-   No commands and no exploit detail are included. The purpose is to recognise the flaw and know the fix.
    
-   Testing systems without authorisation is illegal in most countries. Practise on your own systems or in a legitimate lab.
    

## Sources used for the reality checks

-   [Rolling Stone — Mr. Robot: Four of the Show's Best Hacks, Explained](https://www.rollingstone.com/culture/culture-news/mr-robot-four-of-the-shows-best-hacks-explained-180924/)
    
-   [Dark Reading — 5 Mr. Robot Hacks That Could Happen in Real Life](https://www.darkreading.com/cybersecurity-careers/5-mr-robot-hacks-that-could-happen-in-real-life)
    
-   [Forbes — Hacking The Hacks: Steel Mountain reality check](https://www.forbes.com/sites/abigailtracy/2015/07/15/hacking-the-hacks-mr-robot-episode-four-sam-esmail/)
    
-   [Forbes — Jail Break: Episode 6 Reality Check](https://www.forbes.com/sites/abigailtracy/2015/07/29/jail-break-mr-robot-episode-6-reality-check/)
    
-   [HackerOne — Fact or Fiction: eps2.7\_init5.fve](https://www.hackerone.com/blog/fact-or-fiction-mr-robot-eps27init5fve)
    
-   [GeekWire — Mr. Robot Rewind: Season 2 premiere (smart home)](https://www.geekwire.com/2016/mr-robot-rewind-premiere-promises-continued-hackuracy-season-2/)