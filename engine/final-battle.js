(()=>{const $=id=>document.getElementById(id),panel=$("finalBattle"),total=Object.values(window.STP_QUESTIONS).flat().length;
const story=[
["l","まいばん おなじことの くりかえし……。こんな ばめんは、けしてしまっても もんだいない！"],
["h","まて！ その ばめんには、たいせつな いみが ある！"],
["l","ふん。たぬきは 糸車を 見て あそんでいただけでは ないか！"],
["q",["糸車を まわす まねを していたんだ！","糸車で 糸を つむいでいたんだ！","糸車を じっと 見ていたんだ！"],0,["","その ときから 糸を つむいでいたという きろくは あるのか？","たぬきの かげは うごいていたぞ。見ていただけなのか？"],"46・47ページを よもう。"],
["l","だから なんだ！ まねを しただけで、なにが かわるというのだ！"],
["h","だったら、はるの ばめんを 見てみろ！"],
["q",["おかみさんと いっしょに 糸を つむいでいたぞ！","じょうずな 手つきで 糸を つむいでいたぞ！","まだ 糸車を まわす まねを していたぞ！"],1,["おかみさんも いっしょに つむいでいたのか？","","まねだけだったのか？ きろくを よく 見たまえ。"],"51ページを よもう。"],
["l","な、なんだと！？","surprised"],
["l","しかし、まねを したことと、糸を つむげるように なったことが、かんけいしているとは かぎらないぞ！"],
["h","いいや！ ふたつの ばめんを つなげて かんがえてみよう。"],
["q",["はるに なったから じょうずに なったんだ。","糸車が あれば だれでも じょうずに できるんだ。","まねを くりかえしたことが、やくに たったと かんがえられる！"],2,["きせつが かわるだけで じょうずに なるのか？","糸車が あるだけで じょうずに なると いえるのか？",""],"46・47ページと 51ページを くらべよう。"],
["l","むむ……。だが、じょうずに なったと いえる ことばを しめしてみろ！"],
["q",["「まきかけた 糸」が こんきょだ！","「じょうずな 手つき」が こんきょだ！","「そっと のぞいた」が こんきょだ！"],1,["それだけで たぬきの 手つきが わかるのか？","","それは おかみさんの うごきでは ないか？"],"51ページの 手つきに ちゅうもくしよう。"],
["l","……そんな つながりが あったとは。","surprised"],
["h","くりかえしの ばめんを けしたら、たぬきが じょうずに なった わけを かんがえられなくなるんだ！"],
["l","……そうか。この ばめんを けすべきでは なかったのだな。","understanding"],
["end","はんろん せいこう！　第1戦 クリア。"]
];let pos=0,mode="",tries=0,chosen=-1;const face={rogue:"018-logic-rogue",surprised:"020-logic-surprised",understanding:"021-logic-understanding"};function put(id,t){$(id).textContent=t;window.STP_RUBY?.($(id))}function speak(w,t,m){$("battleHero").hidden=w!=="h";$("battleClaim").hidden=w!=="l";put(w==="h"?"battleHeroSpeech":"battleSpeech",t);if(w==="l")$("battleFace").src="assets/portraits/"+face[m||"rogue"]+".webp";const e=$(w==="h"?"battleHero":"battleClaim");e.classList.remove("speaking");void e.offsetWidth;e.classList.add("speaking")}function btn(t,disabled=false){$("battleSubmit").textContent=t;$("battleSubmit").disabled=disabled}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function render(){const s=story[pos],list=$("battleQuestions");list.replaceChildren();put("battleFeedback","");$("battleHint").hidden=s[0]!=="q";if(s[0]==="q"){mode="choice";chosen=-1;speak("h","それは……");for(const j of shuffle(s[1].map((_,i)=>i))){const b=document.createElement("button");b.className="duelOption";b.textContent=s[1][j];b.onclick=()=>{chosen=j;for(const e of list.children)e.classList.toggle("selected",e===b);btn("はんろんする ▶")};list.append(b);window.STP_RUBY?.(b)}btn("はんろんする ▶",true)}else if(s[0]==="end"){mode="end";put("battleQuestions",s[1]+" 第2戦は じゅんびちゅう。");btn("おわり",true)}else{mode="line";speak(s[0],s[1],s[2]);btn("つぎへ ▶")}}function reset(){pos=0;tries=0;render();panel.hidden=false}$("battleSubmit").onclick=()=>{const s=story[pos];if(mode==="line"){pos++;render()}else if(mode==="choice"&&chosen>=0){mode="answer";$("battleQuestions").replaceChildren();$("battleHint").hidden=true;speak("h",s[1][chosen]);btn("つぎへ ▶")}else if(mode==="answer"){if(chosen===s[2]){pos++;tries=0;render()}else{mode="retry";tries++;speak("l",s[3][chosen]);if(tries>=2)put("battleFeedback",s[4]);btn("もういちど ▶")}}else if(mode==="retry"){render()}};$("battleHint").onclick=()=>put("battleFeedback",story[pos][4]||"");$("battleEnter").onclick=reset;$("battleBack").onclick=()=>panel.hidden=true;$("battleRecords").onclick=()=>$("evidenceOpen").click();function sync(){$("battleEnter").hidden=window.STP_GET_RECORDS().length!==total}const old=window.STP_SHOW_QUESTIONS;window.STP_SHOW_QUESTIONS=(...a)=>{old(...a);sync()};sync();$("testBattle").onclick=()=>{window.STP_START_INVESTIGATION();reset()};})();