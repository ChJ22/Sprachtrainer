/* ST-006: written, device-specific guidance before training; audio only on request. */
(() => {
 'use strict';
 const COPY = {
 de: [
  'Hinweis zur Sprachausgabe','Damit du die Aussprache hören kannst, überprüfe bitte diese Einstellungen.','Stummmodus','Falls du nichts hörst, deaktiviere den Stummmodus über den Schalter, die Aktionstaste oder das Kontrollzentrum (je nach Modell).','Falls du nichts hörst, prüfe den Tonmodus deines Geräts.','Prüfe, dass Gerät und Browser-Tab nicht stummgeschaltet sind.','Medienlautstärke','Öffne das Kontrollzentrum und drehe den Lautstärkeregler auf.','Drücke die Lautstärketasten und erhöhe in der Lautstärkeübersicht „Medien“, nicht nur den Klingelton.','Erhöhe die Lautstärke für Medien bzw. die Lautsprecher.','Tonausgabe','Prüfe, ob der Ton über verbundene Bluetooth-Geräte oder Kopfhörer ausgegeben wird.','Sprachausgabe testen','Wenn du den Testsatz hörst, funktioniert die Tonausgabe.','Testsatz wird abgespielt …','Testsatz beendet. Nichts gehört? Prüfe die Einstellungen oben.','Der Testsatz konnte nicht abgespielt werden. Du kannst trotzdem üben.','Diesen Hinweis nicht mehr automatisch anzeigen (auf diesem Gerät)','Verstanden – Übung starten','Speichern & schließen','Abbrechen','Hinweis zur Sprachausgabe','Übungen funktionieren auch ohne Ton.'
 ],
 en: [
  'Speech playback guide','To hear pronunciation, check these settings.','Silent mode','If you cannot hear anything, turn off Silent mode using the switch, Action Button or Control Centre (depending on your model).','If you cannot hear anything, check your device’s sound mode.','Check that your device and browser tab are not muted.','Media volume','Open Control Centre and turn up the volume slider.','Press the volume keys and raise Media volume, not just the ringtone.','Turn up the media or speaker volume.','Audio output','Check whether sound is being routed to connected Bluetooth devices or headphones.','Test speech playback','If you hear the test sentence, audio playback is working.','Playing test sentence…','Test sentence finished. Heard nothing? Check the settings above.','The test sentence could not be played. You can still practise.','Do not show this guide automatically again (on this device)','Understood – start practice','Save & close','Cancel','Speech playback guide','You can practise without sound.'
 ],
 fr: [
  'Guide de la lecture audio','Pour entendre la prononciation, vérifiez ces réglages.','Mode silencieux','Si vous n’entendez rien, désactivez le mode silencieux via le commutateur, le bouton Action ou le centre de contrôle (selon le modèle).','Si vous n’entendez rien, vérifiez le mode sonore de votre appareil.','Vérifiez que l’appareil et l’onglet du navigateur ne sont pas en sourdine.','Volume multimédia','Ouvrez le centre de contrôle et augmentez le volume.','Appuyez sur les touches de volume et augmentez le volume des médias, pas seulement la sonnerie.','Augmentez le volume des médias ou des haut-parleurs.','Sortie audio','Vérifiez si le son est transmis à un appareil Bluetooth ou à des écouteurs connectés.','Tester la lecture audio','Si vous entendez la phrase de test, la lecture audio fonctionne.','Lecture de la phrase de test…','Test terminé. Aucun son ? Vérifiez les réglages ci-dessus.','Impossible de lire la phrase de test. Vous pouvez quand même pratiquer.','Ne plus afficher automatiquement ce guide (sur cet appareil)','Compris – commencer l’exercice','Enregistrer et fermer','Annuler','Guide de la lecture audio','Vous pouvez pratiquer sans son.'
 ],
 es: [
  'Guía de audio','Para escuchar la pronunciación, comprueba estos ajustes.','Modo silencioso','Si no oyes nada, desactiva el modo silencioso con el interruptor, el botón de acción o el centro de control (según el modelo).','Si no oyes nada, comprueba el modo de sonido de tu dispositivo.','Comprueba que el dispositivo y la pestaña del navegador no estén silenciados.','Volumen multimedia','Abre el centro de control y sube el volumen.','Pulsa los botones de volumen y aumenta el volumen multimedia, no solo el tono de llamada.','Sube el volumen multimedia o de los altavoces.','Salida de audio','Comprueba si el sonido sale por dispositivos Bluetooth o auriculares conectados.','Probar el audio','Si oyes la frase de prueba, el audio funciona.','Reproduciendo la frase de prueba…','Prueba terminada. ¿No has oído nada? Comprueba los ajustes anteriores.','No se pudo reproducir la frase de prueba. Puedes seguir practicando.','No mostrar esta guía automáticamente (en este dispositivo)','Entendido – empezar el ejercicio','Guardar y cerrar','Cancelar','Guía de audio','Puedes practicar sin sonido.'
 ],
 it: [
  'Guida alla riproduzione vocale','Per ascoltare la pronuncia, controlla queste impostazioni.','Modalità silenziosa','Se non senti nulla, disattiva la modalità silenziosa con l’interruttore, il tasto Azione o il Centro di Controllo (a seconda del modello).','Se non senti nulla, controlla la modalità audio del dispositivo.','Controlla che il dispositivo e la scheda del browser non siano silenziati.','Volume multimediale','Apri il Centro di Controllo e alza il volume.','Premi i tasti del volume e aumenta il volume dei contenuti multimediali, non solo della suoneria.','Aumenta il volume multimediale o degli altoparlanti.','Uscita audio','Controlla se l’audio viene riprodotto su dispositivi Bluetooth o cuffie collegati.','Prova la riproduzione vocale','Se senti la frase di prova, l’audio funziona.','Riproduzione della frase di prova…','Test terminato. Non hai sentito nulla? Controlla le impostazioni qui sopra.','Impossibile riprodurre la frase di prova. Puoi comunque esercitarti.','Non mostrare più automaticamente questa guida (su questo dispositivo)','Capito – inizia l’esercizio','Salva e chiudi','Annulla','Guida alla riproduzione vocale','Puoi esercitarti senza audio.'
 ],
 pl: [
  'Wskazówki dotyczące odtwarzania mowy','Aby usłyszeć wymowę, sprawdź te ustawienia.','Tryb cichy','Jeśli nic nie słyszysz, wyłącz tryb cichy przełącznikiem, przyciskiem czynności lub w centrum sterowania (zależnie od modelu).','Jeśli nic nie słyszysz, sprawdź tryb dźwięku urządzenia.','Sprawdź, czy urządzenie i karta przeglądarki nie są wyciszone.','Głośność multimediów','Otwórz centrum sterowania i zwiększ głośność suwakiem.','Naciśnij przyciski głośności i zwiększ głośność multimediów, a nie tylko dzwonka.','Zwiększ głośność multimediów lub głośników.','Wyjście dźwięku','Sprawdź, czy dźwięk jest odtwarzany przez podłączone urządzenia Bluetooth lub słuchawki.','Sprawdź odtwarzanie mowy','Jeśli słyszysz zdanie testowe, dźwięk działa.','Odtwarzanie zdania testowego…','Test zakończony. Nic nie słychać? Sprawdź ustawienia powyżej.','Nie udało się odtworzyć zdania testowego. Nadal możesz ćwiczyć.','Nie pokazuj automatycznie tych wskazówek (na tym urządzeniu)','Rozumiem – rozpocznij ćwiczenie','Zapisz i zamknij','Anuluj','Wskazówki dotyczące odtwarzania mowy','Możesz ćwiczyć bez dźwięku.'
 ]};
 const keys=['speechHintTitle','speechHintIntro','speechHintSilent','speechHintSilentiOS','speechHintSilentAndroid','speechHintSilentOther','speechHintVolume','speechHintVolumeiOS','speechHintVolumeAndroid','speechHintVolumeOther','speechHintOutput','speechHintOutputText','speechHintTest','speechHintTestHelp','speechHintPlaying','speechHintFinished','speechHintFailed','speechHintHide','speechHintStart','speechHintSave','speechHintCancel','speechHintOpen','speechHintWithout'];
 for (const [locale,values] of Object.entries(COPY)) {
  Object.assign(window.TRAINER_I18N.texts[locale], Object.fromEntries(keys.map((key,i)=>[key,values[i]])));
 }
 const tests={
  de:['de-DE','Hallo! Dies ist ein Test der Sprachausgabe.'],
  en:['en-GB','Hello! This is a speech playback test.'],
  fr:['fr-FR','Bonjour ! Ceci est un test de lecture audio.'],
  es:['es-ES','¡Hola! Esta es una prueba de voz.'],
  it:['it-IT','Ciao! Questa è una prova della riproduzione vocale.'],
  pl:['pl-PL','Cześć! To jest test odtwarzania mowy.']
 };
 const get=id=>document.getElementById(id);
 const dialog=get('speech-hint'), hide=get('speech-hint-hide'), confirm=get('speech-hint-confirm');
 const status=get('speech-hint-status'), test=get('speech-hint-test');
 const storageKey='trainer-st006-speech-hint-hidden';
 let suppressed=false, pending=null, testToken=0, utterance=null;
 try { suppressed=localStorage.getItem(storageKey)==='1'; } catch {}
 function platform(){
  const ua=navigator.userAgent||'';
  if (/iPad|iPhone|iPod/i.test(ua)||(/Mac/i.test(navigator.platform||'')&&navigator.maxTouchPoints>1)) return 'iOS';
  if (/Android/i.test(ua)) return 'Android';
  return 'Other';
 }
 function render(settings){
  // General interface translations are updated by the trainer itself. Rendering here
  // also covers a device-specific instruction and the contextual confirmation action.
  for(const el of dialog.querySelectorAll('[data-i18n]')) el.textContent=t(el.dataset.i18n);
  get('speech-hint-silent-text').textContent=t('speechHintSilent'+platform());
  get('speech-hint-volume-text').textContent=t('speechHintVolume'+platform());
  confirm.textContent=t(settings?'speechHintSave':'speechHintStart');
  hide.checked=suppressed;
  status.textContent='';
 }
 function stopTest(){
  testToken++;
  if(utterance){utterance=null;try{window.speechSynthesis.cancel()}catch{}}
  test.disabled=false;
 }
 function settle(accepted){
  if(!pending)return;
  const resolve=pending;pending=null;
  stopTest();
  if(accepted){
   suppressed=hide.checked;
   try{if(suppressed)localStorage.setItem(storageKey,'1');else localStorage.removeItem(storageKey)}catch{}
  }
  if(dialog.open)dialog.close();
  resolve(accepted);
 }
 function open(settings=false){
  if(pending)return Promise.resolve(false);
  if(!settings&&suppressed)return Promise.resolve(true);
  render(settings);
  // Old browsers without native modal dialogs still get a written confirmation.
  if(typeof dialog.showModal!=='function'){
   return Promise.resolve(window.confirm([t('speechHintTitle'),t('speechHintIntro'),get('speech-hint-silent-text').textContent,get('speech-hint-volume-text').textContent,t('speechHintOutputText'),t('speechHintWithout')].join('\n\n')));
  }
  return new Promise(resolve=>{
   pending=resolve;
   try{dialog.showModal()}catch{pending=null;resolve(false)}
  });
 }
 confirm.addEventListener('click',()=>settle(true));
 get('speech-hint-cancel').addEventListener('click',()=>settle(false));
 dialog.addEventListener('cancel',e=>{e.preventDefault();settle(false)});
 dialog.addEventListener('close',()=>{if(!dialog.open&&pending)settle(false)});
 get('speech-hint-open').addEventListener('click',()=>{void open(true)});
 window.addEventListener('trainer-userchange',()=>settle(false));
 window.addEventListener('trainer-languagechange',()=>settle(false));
 test.addEventListener('click',()=>{
  if(!dialog.open)return;
  stopTest();
  if(!('speechSynthesis' in window)||typeof window.SpeechSynthesisUtterance!=='function'){
   status.textContent=t('speechHintFailed');return;
  }
  const [locale,text]=tests[get('language').value]||tests[uiLanguage]||tests.de;
  const token=++testToken;
  try {
   const synth=window.speechSynthesis;
   synth.cancel();
   const speech=new SpeechSynthesisUtterance(text);
   speech.lang=locale;speech.rate=.85;
   const voice=synth.getVoices().find(v=>v.lang.toLowerCase()===locale.toLowerCase());
   if(voice)speech.voice=voice;
   utterance=speech;
   status.textContent=t('speechHintPlaying');
   const done=key=>{if(token!==testToken)return;utterance=null;status.textContent=t(key)};
   speech.onend=()=>done('speechHintFinished');
   speech.onerror=()=>done('speechHintFailed');
   synth.speak(speech);
  }catch{if(token===testToken){utterance=null;status.textContent=t('speechHintFailed')}}
 });
 window.TrainerSpeechHint={beforeExercise:()=>open(false)};
})();
