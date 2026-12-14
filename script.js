(function(){
  var $=function(id){return document.getElementById(id)};
  function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

  // ===== ДАНІ (тут міняйте тексти) =====
  var D={
    rules:[
      {title:"Поведінка",short:"Повага до всіх гравців.",text:["Заборонені образи, дискримінація за будь-якою ознакою, погрози та токсична поведінка в чаті й голосі. Це діє і в спільноті сервера."],note:"Покарання: попередження, мут або бан залежно від тяжкості."},
      {title:"Рольова гра",short:"Грай свого персонажа.",text:["Не використовуй інформацію, якої твій персонаж не може знати. Не виходь з ролі без причини та не зупиняй гру інших."],list:["Не метагеймити","Не змінювати правила сцени","Не ігнорувати RP-ситуацію"],listTitle:"Що заборонено:",note:"Покарання: усне попередження, далі тимчасове відсторонення."},
      {title:"Водіння",short:"Правила руху обов’язкові.",text:["Дотримуйся правил дорожнього руху та обмежень швидкості на територіях. Навмисні зіткнення й вуличні гонки без дозволу заборонені."],note:"Покарання: штраф у грі, позбавлення ліцензії водія, бан за повторні порушення."},
      {title:"Служби",short:"Дисципліна й субординація.",text:["Працівники служб виконують накази керівництва та діють за кодексом своєї служби. Зловживання повноваженнями та використання форми поза службою заборонені."],note:"Покарання: зняття звання, відсторонення від служби."},
      {title:"Зброя та насильство",short:"Лише з ліцензією.",text:["Зброя дозволена тільки за наявності ліцензії та відповідно до ситуації. Масові вбивства та напади без RP-причини заборонені."],note:"Покарання: вилучення ліцензії, бан за масові порушення."},
      {title:"Заборонені дії",short:"Чити, баги, обхід бану.",text:["Використання читів, експлуатація багів, обхід бану та створення додаткових акаунтів для порушення правил."],note:"Покарання: постійний бан без попередження."}
    ],
    organy:{title:"Органи та служби",desc:"Ролі та звання",sub:"Оберіть службу, щоб побачити вимоги та звання.",items:[
      {tag:"Служба",title:"Поліція",short:"Патрулі, зупинки, затримання.",text:["Патрулювання міста, зупинки транспорту, затримання порушників. Працюєш за протоколом і в команді."],listTitle:"Звання:",list:["Рядовий","Сержант","Лейтенант","Капітан"],note:"Вимоги: заявка у спільноті, співбесіда, знання правил."},
      {tag:"Служба",title:"Пожежна служба",short:"Пожежі, аварії, порятунок.",text:["Виїзди на пожежі та аварії, робота з обладнанням і координація з іншими службами."],listTitle:"Звання:",list:["Рятувальник","Старший рятувальник","Командир відділення"],note:"Вимоги: заявка у спільноті та співбесіда."},
      {tag:"Служба",title:"Швидка допомога",short:"Допомога постраждалим.",text:["Допомога постраждалим, швидкі виклики та транспортування до лікарні."],listTitle:"Звання:",list:["Парамедик","Старший парамедик","Лікар"],note:"Вимоги: заявка у спільноті та співбесіда."},
      {tag:"Служба",title:"Дорожня служба",short:"Евакуація та розчищення доріг.",text:["Евакуація авто, розчищення доріг, допомога на місці аварії."],listTitle:"Звання:",list:["Працівник","Старший працівник","Керівник зміни"],note:"Вимоги: заявка у спільноті."}
    ]},
    perevirka:{title:"Перевірка гравців",desc:"Ліцензії та звання",custom:"check"},
    vidhuky:{title:"Відгуки",desc:"Що кажуть гравці",custom:"rev"}
  };
  var reviews=[
    ["Тут справді жива рольова гра, а модератори адекватні.","Гравець 1"],
    ["Швидко прийняли заявку. Патрулі цікаві й без хаосу.","Гравець 2"],
    ["Дружня спільнота, завжди є з ким пограти.","Гравець 3"]
  ];

  // ===== СПЛИВАЮЧА КАРТКА =====
  var dlg=$("dlg"),body=$("mbody");
  function open(render,back){
    body.innerHTML="";render(body);
    var t=body.querySelector("h3");if(t)t.id="mtitle";
    $("mback").hidden=!back;$("mback").onclick=back||null;
    if(!dlg.open)dlg.showModal();
    body.scrollTop=0;
  }
  $("mclose").onclick=function(){dlg.close()};
  dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});

  function detail(b,o){
    if(o.tag)b.appendChild(h("span","tag",o.tag));
    b.appendChild(h("h3","",o.title));
    (o.text||[]).forEach(function(x){b.appendChild(h("p","",x))});
    if(o.list){
      b.appendChild(h("div","lt",o.listTitle||""));
      var u=h("ul");o.list.forEach(function(x){u.appendChild(h("li","",x))});b.appendChild(u);
    }
    if(o.note)b.appendChild(h("div","note",o.note));
    if(o.cta){var a=h("a","btn",o.cta);a.href="#";b.appendChild(a)}
  }
  function itemBtn(o,fn){
    var s=h("button","item");s.type="button";
    s.appendChild(h("b","",o.title));s.appendChild(h("span","",o.short));
    s.onclick=fn;return s;
  }

  function section(key){
    var S=D[key];
    open(function(b){
      b.appendChild(h("h3","",S.title));
      if(S.custom==="check")return check(b);
      if(S.custom==="rev")return rev(b);
      b.appendChild(h("p","",S.sub));
      var st=h("div","stack");
      S.items.forEach(function(o){
        st.appendChild(itemBtn(o,function(){
          open(function(bb){detail(bb,o)},function(){section(key)});
        }));
      });
      b.appendChild(st);
    });
  }

  function check(b){
    b.appendChild(h("p","","Введи нік у Roblox і обери, що перевірити."));
    var r=h("div","row"),n=h("input");
    n.placeholder="Нік у Roblox";n.setAttribute("aria-label","Нік у Roblox");
    var c=h("select");
    ["Ліцензія адвоката","Ліцензія на зброю","Звання працівника поліції","Ліцензія водія"].forEach(function(x){c.appendChild(h("option","",x))});
    c.setAttribute("aria-label","Що перевірити");
    var go=h("button","btn","Перевірити");go.type="button";
    var res=h("div","note");res.style.display="none";
    go.onclick=function(){
      var v=n.value.trim();res.style.display="block";
      res.textContent=v?("Демо-режим: для «"+v+"» перевірка з’явиться після підключення вашої бази даних."):"Введіть нік гравця.";
    };
    r.appendChild(n);r.appendChild(c);r.appendChild(go);b.appendChild(r);b.appendChild(res);
  }

  function rev(b){
    var i=0,p=h("p"),w=h("div","who"),nav=h("div","revnav"),pv=h("button","","‹ Попередній"),nx=h("button","","Наступний ›");
    pv.type=nx.type="button";
    function show(){p.textContent="«"+reviews[i][0]+"»";w.textContent=reviews[i][1]}
    pv.onclick=function(){i=(i+reviews.length-1)%reviews.length;show()};
    nx.onclick=function(){i=(i+1)%reviews.length;show()};
    show();b.appendChild(p);b.appendChild(w);nav.appendChild(pv);nav.appendChild(nx);b.appendChild(nav);
  }

  // ===== ГОЛОВНА СТОРІНКА =====
  var T=$("tiles");
  ["organy","perevirka","vidhuky"].forEach(function(k){
    var a=h("button","tile");a.type="button";
    a.appendChild(h("b","",D[k].title));a.appendChild(h("span","",D[k].desc));
    a.onclick=function(){section(k)};T.appendChild(a);
  });
  var R=$("rules");
  D.rules.forEach(function(o){
    R.appendChild(itemBtn(o,function(){open(function(b){detail(b,o)},null)}));
  });

  // ===== ПРИКРАСИ: гірлянда, сніг, годинник, копіювання =====
  var cols=["#d9a400","#c8323c","#2c9a62","#3a82d6"],l=$("lights"),n=Math.max(18,Math.floor(window.innerWidth/26));
  for(var k=0;k<n;k++){var bu=document.createElement("i");bu.style.background=cols[k%4];bu.style.animationDelay=(k%5)*0.5+"s";l.appendChild(bu)}

  var s=$("snow"),fl=window.innerWidth<700?24:40;
  for(var j=0;j<fl;j++){
    var f=document.createElement("span"),z=3+Math.random()*5;
    f.style.width=f.style.height=z+"px";f.style.left=Math.random()*100+"%";
    f.style.animationDuration=(9+Math.random()*10)+"s";f.style.animationDelay=(-Math.random()*16)+"s";
    f.style.opacity=(0.35+Math.random()*0.4).toFixed(2);s.appendChild(f);
  }

  function tick(){
    try{$("clock").textContent="Київ "+new Date().toLocaleTimeString("uk-UA",{timeZone:"Europe/Kyiv",hour12:false})}
    catch(e){$("clock").textContent=new Date().toLocaleTimeString()}
  }
  tick();setInterval(tick,1000);

  $("copy").addEventListener("click",function(){
    var t=$("srv").textContent,b=this;
    function done(){b.textContent="Скопійовано";setTimeout(function(){b.textContent="Копіювати"},1500)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done)}else{done()}
  });
})();