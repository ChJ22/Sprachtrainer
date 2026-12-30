(() => {
 'use strict';
 // The pilot uses only existing task identities and modes. No new Supabase tables or columns.
 const localeTexts={
 de:['Mein Lernpfad','Freies Training','Freies Training','Wähle deine Übungsart.','Dein Lernpfad','A1 · Einstieg','Aktiv','Geplant','Dein Fortschritt','{done} von {total} Lektionen','Empfohlen als Nächstes','Weiterlernen','Alle Kapitel','Frei wählbar','{done} von {total} Lektionen','Abgeschlossen','← Alle Kapitel','Lektion öffnen','Wiederholen','{correct}/{total} richtig','Noch nicht verfügbar','Lerninhalte werden geladen …','Lerninhalte konnten nicht geladen werden.','Erneut versuchen','A1-Lernpfad im Aufbau – kein offizieller Einstufungstest.','Je Aktivität: alle Aufgaben bearbeitet und mindestens 80 % zuletzt richtig.','Gastfortschritt nur in dieser Sitzung.','Dein Training, deine Auswahl.','Alle Übungen sind frei verfügbar.','Weiter zur Aktivität','{correct} von {total} Aufgaben richtig. Der Lernstand berücksichtigt auch bisherige Antworten.','Auswahl der Lernaktivitäten','Fortschritt wird aus bisherigen Antworten berechnet.','Noch keine Aufgaben','Aktivität auswählen','Lektion {n}','A1-Lernpfad','Wiederholung','Abschlusstest in Vorbereitung'],
 en:['My learning path','Free practice','Free practice','Choose your practice type.','Your learning path','A1 · Beginner','Active','Planned','Your progress','{done} of {total} lessons','Recommended next','Continue learning','All chapters','Choose freely','{done} of {total} lessons','Completed','← All chapters','Open lesson','Practice again','{correct}/{total} correct','Not available yet','Loading learning material…','Could not load learning material.','Try again','A1 learning path under development – not an official placement test.','Per activity: all tasks attempted and at least 80% last answered correctly.','Guest progress lasts for this session only.','Your practice, your choice.','All exercises are freely available.','Continue to activity','{correct} of {total} tasks correct. Progress also includes earlier answers.','Learning activities','Progress is calculated from previous answers.','No tasks yet','Choose activity','Lesson {n}','A1 learning path','Review','Final test in preparation'],
 pl:['Moja ścieżka nauki','Dowolne ćwiczenia','Dowolne ćwiczenia','Wybierz rodzaj ćwiczeń.','Twoja ścieżka nauki','A1 · Początkujący','Aktywny','Planowany','Twoje postępy','{done} z {total} lekcji','Zalecane jako następne','Kontynuuj naukę','Wszystkie rozdziały','Dowolny wybór','{done} z {total} lekcji','Ukończono','← Wszystkie rozdziały','Otwórz lekcję','Powtórz','{correct}/{total} poprawnych','Jeszcze niedostępne','Wczytywanie materiałów…','Nie udało się wczytać materiałów.','Spróbuj ponownie','Ścieżka A1 w przygotowaniu – to nie jest oficjalny test poziomujący.','W każdym ćwiczeniu: wszystkie zadania wykonane, ostatnio co najmniej 80% poprawnie.','Postęp gościa tylko w tej sesji.','Ty wybierasz ćwiczenia.','Wszystkie ćwiczenia są dostępne.','Przejdź do ćwiczenia','{correct} z {total} poprawnych. Postęp obejmuje także wcześniejsze odpowiedzi.','Ćwiczenia w lekcji','Postęp na podstawie wcześniejszych odpowiedzi.','Brak zadań','Wybierz ćwiczenie','Lekcja {n}','Ścieżka A1','Powtórzenie','Test końcowy w przygotowaniu'],
 fr:['Mon parcours','Entraînement libre','Entraînement libre','Choisis ton type d’exercice.','Ton parcours','A1 · Débutant','Actif','Prévu','Ta progression','{done} sur {total} leçons','Prochaine étape conseillée','Continuer','Tous les chapitres','Choix libre','{done} sur {total} leçons','Terminé','← Tous les chapitres','Ouvrir la leçon','Réviser','{correct}/{total} correctes','Pas encore disponible','Chargement des contenus…','Impossible de charger les contenus.','Réessayer','Parcours A1 en développement – pas un test de niveau officiel.','Par activité : toutes les tâches effectuées et au moins 80 % de dernières réponses correctes.','Progression invité limitée à cette session.','À toi de choisir.','Tous les exercices sont accessibles.','Continuer vers l’activité','{correct} sur {total} réponses correctes. Les réponses précédentes sont aussi prises en compte.','Activités de la leçon','Progression calculée à partir des réponses précédentes.','Pas encore de tâches','Choisis une activité','Leçon {n}','Parcours A1','Révision','Test final en préparation'],
 es:['Mi itinerario','Práctica libre','Práctica libre','Elige el tipo de ejercicio.','Tu itinerario','A1 · Principiante','Activo','Previsto','Tu progreso','{done} de {total} lecciones','Siguiente recomendación','Continuar','Todos los capítulos','Elección libre','{done} de {total} lecciones','Completado','← Todos los capítulos','Abrir lección','Repasar','{correct}/{total} correctas','Aún no disponible','Cargando materiales…','No se pudieron cargar los materiales.','Reintentar','Itinerario A1 en desarrollo – no es una prueba oficial de nivel.','Por actividad: todas las tareas realizadas y al menos el 80 % de últimas respuestas correctas.','Progreso de invitado solo durante esta sesión.','Tú eliges qué practicar.','Todos los ejercicios están disponibles.','Continuar a la actividad','{correct} de {total} correctas. El progreso también incluye respuestas anteriores.','Actividades de la lección','Progreso calculado a partir de respuestas anteriores.','Aún no hay tareas','Elige una actividad','Lección {n}','Itinerario A1','Repaso','Prueba final en preparación'],
 it:['Il mio percorso','Allenamento libero','Allenamento libero','Scegli il tipo di esercizio.','Il tuo percorso','A1 · Principiante','Attivo','Previsto','I tuoi progressi','{done} di {total} lezioni','Prossima tappa consigliata','Continua','Tutti i capitoli','Scelta libera','{done} di {total} lezioni','Completato','← Tutti i capitoli','Apri lezione','Ripassa','{correct}/{total} corrette','Non ancora disponibile','Caricamento dei materiali…','Impossibile caricare i materiali.','Riprova','Percorso A1 in sviluppo – non è un test ufficiale di livello.','Per attività: tutti i compiti svolti e almeno l’80% delle ultime risposte corrette.','Progressi ospite solo per questa sessione.','Scegli cosa esercitare.','Tutti gli esercizi sono disponibili.','Continua con l’attività','{correct} di {total} corrette. I progressi includono le risposte precedenti.','Attività della lezione','Progressi calcolati dalle risposte precedenti.','Nessun compito','Scegli un’attività','Lezione {n}','Percorso A1','Ripasso','Test finale in preparazione']
 };
 const keys=['pathTab','freeTab','freeHeading','freeIntro','pathHeading','pathLevel','pathActive','pathPlanned','pathProgress','pathCount','pathNext','pathContinue','pathAll','pathChoose','pathChapterCount','pathDone','pathBack','pathOpen','pathRepeat','pathCorrect','pathUnavailable','pathLoading','pathError','pathRetry','pathPilot','pathRule','pathGuest','freeTagline','freeAvailable','pathStart','pathRoundSummary','pathActivities','pathDerived','pathEmpty','pathChooseActivity','pathLesson','pathTitle','pathReview','pathFinalPlan'];
 for(const [loc,values] of Object.entries(localeTexts))Object.assign(window.TRAINER_I18N.texts[loc],Object.fromEntries(keys.map((k,i)=>[k,values[i]])));
 const titles={
 de:['Begrüßung und Kennenlernen','Familie und Personen','Zahlen und Zeit','Wohnen und Alltag','Essen und Trinken','Einkaufen und Kleidung','Orientierung und Verkehr','Unterkunft und Reisen','Gesundheit und Hilfe','Wiederholung und Abschlusstest'],
 en:['Greetings and introductions','Family and people','Numbers and time','Home and everyday life','Food and drink','Shopping and clothes','Directions and transport','Accommodation and travel','Health and help','Review and final test'],
 pl:['Powitania i przedstawianie się','Rodzina i ludzie','Liczby i czas','Dom i życie codzienne','Jedzenie i picie','Zakupy i ubrania','Orientacja i transport','Zakwaterowanie i podróże','Zdrowie i pomoc','Powtórzenie i test końcowy'],
 fr:['Salutations et présentations','Famille et personnes','Nombres et temps','Maison et vie quotidienne','Boire et manger','Achats et vêtements','Orientation et transports','Hébergement et voyages','Santé et aide','Révision et test final'],
 es:['Saludos y presentaciones','Familia y personas','Números y tiempo','Casa y vida cotidiana','Comida y bebida','Compras y ropa','Orientación y transporte','Alojamiento y viajes','Salud y ayuda','Repaso y prueba final'],
 it:['Saluti e presentazioni','Famiglia e persone','Numeri e tempo','Casa e vita quotidiana','Cibo e bevande','Acquisti e abbigliamento','Orientamento e trasporti','Alloggio e viaggi','Salute e aiuto','Ripasso e test finale']
 };
 const lessonNames={
 de:['Grüße und Abschied','Name, Land und Sprache','Wohnort und einfache Fragen','Vorstellungsdialog','Familienmitglieder','Personen beschreiben','Besitz und einfache Fragen','Besuch und Familiengespräch','Zahlen','Wochentage und Datum','Uhrzeiten','Zeit und Termine','Räume und Möbel','Eigenschaften','Tagesablauf','Zu Hause kommunizieren','Essen und Getränke','Mengen und Wünsche','Bestellen','Café oder Restaurant','Waren und Kleidung','Farben und Größen','Fragen und bezahlen','Einkaufsgespräch','Orte und Fahrzeuge','Wegbeschreibung','Tickets und Zeiten','Bahnhofsdialog','Unterkunft','Reservierung und Reisedaten','Zimmer und Ausstattung','Hotelgespräch','Körper und Beschwerden','Hilfe erfragen','Apotheke und Arzt','Hilfedialog','Wiederholung Wortschatz','Wiederholung Sätze','Wiederholung Grammatik','Abschlusstest'],
 en:['Greetings and farewells','Name, country and language','Home and simple questions','Introduction dialogue','Family members','Describing people','Possession and questions','Family visit','Numbers','Days and dates','Time','Time and appointments','Rooms and furniture','Properties','Daily routine','At home','Food and drinks','Amounts and wishes','Ordering','Café or restaurant','Goods and clothes','Colours and sizes','Questions and payment','Shopping dialogue','Places and vehicles','Directions','Tickets and times','Station dialogue','Accommodation','Reservations and dates','Room and amenities','Hotel dialogue','Body and symptoms','Asking for help','Pharmacy and doctor','Help dialogue','Vocabulary review','Sentence review','Grammar review','Final test'],
 pl:['Powitania i pożegnania','Imię, kraj i język','Miejsce zamieszkania i pytania','Dialog powitalny','Członkowie rodziny','Opisywanie osób','Posiadanie i pytania','Wizyta rodzinna','Liczby','Dni i daty','Godziny','Czas i terminy','Pokoje i meble','Cechy','Codzienne czynności','W domu','Jedzenie i napoje','Ilości i życzenia','Zamawianie','Kawiarnia lub restauracja','Towary i ubrania','Kolory i rozmiary','Pytania i płatność','Dialog w sklepie','Miejsca i pojazdy','Wskazówki drogi','Bilety i godziny','Dialog na dworcu','Zakwaterowanie','Rezerwacje i daty','Pokój i wyposażenie','Dialog w hotelu','Ciało i dolegliwości','Prośba o pomoc','Apteka i lekarz','Dialog o pomocy','Powtórka słownictwa','Powtórka zdań','Powtórka gramatyki','Test końcowy'],
 fr:['Saluer et prendre congé','Nom, pays et langue','Lieu de vie et questions','Dialogue de présentation','Membres de la famille','Décrire les personnes','Possession et questions','Visite familiale','Nombres','Jours et dates','Heures','Temps et rendez-vous','Pièces et meubles','Caractéristiques','Routine quotidienne','À la maison','Aliments et boissons','Quantités et souhaits','Commander','Café ou restaurant','Articles et vêtements','Couleurs et tailles','Questions et paiement','Dialogue en magasin','Lieux et véhicules','Indiquer le chemin','Billets et horaires','Dialogue à la gare','Hébergement','Réservations et dates','Chambre et équipements','Dialogue à l’hôtel','Corps et symptômes','Demander de l’aide','Pharmacie et médecin','Dialogue d’aide','Révision du vocabulaire','Révision des phrases','Révision grammaticale','Test final'],
 es:['Saludos y despedidas','Nombre, país e idioma','Residencia y preguntas','Diálogo de presentación','Miembros de la familia','Describir personas','Posesión y preguntas','Visita familiar','Números','Días y fechas','Horas','Tiempo y citas','Habitaciones y muebles','Características','Rutina diaria','En casa','Comidas y bebidas','Cantidades y deseos','Pedir comida','Café o restaurante','Productos y ropa','Colores y tallas','Preguntas y pagos','Diálogo de compras','Lugares y vehículos','Indicaciones','Billetes y horarios','Diálogo en la estación','Alojamiento','Reservas y fechas','Habitación e instalaciones','Diálogo en el hotel','Cuerpo y síntomas','Pedir ayuda','Farmacia y médico','Diálogo de ayuda','Repaso de vocabulario','Repaso de frases','Repaso gramatical','Prueba final'],
 it:['Saluti e congedi','Nome, paese e lingua','Residenza e domande','Dialogo di presentazione','Membri della famiglia','Descrivere persone','Possesso e domande','Visita familiare','Numeri','Giorni e date','Ore','Tempo e appuntamenti','Stanze e mobili','Caratteristiche','Routine quotidiana','A casa','Cibi e bevande','Quantità e desideri','Ordinare','Bar o ristorante','Prodotti e vestiti','Colori e taglie','Domande e pagamento','Dialogo in negozio','Luoghi e veicoli','Indicazioni','Biglietti e orari','Dialogo alla stazione','Alloggio','Prenotazioni e date','Camera e servizi','Dialogo in hotel','Corpo e sintomi','Chiedere aiuto','Farmacia e medico','Dialogo di aiuto','Ripasso del vocabolario','Ripasso delle frasi','Ripasso grammaticale','Test finale']
 };
 const looks=[['👋','#e5f1e7','#176b60'],['👥','#e9ecfa','#4b61a0'],['◷','#fff0d9','#975a15'],['⌂','#e6f0f0','#2d706c'],['☕','#fae8dc','#a05235'],['▣','#f2e7f7','#785298'],['➜','#e4effb','#3b6b9b'],['▥','#f7eedc','#977035'],['✚','#fce6e6','#ab5657'],['✓','#e3f2e8','#27704e']];
 let view='path',chapter=null,selectedLesson=null,cache=null,pendingLoad=null,loadError=false;
 const panel=$('path-panel'), free=$('free-panel');
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined&&text!==null)e.textContent=text;if(cls)e.className=cls;return e};
 const button=(label,action,cls)=>{const e=node('button',label,cls);e.type='button';e.onclick=action;return e};
 const pair=()=>uiLanguage+'|'+lang;
 const isMenu=()=>!$('menu').classList.contains('hidden');
 const chapterTitle=c=>titles[uiLanguage][c];
 const lessonTitle=(c,l)=>lessonNames[uiLanguage][c*4+l];
 const scope=m=>({base_language:uiLanguage,language:lang,mode:m,direction:'de'});
 function activityProgress(a){return window.TrainerStore?.mastery(scope(a.mode),a.items)||{seen:0,correct:0,total:a.items.length}}
 function activityDone(a){const p=activityProgress(a);return p.total>0&&p.seen===p.total&&p.correct>=Math.ceil(p.total*.8)}
 function lessonDone(activities){return activities.length>0&&activities.every(activityDone)}
 function chunk(mode,items,bank){const max=mode==='dialogues'?6:8,out=[];for(let i=0;i<items.length;i+=max)out.push({mode,items:items.slice(i,i+max),bank});return out}
 function build(w,s,g,d){
  const words=(cats,a=0,b=Infinity)=>chunk('words',w.filter(x=>cats.includes(x.category)).slice(a,b),w);
  const sentences=(cat,a=0,b=Infinity)=>chunk('sentences',s.filter(x=>x.category===cat).slice(a,b),s);
  const fam=s.filter(x=>x.category==='Familie & Alltag');
  const indices=(ids)=>chunk('sentences',ids.map(i=>fam[i]).filter(Boolean),s);
  const dialogue=(...ids)=>ids.flatMap(id=>chunk('dialogues',d.filter(x=>x.dialogueId===id).sort((a,b)=>a.step-b.step),d));
  const grammar=(ids)=>chunk('grammar',ids.map(i=>g[i]).filter(Boolean),g);
  const verbIds=lang==='de'?[14,15,16]:[0,1,2];
  return [
   [words(['Begrüßung']),[...indices([0,1]),...grammar(verbIds.slice(0,2))],[...indices([2,3]),...words(['Fragen'])],dialogue('meet')],
   [words(['Familie']),words(['Menschen']),[...indices([4,5,6,7,8,16]),...grammar(lang==='de'?[16,17,18]:[4,5,6])],dialogue('visit')],
   [words(['Zahlen']),words(['Zeit'],0,15),words(['Zeit'],15),indices([9,10,17,18])],
   [words(['Wohnen']),words(['Eigenschaften']),[...words(['Alltag']),...indices([11,12,13,14,15,19])],dialogue('home')],
   [words(['Essen & Trinken'],0,27),words(['Essen & Trinken'],27),sentences('Im Café'),dialogue('cafe','restaurant')],
   [words(['Einkaufen']),[...words(['Kleidung']),...sentences('Einkaufen',10,16)],sentences('Einkaufen',0,10).concat(sentences('Einkaufen',16)),dialogue('shop','clothes')],
   [words(['Reisen','Orte']),sentences('Unterwegs',0,10),sentences('Unterwegs',10),dialogue('station')],
   [words(['Wohnen'],0,8),sentences('Im Hotel',0,8),sentences('Im Hotel',8),dialogue('hotel')],
   [sentences('Gesundheit',0,5),sentences('Gesundheit',10,20),sentences('Gesundheit',5,10),dialogue('doctor')],
   [chunk('words',w.filter((_,i)=>i%25===0),w),chunk('sentences',s.filter((_,i)=>i%12===0),s),grammar(lang==='de'?[0,1,2,14,15,16,17,18]:[0,1,2,3,4,5,6,7]),[]]
  ];
 }
 async function loadPair(){
  const key=pair();
  if(cache?.key===key)return;
  if(pendingLoad?.key===key)return pendingLoad.promise;
  loadError=false;
  const job={key};
  pendingLoad=job;
  job.promise=(async()=>{
   try{
    await Promise.all(['words','sentences','grammar'].flatMap(kind=>[ensureData(uiLanguage,kind),ensureData(lang,kind)]));
    if(!window.GERMAN_GRAMMAR)await load({file:'german-grammar.js?v=20261002-1'});
    if(pair()!==key)return;
    const [w,s]=await Promise.all([pairData('words'),pairData('sentences')]);
    if(pair()!==key)return;
    const g=grammarPairData('de'),d=dialogueData('de');cache={key,chapters:build(w,s,g,d)};
   }catch(e){if(pair()===key)loadError=true;}
   finally{if(pendingLoad===job)pendingLoad=null;if(pair()===key&&isMenu()&&view==='path')render();}
  })();
  return job.promise;
 }
 function setView(next){view=next;chapter=null;selectedLesson=null;show()}
 function show(){
  $('path-tab').setAttribute('aria-pressed',String(view==='path'));$('free-tab').setAttribute('aria-pressed',String(view==='free'));
  panel.classList.toggle('hidden',view!=='path');free.classList.toggle('hidden',view!=='free');
  if(view==='free')return;
  render();if(cache?.key!==pair()&&!loadError)loadPair();
 }
 function track(percent){const bar=node('div',null,'path-track'),fill=node('span');fill.style.width=Math.max(0,Math.min(100,percent))+'%';bar.append(fill);return bar}
 function titleRow(text,caption){const wrap=node('div',null,'path-title-row');wrap.append(node('h2',text),node('p',caption,'muted'));return wrap}
 function render(){
  if(view!=='path'||!isMenu())return;
  panel.replaceChildren();
  if(cache?.key!==pair()){
   panel.append(node('p',t(loadError?'pathError':'pathLoading'),'muted'));
   if(loadError)panel.append(button(t('pathRetry'),()=>{loadError=false;render();loadPair()},'primary'));
   return;
  }
  const C=cache.chapters;
  if(chapter!==null&&selectedLesson!==null){renderActivities(C);return;}
  if(chapter!==null){renderChapter(C);return;}
  const flat=C.flat(),available=flat.filter(a=>a.length).length,done=flat.filter(lessonDone).length;
  let next;
  C.some((lessons,c)=>lessons.some((a,l)=>{if(a.length&&!lessonDone(a)){next=[c,l];return true}return false}));
  panel.append(titleRow(t('pathHeading'),t('pathPilot')));
  const levels=node('div',null,'path-levels');['A1','A2','B1','B2','C1','C2'].forEach((value,i)=>{const b=node('div',null,'path-level'+(i===0?' active':''));b.append(node('strong',value),node('small',t(i===0?'pathActive':'pathPlanned')));levels.append(b)});panel.append(levels);
  const layout=node('div',null,'path-layout'),hero=node('div',null,'path-hero');
  hero.append(node('small',t('pathLevel'),'path-overline'),node('h3',t('pathProgress')));
  const metrics=node('div',null,'path-metrics'),stats=node('div'),ring=node('div',null,'path-ring'),inner=node('span',Math.round(done/Math.max(1,available)*100)+'%');
  stats.append(node('strong',done+' / '+available),node('small',t('pathCount',{done,total:available})));ring.style.setProperty('--value',(done/Math.max(1,available)*100)+'%');ring.setAttribute('role','progressbar');ring.setAttribute('aria-label',t('pathProgress'));ring.setAttribute('aria-valuenow',String(done));ring.setAttribute('aria-valuemin','0');ring.setAttribute('aria-valuemax',String(available));ring.append(inner);metrics.append(stats,ring);hero.append(metrics);
  if(next){const n=node('div',null,'path-next');n.append(node('small',t('pathNext'),'path-overline'),node('h4',lessonTitle(...next)),node('p',chapterTitle(next[0]),'muted'),button(t('pathContinue'),()=>{[chapter,selectedLesson]=next;render()},'primary'));hero.append(n)}
  hero.append(node('p',t('pathRule'),'path-note'));if(!window.TrainerStore?.isLoggedIn())hero.append(node('p',t('pathGuest'),'path-note'));
  const all=node('div',null,'path-chapters');all.append(titleRow(t('pathAll'),t('pathChoose')));
  C.forEach((ls,i)=>{
   const n=ls.filter(lessonDone).length,avail=ls.filter(a=>a.length).length,look=looks[i],b=button('',()=>{chapter=i;selectedLesson=null;render()},'path-chapter'+(next?.[0]===i?' current':''));
   b.style.setProperty('--tint',look[1]);b.style.setProperty('--tone',look[2]);
   const icon=node('span',look[0],'path-symbol');icon.setAttribute('aria-hidden','true');
   const copy=node('span',null,'path-copy');copy.append(node('strong',chapterTitle(i)),node('small',t('pathChapterCount',{done:n,total:avail})+(n===avail?' · '+t('pathDone'):'')),track(n/Math.max(1,avail)*100));
   b.append(icon,copy,node('span','›','path-arrow'));all.append(b);
  });
  layout.append(hero,all);panel.append(layout);
 }
 function renderChapter(C){
  panel.append(button(t('pathBack'),()=>{chapter=null;render()},'path-back'),titleRow(chapterTitle(chapter),t('pathChoose')));
  C[chapter].forEach((activities,l)=>{
   const b=button('',()=>{selectedLesson=l;render()},'path-lesson');const num=node('span',lessonDone(activities)?'✓':String(l+1),'path-symbol');const copy=node('span',null,'path-copy');
   copy.append(node('strong',lessonTitle(chapter,l)),node('small',activities.length?(lessonDone(activities)?t('pathDone'):t('pathOpen')):t('pathUnavailable')));
   b.append(num,copy,node('span','›','path-arrow'));b.disabled=!activities.length;panel.append(b);
  });
 }
 function renderActivities(C){
  panel.append(button(chapterTitle(chapter),()=>{selectedLesson=null;render()},'path-back'),titleRow(lessonTitle(chapter,selectedLesson),t('pathActivities')));
  const activities=C[chapter][selectedLesson];
  activities.forEach((a,i)=>{
   const p=activityProgress(a), b=button('',()=>startPathActivity(a,lessonTitle(chapter,selectedLesson)+' · '+t(a.mode)), 'path-lesson');const copy=node('span',null,'path-copy');
   copy.append(node('strong',t(a.mode)+' · '+(i+1)),node('small',t('pathCorrect',{correct:p.correct,total:p.total})),track(p.correct/Math.max(1,p.total)*100));
   b.append(node('span',activityDone(a)?'✓':String(i+1),'path-symbol'),copy,node('span','›','path-arrow'));panel.append(b);
  });
  panel.append(node('p',t('pathDerived'),'muted'));
 }
 $('path-tab').onclick=()=>setView('path');$('free-tab').onclick=()=>setView('free');
 window.addEventListener('trainer-languagechange',()=>{chapter=null;selectedLesson=null;loadError=false;if(cache?.key!==pair())cache=null;if(isMenu())show()});
 window.addEventListener('trainer-userchange',()=>{chapter=null;selectedLesson=null});
 window.addEventListener('trainer-progresschange',()=>{if(isMenu()&&view==='path'&&cache?.key===pair())render()});
 window.TrainerPath={show};
 // The initial language screen should display its translations, not trigger data downloads.
 refreshInterface();
})();
