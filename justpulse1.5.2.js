/* JustRust • Pulse 1.5.1. Полная замена JS в пользовательских настройках. */
;(()=>{
 if(window.__jrPulseInstalled)return;
 window.__jrPulseInstalled=true;
 const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const make=(tag,cls='',text='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=text;if(tag==='button')e.type='button';return e};
 const demo=!!document.documentElement?.hasAttribute('data-jr-preview');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const art='https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/';
 // Настройки мониторинга JustRust x15. Часы и минуты указаны по Москве.
 const jrMonitor={
   id:'1055',
   address:'77.91.89.21:27040',
   refreshSeconds:60, // 0 — оставить только обновления платформы и ручную кнопку
   actualWipe:'', // пример ISO со смещением Москвы: 2026-12-29T15:15:00+03:00
   wipes:[
     {day:2,hour:15,minute:0,title:'Обычный вайп',kind:'usual',note:'Карта сбрасывается. Изученные чертежи сохраняются.'},
     {day:5,hour:15,minute:0,title:'Глобальный вайп',kind:'global',note:'Сбрасываются карта и все изученные чертежи.'}
   ]
 };
 // Setting's shop
const event = new CustomEvent("setCustomConfig")

window.productsGrid = 4;
window.currency = '₽';
window.defaultPaymentAmount = 100;
window.zeroToFree = true;
window.hideServerSelector = true;
window.hideFavorites = true;
newYearVibe = true;
window.oldDesignDropdownProduct = true;

if(!demo){
function disablecontext(e) {
	var clickedEl = (e==null) ? event.srcElement.tagName : e.target.tagName;
	if (clickedEl == "IMG") {
		alert(errorMsg);
		return false;
	}
}
var errorMsg = "Хватит копировать наши картинки.";
document.oncontextmenu = disablecontext;
document.addEventListener('contextmenu', event => event.preventDefault());

    document.onkeydown = function (e) {

        // disable F12 key
        if(e.keyCode == 123) {
            return false;
        }

        // disable I key
        if(e.ctrlKey && e.shiftKey && e.keyCode == 73){
            return false;
        }

        // disable J key
        if(e.ctrlKey && e.shiftKey && e.keyCode == 74) {
            return false;
        }

        // disable U key
        if(e.ctrlKey && e.keyCode == 85) {
            return false;
        }
    }
}
window.dispatchEvent(event);


 const pages={
 "wipeModal": {
  "title": "Вайп блок",
  "content": "<div class=\"xbox_custom_block\">\n${kitItemsHtml}\n<br>\n</div>"
 },
 "bindsModal": {
  "title": "Бинды и команды",
  "content": "<div class=\"xbox_custom_rules\" style=\"text-align: left;\">\n<ul>\n<p class=\"MsoNormal\"><span>Бинды</span></p>\n<p></p>\n<li> <span>?</span> bind [*] chat.say /menu - открывает меню сервера<br></li>\n<li> <span>?</span> bind [*] menu.tp - открытие меню телепортов<br></li>\n<li> <span>?</span> bind [*] menu.trade - открытие меню обмена<br></li>\n<li> <span>?</span> bind [*] menu.friend - меню телепортов к друзьям<br></li>\n<li> <span>?</span> bind [*] menu.friendset - открытие меню настройки друзей<br></li>\n<li> <span>?</span> bind [*] menu.up - открытие меню апгрейда<br></li>\n<li> <span>?</span> bind [*] remove.use - бинд на ремув<br></li>\n<li> <span>?</span> bind [*] upgrade.use - бинд на апгрейд</li>\n<p></p>\n\n<p class=\"MsoNormal\"><span>Команды</span></p>\n<p></p>\n<li> <span>?</span> /al - открыть меню настройки замков<br></li>\n<li> <span>?</span> /al cl - установить новый код<br></li>\n<li> <span>?</span> /al cl [2-10] - установить время закрытия новых дверей<br></li>\n<li> <span>?</span> /al cl - включить/выключить установку автодоводчика<br></li>\n<li> <span>?</span> /al t - включить/выключить автолок<br></li>\n<li> <span>?</span> /bandit - телепорт в лагерь бандитов<br></li>\n<li> <span>?</span> /block - открыть меню блокировки после вайпа<br></li>\n<li> <span>?</span> /bp - открыть рюкзак<br></li>\n<li> <span>?</span> /chat - открыть меню чата<br></li>\n<li> <span>?</span> /cr - включить/выключить прицел<br></li>\n<li> <span>?</span> /friend - открыть меню настройки друзей<br></li>\n<li> <span>?</span> /friend codelock - разрешить/запретить тиммейтам пользоваться вашими замками<br></li>\n<li> <span>?</span> /friend ff - включить/выключить урон по тиммейтам<br></li>\n<li> <span>?</span> /friend invite [ник] - пригласить в команду<br></li>\n<li> <span>?</span> /friend name [******] - изменить клан ТЕГ<br></li>\n<li> <span>?</span> /friend turret - авторизовать/выписать тиммейтов в ваших турелях<br></li>\n<li> <span>?</span> /home [***] - телепортация домой<br></li>\n<li> <span>?</span> /ignore [ник] - добавление игрока в черный список чата<br></li>\n<li> <span>?</span> /kit - открыть наборы сервера<br></li>\n<li> <span>?</span> /menu - открыть меню сервера<br></li>\n<li> <span>?</span> /outpost - телепорт в мирный город<br></li>\n<li> <span>?</span> /pinfo - сколько осталось времени привилегий<br></li>\n<li> <span>?</span> /rates - посмотреть свои рейты на сервере<br></li>\n<li> <span>?</span> /remove - удалить конструкцию<br></li>\n<li> <span>?</span> /rn - привязать свой вк для оповещения о рейдах<br></li>\n<li> <span>?</span> /scan - отобразить владельца постройки (нужно приобрести услугу)<br></li>\n<li> <span>?</span> /sethome [***] - сохранить точку дома<br></li>\n<li> <span>?</span> /shop - отрыть внутриигровой магазин<br></li>\n<li> <span>?</span> /skin - открыть меню изменения скинов предметов<br></li>\n<li> <span>?</span> /smelt - мгновенная плавка (нужно приобрести услугу)<br></li>\n<li> <span>?</span> /store - открыть меню корзины сайта сервера<br></li>\n<li> <span>?</span> /taxi - вызвать коптер такси<br></li>\n<li> <span>?</span> /team - открыть меню настройки друзей<br></li>\n<li> <span>?</span> /top - открыть меню статистики игроков<br></li>\n<li> <span>?</span> /tpa - принять запрос на телепорт<br></li>\n<li> <span>?</span> /tpc - отменить запрос на телепорт<br></li>\n<li> <span>?</span> /tpr [ник] - отправить запрос на телепорт<br></li>\n<li> <span>?</span> /trade [ник] - отправить запрос на обмен<br></li>\n<li> <span>?</span> /trade no - отклонить запрос на обмен<br></li>\n<li> <span>?</span> /trade yes - принять запрос на обмен<br></li>\n<li> <span>?</span> /trans - открыть меню вызова транспорта<br></li>\n<li> <span>?</span> /transfer - обмен JustCoin на Рубли на сайте<br></li>\n<li> <span>?</span> /transfer [ник steamid] сумма - перевод другому игроку JustCoin<br></li>\n<li> <span>?</span> /up [1-4] - установить тир автоулучшения при строительстве<br></li>\n<li> <span>?</span> /vs - присоединится / выйти к турниру Под Куполом Грома<br></li>\n<li> <span>?</span> /wipe - открыть меню расписания вайпов на сервере<br></li>\n<li> <span>?</span> F7 - отправить жалобу на игрока<br></li>\n</ul>\n</div>"
 },
 "rulesModal": {
  "title": "Правила",
  "content": "<div class=\"xbox_custom_rules\" style=\"text-align: left;\">\n<ul>\n<p class=\"MsoNormal\"><span>Основная информация</span></p>\n<p></p>\n<li>- <span>1.1</span> Использование сайта и сервера just-rust.ru означает безоговорочное согласие пользователя с настоящими правилами. В случае несогласия с этими условиями, пользователь должен воздержаться от использования данного ресурса.</li>\n<p></p>\n<p></p>\n<li>- <span>1.2</span> Играя на нашем сервере, Вы должны ознакомиться с правилами. Незнание правил не освобождает от наказания.</li>\n<p></p>\n<p></p>\n<li>- <span>1.3</span> Правила могут дополняться или изменяться в будущем. Пользователь обязан периодически следить за изменением правил.</li>\n<p></p>\n<p></p>\n<li>- <span>1.4</span> Модераторы сервера сами выбирают наказание для игрока в зависимости от нарушения и ситуации. Вы можете получить предупреждение, временный бан или вечный бан.</li>\n<p></p>\n<p></p>\n<li>- <span>1.5</span> Вы несёте ответственность за все свои аккаунты. Получив бан на старом аккаунте, Вы получите его и на новом.</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>Правила чата</span></p>\n<p></p>\n<li>- <span>2.1</span> Запрещено флудить однообразными сообщениями.</li>\n<p></p>\n<p></p>\n<li>- <span>2.2</span> Запрещено злоупотреблять сообщениями, написанные КАПСОМ.</li>\n<p></p>\n<p></p>\n<li>- <span>2.3</span> Запрещено рекламировать любые проекты, не связанные с JUST RUST.</li>\n<p></p>\n<p></p>\n<li>- <span>2.4</span> Запрещена любая клевета, дезинформация или ложь про администрацию или сервер. Наказание: на усмотрение администрации, от мута до перманент бана.</li>\n<p></p>\n<p></p>\n<li>- <span>2.5</span> Запрещено выдавать себя за администратора, модератора если Вы на самом деле им не являетесь. Наказание: на усмотрение администрации, от мута до перманент бана.</li>\n<p></p>\n<p></p>\n<li>- <span>2.6</span> Запрещено оскорблять представителей администрации и модерации, так же оскорблять сам сервер. Наказание: на усмотрение администрации, от мута до перманент бана.</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>Игровой процесс</span></p>\n<p></p>\n<li>- <span>3.1</span> Запрещено использовать/хранить/распространять стороннее программное обеспечение или любые другие средства (например читы или макросы), позволяющие получить преимущество над другими игроками. Наличие покупки/подписки приравнивается к хранению.</li>\n<p></p>\n<p></p>\n<li>- <span>3.2</span> Запрещено использование багов игры/сервера с целью или без цели получения преимущества над другими игроками.</li>\n<p></p>\n<p></p>\n<li>- <span>3.3</span> Запрещено превышать лимит игроков в команде. Все подробности в этом <u><strong><a href=\"https://vk.com/justrust?w=wall-146883635_7514\">посте</a></strong></u></li>\n<p></p>\n<p></p>\n<li>- <span>3.4</span> Запрещено строиться или хранить лут в камнях, скалах или под фундаментами.</li>\n<p></p>\n<p></p>\n<li>- <span>3.5</span> Запрещено загружать на таблички изображения, содержащие материалы оскорбительного и порнографического характера.</li>\n<p></p>\n<p></p>\n<li>- <span>3.6</span> Не запрещено повышать яркость монитора с целью лучшей видимости в ночное время.</li>\n<p></p>\n<p></p>\n<li>- <span>3.7</span> Не запрещено обманывать игроков при обмене, также не запрещено гриферство.</li>\n<p></p>\n<p></p>\n<li>- <span>3.8</span> Запрещены раздачи с нахождением больше 3-х людей в одном месте одновременно.</li>\n<p></p>\n<p></p>\n<li>- <span>3.9</span> Запрещены отели, хостелы, хосписы и прочие постройки идеологически нарушающие численность игроков в одной команде, так же запрещены ивенты по инициативе игрока или его тимы, (дуэли, игры, прятки) если они не согласованы с администрацией или концептуально нарушают максимальную численность игроков в одной команде. Наказание приравнивается к 3+, то бишь от 30 дней в бане.</li>\n<p></p>\n<p></p>\n<li>- <span>3.10</span> Запрещено играть с людьми не находясь в тиме, если админ/модер заметит людей, которые играют вместе и не находятся в тиме, вы, ваши тиммейты и тиммейты того, с кем вы играете получите бан за 3+. Если Вам хочется поиграть с кем-то когда Ваши тиммейты оффлайн, ливайте с тимы, вступайте к тому с кем хотите играть и играйте. В ином случае — блокировка.</li>\n<p></p>\n<p></p>\n<li>- <span>3.11</span> Строительство более 3 фундаментов от дома и шкафов ЗАПРЕЩЕНО! Огромные стены из фундаментов вокруг дома, карьера ит.п. ЗАПРЕЩЕНЫ! Постройки с нарушениями будут сносится без предупреждения!</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>Игроки</span></p>\n<p></p>\n<li>- <span>4.1</span> Запрещено использовать рекламу серверов/сайтов/проектов в нике. (на усмотрение администрации)</li>\n<p></p>\n<p></p>\n<li>- <span>4.2</span> Запрещено использовать чужие ник и аватарку, выдавая себя за модератора или администратора.</li>\n<p></p>\n<p></p>\n<li>- <span>4.3</span> Запрещено использование слов «ADMIN», «MODER», в любом возможном виде. За нарушение этих правил может быть любое наказание. Кик с сервера до устранения нарушения, принудительное изменение имени игрока модератором, удаление клана, бан или просто мут.</li>\n<p></p>\n<p></p>\n<li>- <span>4.4</span> Если ты считаешь уморительным написать о том, что у тебя Читы, Макросы или прочие сторонние программы, то буть готов посчитать смешным и то, что после этого признания ты отправишься в Бан, тобишь Признание в Чате = наличие Софта = Перманентный Бан.</li>\n<p></p>\n<p></p>\n<li>- <span>4.5</span> Помешали проведению турнира 1VS1 каким либо способом - БАН (не разбанивать) вам + всей вашей тиме, независимо от того, были они с вами или нет.</li>\n<p></p>\n<p></p>\n<li>- <span>4.6</span> Пираты тут вас банят по репортам, по kd, по логам античита, и.т.п., БЕЗ ПРОВЕРКИ!!!, единственный способ получить потом разбан скинуть запись игры перед баном, если вас что то не устраивает стоит воздержатся от игры на этом сервере или купить лицуху.</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>Дополнительная информация</span></p>\n<p></p>\n<li>- <span>5.1</span> Если Вас подозревают в читерстве и вызывают на проверку ПК, Вы имеете полное право отказаться от этого, но в этом случае мы будем вынуждены забанить Вас. Если Вы не читер и хотите продолжить играть у нас на серверах, согласитесь на проверку и выполните действия, которые Вам будет говорить модератор/администратор. Мы не будем сохранять или передавать любую информацию, не связанную с игрой Rust и читами, которую получим от Вас.</li>\n<p></p>\n<p></p>\n<li>- <span>5.2</span> С момента появления окна проверки на Вашем мониторе, у Вас есть 5 минут на предоставление дискорда и принятие заявки в друзья, если вы этого не сделаете, последует бан с причиной «отказ».</li>\n<p></p>\n<p></p>\n<li>- <span>5.3</span> Проверка ПК на наличие читов проводится только в тот момент, когда Вас на неё вызвали, при этом Вы обязаны оставаться на сервере. Если Вы покинули сервер, не предоставили контакты для связи или просите проверить Вас уже после бана, Вам будет отказано, и Вы останетесь забанены. Проверка осуществляется с помощью RustCheatCheck.</li>\n<p></p>\n<p></p>\n<li>- <span>5.4</span> Вы также имеете полное право отказаться от скачивания, но в этом случае мы будем вынуждены забанить Вас.</li>\n<p></p>\n<p></p>\n<li>- <span>5.5</span> Администрация сервера и модераторы имеют право в любой момент ограничить доступ ко всем ресурсам сервера без указания причины (игра на сервере, группа в ВКонтакте, Discord и т.д.).</li>\n<p></p>\n<p></p>\n<li>- <span>5.6</span> Администраторы и модераторы имеют право забанить всю тиму за нарушение правил сервера одним из участников команды (оскорбление, читы, макросы и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>5.7</span> Администраторы или модераторы не возвращают утерянный лут.</li>\n<p></p>\n<p></p>\n<li>- <span>5.8</span> Администраторы и модераторы имеют право забанить игрока, если он распространяет информацию о модераторах/администраторах, не доступную публично (сливы).</li>\n<p></p>\n<p></p>\n<li>- <span>5.9</span> Попытка обмана администрации или модерации сервера с целью или без цели получения выгоды карается бессрочным баном в группе сервера и на сервере.</li>\n<p></p>\n<p></p>\n<li>- <span>5.10</span> После того как вы оставили заявку на пост модератора, не нужно писать админам\\хелперам\\модераторам\\в лс группы: «Когда меня возьмут в модераторы и т.п»</li>\n<p></p>\n<p></p>\n<li>- <span>5.11</span> Если Вашего друга или тиммейта забанили на сервере, то не стоит обращаться в сообщения группы и требовать что-то, данные сообщения буду игнорироваться и наказываться. Пусть пишет человек, которого забанили, Ваш спам не принесёт результата, а наоборот лишь усугубит ситуацию.</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>Полномочия и обязанности Администрации</span></p>\n<p></p>\n<li>- <span>6.1</span> Администрация никому и ничем не обязана, данный проект не является коммерческим, и администрация работает добровольно на благо сервера.</li>\n<p></p>\n<p></p>\n<li>- <span>6.2</span> Администрация не несет ответственности за временную или постоянную невозможность использования сервера конкретным лицом или группой лиц. Ибо данные случаи могут быть вызваны блокировкой конкретного лица либо группы лиц, или же обстоятельствами не подвластными нашему влиянию.</li>\n<p></p>\n<p></p>\n<li>- <span>6.3</span> Администрация в праве при косвенной или прямой угрозе работоспособности проекта приостановить доступ лицу инициатору или всей его под-сети к ресурсам проекта.</li>\n<p></p>\n<p></p>\n<li>- <span>6.4</span> При попытке обмана администрации связанных с промокодами купленными на сайте <u><a href=\"https://funpay.com/\" rel=\"nofollow noopener\" target=\"_blank\">funpay.com</a></u> - вы будете забанены до окончания спора и вынесения решения арбитража FunPay.</ ?>\n<p></p>\n<p></p>\n<li>- Примеры попыток обмана:</li>\n<p></p>\n<p></p>\n<li>- Активация рабочего промокода и дальнейшие сообщения о том, что промокод не верен или не работает;</li>\n<p></p>\n<p></p>\n<li>- Не подтверждение заказа и игнорирование просьб администрации подтвердить выполнение заказа после активации промкода (после связи с Вами в игре/на сайте FunPay/VK/Discord);</li>\n<p></p>\n<p></p>\n<li>- Любые попытки обмануть администрацию наказываются.</li>\n<p></p>\n<br>\n</ul>\n</div>"
 },
 "returnModal": {
  "title": "Условия возврата",
  "content": "<div class=\"xbox_custom_rules\" style=\"text-align: left;\">\n<ul>\n<p class=\"MsoNormal\"><span>Условия использования</span></p>\n<p></p>\n<li>- <span>1</span> Вы соглашаетесь с тем, что после успешного совершения платежа вы не будете предъявлять споры или претензии платежным агрегаторам.</li>\n<p></p>\n<p></p>\n<li>- <span>2</span> Вы можете запросить возврат средств, если полученные услуги были оказаны не в полном объеме или не предоставлены в соответствии с условиями заказа.</li>\n<p></p>\n<p></p>\n<li>- <span>3</span> Возвраты за заказы производятся только на те реквизиты, с которых поступала оплата (карта банка или эл. кошелек).</li>\n<p></p>\n<p></p>\n<li>- <span>4</span> Оформить заявку на возврат можно в течение 24 часов с момента заказа/пополнения баланса.</li>\n<p></p>\n<p></p>\n<li>- <span>5</span> Для запроса возврата, свяжитесь с нашей службой поддержки по указанным контактным данным.</li>\n<p></p>\n<p></p>\n<li>- <span>6</span> При проведении подозрительных или мошеннических действий ваша подписка может быть приостановлена.</li>\n<p></p>\n<p></p>\n<li>- <span>7</span> Возврат средств возможен по запросу пользователя в службу поддержки сайта.</li>\n<p></p>\n<p></p>\n<li>- <span>8</span> Возврат осуществляется на выбранную пользователем платежную систему.</li>\n<p></p>\n<p></p>\n<li>- <span>9</span> Мы не несем ответственности за комиссию платежных агрегаторов, но уведомляем пользователя о возможных комиссиях при выводе средств с аккаунта.</li>\n<p></p>\n<br>\n</ul>\n</div>"
 },
 "kitStand": {
  "title": "Стандартные наборы",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary active\" data-modal=\"kitStand\">Стандартные наборы</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitVip\">VIP</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitPrem\">PREMIUM</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitJust\">JUST</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitDom\">DOMINATOR</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n<div class=\"serverheader\">Набор \"Мед\" - <span>Откат 15 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/syringe.medical.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/largemedkit.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/bandage.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Охотник\" - <span>Откат 15 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/arrow.wooden.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/arrow.bone.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/knife.combat.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/crossbow.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/bow.hunting.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Пайп\" - <span>Откат 15 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shotgun.waterpipe.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.shotgun.slug.png\">\n<div class=\"kit-item__quantity\">x3</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.shotgun.png\">\n<div class=\"kit-item__quantity\">x3</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Аир\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supply.signal.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Дом\" - <span>Откат 1 раз в вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/stones.png\">\n<div class=\"kit-item__quantity\">x20000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.refined.png\">\n<div class=\"kit-item__quantity\">x1500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/box.wooden.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/box.wooden.large.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/door.hinged.metal.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hammer.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sulfur.png\">\n<div class=\"kit-item__quantity\">x5000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/building.planner.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lowgradefuel.png\">\n<div class=\"kit-item__quantity\">x2000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cupboard.tool.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/leather.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/research.table.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/workbench1.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x15000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wood.png\">\n<div class=\"kit-item__quantity\">x25000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scrap.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cloth.png\">\n<div class=\"kit-item__quantity\">x1000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sleepingbag.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pookie.bear.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/furnace.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shelves.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sofa.pattern.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/coffin.storage.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/computerstation.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Компоненты\" - <span>Откат 1 раз в вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/propanetank.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gears.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smgbody.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/techparts.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sewingkit.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalblade.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalpipe.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalspring.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sheetmetal.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/riflebody.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsigns.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rope.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tarp.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/semibody.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/targeting.computer.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cctv.camera.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n</div>\n\n</div>\n</div>"
 },
 "kitVip": {
  "title": "VIP наборы",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"kitStand\">Стандартные наборы</button>\n<button class=\"btn btn-secondary active\" data-modal=\"kitVip\">VIP</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitPrem\">PREMIUM</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitJust\">JUST</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitDom\">DOMINATOR</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">   \n\n\n<div class=\"serverheader\">Набор \"Огненные инструменты\" <span>Доступен 1 раз за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/ftop.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fpick.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n\n<div class=\"serverheader\">Набор \"Ресурсы\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scrap.png\">\n<div class=\"kit-item__quantity\">x5000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wood.png\">\n<div class=\"kit-item__quantity\">x75000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.refined.png\">\n<div class=\"kit-item__quantity\">x5000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lowgradefuel.png\">\n<div class=\"kit-item__quantity\">x10000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sulfur.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/stones.png\">\n<div class=\"kit-item__quantity\">x50000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cloth.png\">\n<div class=\"kit-item__quantity\">x10000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/charcoal.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosives.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/targeting.computer.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cctv.camera.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x15000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pickaxe.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hatchet.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/crude.oil.png\">\n<div class=\"kit-item__quantity\">x1500</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Компоненты\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/techparts.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gears.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/semibody.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalpipe.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sewingkit.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalspring.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rope.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/riflebody.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsigns.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tarp.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sheetmetal.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smgbody.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/propanetank.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalblade.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Оружие\" - <span>Откат 3 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.kilt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pants.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/coffeecan.helmet.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hoodie.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shoes.boots.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/burlap.gloves.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.jacket.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.png\">\n<div class=\"kit-item__quantity\">x150</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.pistol.png\">\n<div class=\"kit-item__quantity\">x150</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smg.mp5.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.semiauto.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/syringe.medical.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/largemedkit.png\">\n<div class=\"kit-item__quantity\">x3</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/barricade.stone.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Бум\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.explosive.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supply.signal.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.basic.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rocket.launcher.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.satchel.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.timed.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n</div>\n\n</div>\n</div>"
 },
 "kitPrem": {
  "title": "PREMIUM наборы",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"kitStand\">Стандартные наборы</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitVip\">VIP</button>\n<button class=\"btn btn-secondary active\" data-modal=\"kitPrem\">PREMIUM</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitJust\">JUST</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitDom\">DOMINATOR</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n\n<div class=\"serverheader\">Набор \"Огненные инструменты\" <span>Доступен 1 раз за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fled.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/ftop2.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Ресурсы\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.refined.png\">\n<div class=\"kit-item__quantity\">x20000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x100000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scrap.png\">\n<div class=\"kit-item__quantity\">x15000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sulfur.png\">\n<div class=\"kit-item__quantity\">x80000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gunpowder.png\">\n<div class=\"kit-item__quantity\">x40000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cloth.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/leather.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/stones.png\">\n<div class=\"kit-item__quantity\">x150000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wood.png\">\n<div class=\"kit-item__quantity\">x300000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lowgradefuel.png\">\n<div class=\"kit-item__quantity\">x20000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/charcoal.png\">\n<div class=\"kit-item__quantity\">x100000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/crude.oil.png\">\n<div class=\"kit-item__quantity\">x5000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosives.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/targeting.computer.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cctv.camera.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/axe.salvaged.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/icepick.salvaged.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/electric.generator.small.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Компоненты\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalspring.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smgbody.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/semibody.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsigns.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sewingkit.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rope.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/propanetank.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalpipe.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalblade.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/riflebody.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/techparts.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gears.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sheetmetal.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tarp.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Оружие\" - <span>Откат 3 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tactical.gloves.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.facemask.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.plate.torso.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.kilt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hoodie.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pants.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shoes.boots.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.png\">\n<div class=\"kit-item__quantity\">x300</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wall.external.high.png\">\n<div class=\"kit-item__quantity\">x3</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.ak.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/largemedkit.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/barricade.wood.cover.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/syringe.medical.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.bolt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Бум\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.explosive.png\">\n<div class=\"kit-item__quantity\">x1500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.basic.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.fire.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/surveycharge.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/grenade.beancan.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rocket.launcher.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.satchel.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.timed.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supply.signal.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n</div>\n</div>\n\n</div>\n</div>"
 },
 "kitJust": {
  "title": "JUST наборы",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"kitStand\">Стандартные наборы</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitVip\">VIP</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitPrem\">PREMIUM</button>\n<button class=\"btn btn-secondary active\" data-modal=\"kitJust\">JUST</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitDom\">DOMINATOR</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n\n<div class=\"serverheader\">Набор \"Переработчик\" <span>Доступен 3 раза за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/rec.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n\n<div class=\"serverheader\">Набор \"Огненные инструменты\" <span>Откат 2 раза в вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fpil.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fmol.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Ресурсы\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sulfur.png\">\n<div class=\"kit-item__quantity\">x200000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gunpowder.png\">\n<div class=\"kit-item__quantity\">x100000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cloth.png\">\n<div class=\"kit-item__quantity\">x75000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/leather.png\">\n<div class=\"kit-item__quantity\">x75000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wood.png\">\n<div class=\"kit-item__quantity\">x700000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lowgradefuel.png\">\n<div class=\"kit-item__quantity\">x50000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scrap.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x200000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/stones.png\">\n<div class=\"kit-item__quantity\">x350000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/charcoal.png\">\n<div class=\"kit-item__quantity\">x300000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/crude.oil.png\">\n<div class=\"kit-item__quantity\">x15000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosives.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/targeting.computer.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.refined.png\">\n<div class=\"kit-item__quantity\">x50000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x30</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cctv.camera.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/chainsaw.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/jackhammer.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Компоненты\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gears.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/semibody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalpipe.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/riflebody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/techparts.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rope.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smgbody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalblade.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsigns.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sewingkit.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalspring.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tarp.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sheetmetal.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/propanetank.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Оружие\" - <span>Откат 1 час</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.facemask.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.plate.torso.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.kilt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shoes.boots.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pants.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hoodie.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.gloves.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.png\">\n<div class=\"kit-item__quantity\">x300</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.hv.png\">\n<div class=\"kit-item__quantity\">x300</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.grenadelauncher.he.png\">\n<div class=\"kit-item__quantity\">x12</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/multiplegrenadelauncher.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.lr300.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.bolt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wall.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.ak.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/largemedkit.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.l96.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/syringe.medical.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/barricade.wood.cover.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Бум\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.grenadelauncher.he.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supply.signal.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.fire.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.satchel.png\">\n<div class=\"kit-item__quantity\">x40</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rocket.launcher.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/multiplegrenadelauncher.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/grenade.beancan.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/surveycharge.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.timed.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.explosive.png\">\n<div class=\"kit-item__quantity\">x3000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.basic.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lmg.m249.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Дополнительный\" - <span>Доступен 1 раз за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.sam.png\">\n<div class=\"kit-item__quantity\">x250</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x1000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/coffin.storage.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gates.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wall.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/surveycharge.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/easter.goldegg.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/halloween.lootbag.large.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/mining.quarry.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/samsite.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/black.raspberries.png\">\n<div class=\"kit-item__quantity\">x1000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supertea.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/arcade.machine.chippy.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/autoturret.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/door.hinged.toptier.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/door.double.hinged.toptier.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.mlrs.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/aiming.module.mlrs.png\">\n<div class=\"kit-item__quantity\">x13</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/maxhealthtea.advanced.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scraptea.advanced.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/oretea.advanced.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/woodtea.advanced.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/electric.generator.small.png\">\n<div class=\"kit-item__quantity\">x3</div>\n</div>\n</div>\n</div>\n</div>\n\n</div>\n</div>"
 },
 "kitDom": {
  "title": "DOMINATOR наборы",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"kitStand\">Стандартные наборы</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitVip\">VIP</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitPrem\">PREMIUM</button>\n<button class=\"btn btn-secondary\" data-modal=\"kitJust\">JUST</button>\n<button class=\"btn btn-secondary active\" data-modal=\"kitDom\">DOMINATOR</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n\n<div class=\"serverheader\">Набор \"Переработчик\" <span>Доступен 5 раз за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/rec.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n\n<div class=\"serverheader\">Набор \"Огненные инструменты\" <span>Доступен 2 раза за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fpil.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/fmol.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Ресурсы\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sulfur.png\">\n<div class=\"kit-item__quantity\">x200000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gunpowder.png\">\n<div class=\"kit-item__quantity\">x100000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cloth.png\">\n<div class=\"kit-item__quantity\">x75000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/leather.png\">\n<div class=\"kit-item__quantity\">x75000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wood.png\">\n<div class=\"kit-item__quantity\">x700000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lowgradefuel.png\">\n<div class=\"kit-item__quantity\">x50000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scrap.png\">\n<div class=\"kit-item__quantity\">x30000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.fragments.png\">\n<div class=\"kit-item__quantity\">x200000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/stones.png\">\n<div class=\"kit-item__quantity\">x350000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/charcoal.png\">\n<div class=\"kit-item__quantity\">x300000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/crude.oil.png\">\n<div class=\"kit-item__quantity\">x15000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosives.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/targeting.computer.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.refined.png\">\n<div class=\"kit-item__quantity\">x50000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x30</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/cctv.camera.png\">\n<div class=\"kit-item__quantity\">x15</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/chainsaw.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/chainsaw.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/jackhammer.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/jackhammer.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Компоненты\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gears.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/semibody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalpipe.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/riflebody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/techparts.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rope.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/smgbody.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalblade.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsigns.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sewingkit.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metalspring.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tarp.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/sheetmetal.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/propanetank.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Оружие\" - <span>Откат 3 минуты</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/shoes.boots.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/hoodie.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/pants.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.plate.torso.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/roadsign.kilt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/metal.facemask.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/tactical.gloves.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.incendiary.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.hv.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.m39.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/grenade.f1.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.lr300.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.l96.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wall.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.ak.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/largemedkit.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/barricade.wood.cover.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rifle.bolt.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/syringe.medical.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Пулемёт\" - <span>Откат 15 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.grenadelauncher.he.png\">\n<div class=\"kit-item__quantity\">x18</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.hv.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.hv.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/heavy.plate.helmet.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/multiplegrenadelauncher.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/minigun.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/weapon.mod.small.scope.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lmg.m249.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/heavy.plate.jacket.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rocket.launcher.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/heavy.plate.pants.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Бум\" - <span>Откат 24 часа</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.grenadelauncher.he.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supply.signal.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.fire.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.satchel.png\">\n<div class=\"kit-item__quantity\">x40</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/rocket.launcher.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/multiplegrenadelauncher.png\">\n<div class=\"kit-item__quantity\">x2</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/grenade.beancan.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/surveycharge.png\">\n<div class=\"kit-item__quantity\">x75</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/explosive.timed.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rifle.explosive.png\">\n<div class=\"kit-item__quantity\">x3000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.basic.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/lmg.m249.png\">\n<div class=\"kit-item__quantity\">x1</div>\n</div>\n</div>\n</div>\n</div>\n\n<div class=\"serverheader\">Набор \"Дополнительный\" - <span>Доступен 1 раз за вайп</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/electric.generator.small.png\">\n<div class=\"kit-item__quantity\">x5</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.sam.png\">\n<div class=\"kit-item__quantity\">x500</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/coffin.storage.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/gates.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/wall.external.high.stone.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/surveycharge.png\">\n<div class=\"kit-item__quantity\">x200</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/easter.goldegg.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/halloween.lootbag.large.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/mining.quarry.png\">\n<div class=\"kit-item__quantity\">x4</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/samsite.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/arcade.machine.chippy.png\">\n<div class=\"kit-item__quantity\">x4</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/door.hinged.toptier.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/door.double.hinged.toptier.png\">\n<div class=\"kit-item__quantity\">x20</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/diesel_barrel.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/black.raspberries.png\">\n<div class=\"kit-item__quantity\">x2000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/maxhealthtea.advanced.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/scraptea.advanced.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/oretea.advanced.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/woodtea.advanced.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/supertea.png\">\n<div class=\"kit-item__quantity\">x10</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/autoturret.png\">\n<div class=\"kit-item__quantity\">x50</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/blueberries.png\">\n<div class=\"kit-item__quantity\">x2000</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/ammo.rocket.mlrs.png\">\n<div class=\"kit-item__quantity\">x100</div>\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/aiming.module.mlrs.png\">\n<div class=\"kit-item__quantity\">x25</div>\n</div>\n</div>\n</div>\n</div>\n\n</div>\n</div>"
 },
 "TrVip": {
  "title": "VIP транспорт",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary active\" data-modal=\"TrVip\">VIP транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrPrem\">PREMIUM транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrJust\">JUST транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrDom\">DOMINATOR транспорт</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n<div class=\"serverheader\">Транспорт 6 видов (команда /trans)- <span>Откат 5 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/horse.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/shar.png\">\n</div>\n</div>\n</div>\n</div>\n</div>"
 },
 "TrPrem": {
  "title": "PREMIUM транспорт",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"TrVip\">VIP транспорт</button>\n<button class=\"btn btn-secondary active\" data-modal=\"TrPrem\">PREMIUM транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrJust\">JUST транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrDom\">DOMINATOR транспорт</button>\n</div>\n\n\n<div class=\"xbox_custom_kits\">\n\n<div class=\"serverheader\">Транспорт 14 видов (команда  /trans)- <span>Откат 5 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/horse.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/shar.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/copter.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/vert.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/sneg.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/prig.png\">\n</div>\n</div>\n</div>\n</div>\n</div>"
 },
 "TrJust": {
  "title": "JUST транспорт",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"TrVip\">VIP транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrPrem\">PREMIUM транспорт</button>\n<button class=\"btn btn-secondary active\" data-modal=\"TrJust\">JUST транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrDom\">DOMINATOR транспорт</button>\n</div>\n\n<div class=\"xbox_custom_kits\">\n\n<div class=\"serverheader\">Транспорт 15 видов (команда  /trans)- <span>Откат 5 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/horse.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/shar.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/copter.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/vert.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/sneg.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/prig.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/priora.png\">\n</div>\n</div>\n</div>\n</div>\n</div>"
 },
 "TrDom": {
  "title": "DOMINATOR транспорт",
  "content": "<div class=\"store-categories\">\n<button class=\"btn btn-secondary\" data-modal=\"TrVip\">VIP транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrPrem\">PREMIUM транспорт</button>\n<button class=\"btn btn-secondary\" data-modal=\"TrJust\">JUST транспорт</button>\n<button class=\"btn btn-secondary active\" data-modal=\"TrDom\">DOMINATOR транспорт</button>\n</div>\n\n<div class=\"xbox_custom_kits\">\n\n<div class=\"serverheader\">Транспорт 18 видов (команда  /trans)- <span>Откат 5 минут</span></div>\n<div class=\"kit_set\">\n<div class=\"kit-items\">\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/horse.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/bike2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/shar.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/motik2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/copter.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/vert.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/lodka2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/submarine2.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/sneg.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/prig.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://raw.githubusercontent.com/DmitryJust/justpics/refs/heads/main/priora.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://i.imgur.com/THu2rro.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://i.imgur.com/nINv9Ta.png\">\n</div>\n</div>\n<div class=\"kit-items__item\">\n<div class=\"kit-item\">\n<img class=\"kit-item__image\" \nsrc=\"https://i.imgur.com/Z7IqbwY.png\">\n</div>\n</div>\n</div>\n</div>\n</div>"
 },
 "profilerulesModal": {
  "title": "Правила",
  "content": "<div class=\"xbox_custom_rules\" style=\"text-align: left;\">\n<ul>\n<p class=\"MsoNormal\"><span>ИГРОВОЙ ПРОЦЕСС</span></p>\n<p></p>\n<li>- <span>1.0</span> ЗАПРЕЩЕНО Использовать/Хранить/Распространять стороннее ПО или любые другие средства (ЧИТЫ/МАКРОСЫ/СПУФЕРЫ/ПРОСВЕТ), позволяющие получить преимущество над другими игроками.Наличие покупок запрещенного ПО:(Читы/Макросы/Спуферы, Просветы и т.п) приравнивается к хранению.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (БАН НАВСЕГДА).</li>\n<p></p>\n<p></p>\n<li>- <span>1.1</span> ЗАПРЕЩЕНО Использование багов игры/сервера: (Строиться/Хранить лут в текстурах, использовать прозрачный сет ,а также использовать другие баги игры/сервера, которые дают преимущество над другими игроками).</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1 ДЕНЬ).</li>\n<p></p>\n<p></p>\n<li>- При обнаружении бага или недоработки карты/сервера незамедлительно сообщите администрации об этом через сообщение в нашу группу ВКонтакте или Discord.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1-ый раз БАН 1 ДЕНЬ / 2-ой раз БАН 7 ДНЕЙ).</li>\n<p></p>\n<p></p>\n<li>- <span>1.2</span> Постройка длинных \"усов\" у дома.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается: (1-ый раз ПРЕДУПРЕЖДЕНИЕ / 2-ой раз БАН 1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>1.3</span> КИДАТЬ на кастомки ЗАПРЕЩЕНО (продавая кастомку за игровую валюту (сера, металл, мвк и т.д.) Вы обязуетесь снести все свои фундаменты(сетхомы) при передаче кастомки. Обманывать строго ЗАПРЕЩЕНО.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>1.4</span> Обманывать игроков ЗАПРЕЩЕНО (писать в чат, что телепортируете игрока в Сейф зону, а по итогу телепортируете в другое место и убьете).</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>1.5</span> Гриферство ЗАПРЕЩЕНО (после рейда откидывать свой сетхом и время от времени тепаться в этот же дом, забирая ресурсы и убивая хозяина)</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>1.6</span> ЗАПРЕЩЕНО себя выдавать за модерацию/администрацию проекта.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (30 ДНЕЙ)</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>ПРОВЕРКА ИГРОКОВ</span></p>\n<p></p>\n<li>- <span>2.0</span> Администрация/Модерация в любой момент имеет право проверить Ваш ПК на наличие читов/макросов. На предоставление дискорда - 5 минут. По истечению 5 минут - бан за отказ от проверки. Мы не будем сохранять или передавать любую информацию, не связанную с растом и читами, которую получим от Вас.</li>\n<p></p>\n<p></p>\n<li>- Выход с проверки, Отказ от проверки, Чистка Пк : (БАН НАВСЕГДА).</li>\n<p></p>\n<p></p>\n<li>- Не предоставлении информации модератору: (БАН НАВСЕГДА).</li>\n<p></p>\n<p></p>\n<li>- <span>2.1</span> Модерация/Администрация сервера вправе сама решать, как наказать игрока за то или иное нарушение. Игрок может отделаться простым предупреждением, а может и попасть в бессрочный бан.</li>\n<p></p>\n<p></p>\n<li>- <span>2.2</span> Если при проверке у вас были обнаружены Читы/Макросы/Спуфер/подписки на запрещенное ПО/ подписки на ДС-каналы с Читами/Макросами или найдены следы удаленных Макросов/Читов/Спуферов: (БАН НАВСЕГДА). Постоянные тиммейты банятся на срок - 30 дней.</li>\n<p></p>\n<p></p>\n<li>- <span>2.3</span> Если у вас имеются баны на других проектах МЕНЕЕ ГОДА, либо же EAC баны на других аккаунтах МЕНЕЕ 90 ДНЕЙ: (БАН НАВСЕГДА). Вы несете ответственность за свои аккаунты.</li>\n<p></p>\n<p></p>\n<li>- <span>2.4</span> Мультиаккаунты ЗАПРЕЩЕНЫ (обход основного бана посредством игры с другого акка ): (БАН НАВСЕГДА)</li>\n<p></p>\n<p></p>\n<li>- <span>2.5</span> ПОДКУП модератора на проверке : (БАН НАВСЕГДА). В случае , если модератор принял данное предложение, то последует снятие с должности и бан по причине - Превышение полномочий модератором. (БАН НАВСЕГДА).</li>\n<p></p>\n<p></p>\n<li>- <span>2.6</span> Если при проверке у вас была обнаружена чистка пк : (БАН НАВСЕГДА) Постоянные тиммейты наказываются баном: (30 ДНЕЙ).</li>\n<p></p>\n<p></p>\n<li>- <span>2.7</span> При проверке вы обязаны скачать архив с программами для проверки на запрещенные файлы. Ссылка на скачивание архива https://disk.yandex.ru/d/2JJTnNdcZ0IdeA Если же вы отказываетесь,то модератор имеет полное право вас забанить по пункту правил: 1.0</li>\n<p></p>\n<p></p>\n<li>- <span>2.8</span> Если у вас плохое качество демонстрации экрана,то вы будете обязаны скачать AnyDesk с официального сайта: https://anydesk.com/ru/downloads Если же вы отказываетесь,то модератор имеет полное право вас забанить по пункту правил: 1.0</li>\n<p></p>\n<p></p>\n<li>- <span>2.9</span> Запрещено иметь версию Windows, которая чистит за собой недавние действия, логи, отключен Prefetch. Для игры на проекте нужно в переустановить Windows https://www.microsoft.com/ru-ru/software-download/</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>ЧАТ</span></p>\n<p></p>\n<li>- <span>3.0</span> ЗАПРЕЩЕНО флудить/спамить в чат ( Повторять одни и те-же строчки/буквы в чат от 3-ёх сообщений подряд - МУТ 5 МИНУТ).</li>\n<p></p>\n<p></p>\n<li>- <span>3.1</span> ЗАПРЕЩЕНЫ жёсткие оскорбления, такие как д**б**б, х**с*с, бл***на и т.д. (МУТ 5 МИНУТ)</li>\n<p></p>\n<p></p>\n<li>- <span>3.2</span> РАЗРЕШЕНЫ лёгкие маты и оскорбления, такие как с**а, б***ь, к*з*л,ч*о, т*п*ц* , д**н и им подобные</li>\n<p></p>\n<p></p>\n<li>- <span>3.3</span> За многократное НАРУШЕНИЕ, более 5-6 мутов за жёсткие оскорбления , игрок может получить игровой мут на долгий срок</li>\n<p></p>\n<p></p>\n<li>- <span>3.4</span> ЗАПРЕЩЕНО оскорблять/упоминать родителей ( За плохое упоминание родителей, игрок получит МУТ НА 1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>3.5</span> ЗАПРЕЩЕНА реклама сторонних проектов в любой форме наказание: (МУТ НА 1 ДЕНЬ)</li>\n<p></p>\n<p></p>\n<li>- <span>3.6</span> ЗАПРЕЩЕНЫ жёсткие оскорбления Администрации/Модерации/Сервера : (1-ый раз МУТ 5 МИНУТ / повторный раз МУТ 10-15 МИНУТ)</li>\n<p></p>\n<p></p>\n<li>- <span>3.7</span> ЗАПРЕЩЕНО разжигать межнациональные конфликты: (1-ый раз МУТ 5 МИНУТ / повторный раз МУТ 10-15 МИНУТ)</li>\n<p></p>\n<br>\n<p class=\"MsoNormal\"><span>ЛИМИТ ИГРОКОВ</span></p>\n<p></p>\n<li>- <span>4.0</span> ЗАПРЕЩЕНО играть в команде более 3-ёх человек. Нарушение данного правила наказывается баном: (1- ый раз 3 ДНЯ, 2-ой 7 ДНЕЙ и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>4.1</span> ЗАПРЕЩЕНО играть с другим (-ими) тиммейтами, пока основные ОФЛАЙН. Нарушение данного правила наказывается баном: (1- ый раз 3 ДНЯ, 2-ой раз 7 ДНЕЙ и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>4.2</span> ЗАПРЕЩЕНА постоянная смена тиммейта ( РАЗРЕШЕНА 1 смена за вайп). Нарушение данного правила наказывается баном: (1- ый раз 3 ДНЯ, 2-ой раз 7 ДНЕЙ и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>4.3</span> ЗАПРЕЩЕНО строить дома(деревни) по соседству с дружественными группами игроков, тем самым создавать коалиции.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (3 ДНЯ)</li>\n<p></p>\n<p></p>\n<li>- Для CLANS ЗАПРЕЩЕНЫ альянсы (когда два клана объединяются и атакуют другой клан).</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1-ый раз 3 дня, 2-ой раз 7 дней и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>4.4</span> ЗАПРЕЩЕНО играть с другим (-ими) игроками, если у Вас разные пачки (зелёнка).</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1- ый раз 3 ДНЯ, 2-ой раз 7 ДНЕЙ и т.д.)</li>\n<p></p>\n<p></p>\n<li>- <span>4.5</span> ЗАПРЕЩЕНО строить отели.</li>\n<p></p>\n<p></p>\n<li>- Нарушение данного правила наказывается баном: (1- ый раз 3 ДНЯ, 2-ой раз 7 ДНЕЙ и т.д.)</li>\n<p></p>\n<p></p>\n<li>- Любые совместные действия будут наказываться!</li>\n<p></p>\n<br>\n</ul>\n<div class=\"unban\" style=\"background: #333; border-radius: 10px; padding: 20px;\">\n<p class=\"MsoNormal2\" style=\"font-weight: bold; margin-bottom: 5px; font-size: 24px;\">Возможность разблокировки</p><span>Заявку на разблокировку аккаунта можно подать через года после бана, если вы получили бан по причине читы, макросы и в некоторых случаях игра с читером. Подать заявку можно в свободной форме в <a class=\"unbancolor\" href=\"https://vk.com/fox_rust\" target=\"_blank\" rel=\"noopener noreferrer\">группу ВК</a></span></div>\n</div>"
 }
};
const wipeConfig={
    "Настройка блокировок": {
      "Настройка блокировок оружия и инструментов": {
        "shotgun.double": {"Время блокировки данного предмета(в часах)": 1},
        "pistol.revolver": {"Время блокировки данного предмета(в часах)": 1},
        "flamethrower": {"Время блокировки данного предмета(в часах)": 1},
        "pistol.prototype17": {"Время блокировки данного предмета(в часах)": 2},
        "pistol.python": {"Время блокировки данного предмета(в часах)": 2},
        "pistol.semiauto": {"Время блокировки данного предмета(в часах)": 2},
        "pistol.semiauto.a.m15": {"Время блокировки данного предмета(в часах)": 2},
        "revolver.hc": {"Время блокировки данного предмета(в часах)": 2},
        "t1_smg": {"Время блокировки данного предмета(в часах)": 2},
        "pistol.m92": {"Время блокировки данного предмета(в часах)": 2},
        "shotgun.pump": {"Время блокировки данного предмета(в часах)": 2},
        "shotgun.spas12": {"Время блокировки данного предмета(в часах)": 2},
        "krieg.shotgun": {"Время блокировки данного предмета(в часах)": 2},
        "shotgun.m4": {"Время блокировки данного предмета(в часах)": 3},
        "smg.2": {"Время блокировки данного предмета(в часах)": 3},
        "smg.thompson": {"Время блокировки данного предмета(в часах)": 3},
        "rifle.semiauto": {"Время блокировки данного предмета(в часах)": 3},
        "military flamethrower": {"Время блокировки данного предмета(в часах)": 3},
        "smg.mp5": {"Время блокировки данного предмета(в часах)": 3},
        "rifle.ak": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.ak.diver": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.ak.ice": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.ak.jungle": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.ak.med": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.lr300": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.m39": {"Время блокировки данного предмета(в часах)": 4},
        "rifle.bolt": {"Время блокировки данного предмета(в часах)": 4},
        "hmlmg": {"Время блокировки данного предмета(в часах)": 16},
        "rifle.l96": {"Время блокировки данного предмета(в часах)": 19},
        "lmg.m249": {"Время блокировки данного предмета(в часах)": 24},
        "minigun": {"Время блокировки данного предмета(в часах)": 24}
      },
      "Настройка блокировок снаряжения": {
        "coffeecan.helmet": {"Время блокировки данного предмета(в часах)": 3},
        "roadsign.gloves": {"Время блокировки данного предмета(в часах)": 3},
        "roadsign.jacket": {"Время блокировки данного предмета(в часах)": 3},
        "knightsarmour.helmet": {"Время блокировки данного предмета(в часах)": 3},
        "knighttorso.armour": {"Время блокировки данного предмета(в часах)": 3},
        "knightsarmour.skirt": {"Время блокировки данного предмета(в часах)": 3},
        "roadsign.kilt": {"Время блокировки данного предмета(в часах)": 3},
        "metal.facemask": {"Время блокировки данного предмета(в часах)": 4},
        "metal.plate.torso": {"Время блокировки данного предмета(в часах)": 4},
        "metal.plate.torso.icevest": {"Время блокировки данного предмета(в часах)": 4},
        "heavy.plate.helmet": {"Время блокировки данного предмета(в часах)": 19},
        "heavy.plate.jacket": {"Время блокировки данного предмета(в часах)": 19},
        "heavy.plate.pants": {"Время блокировки данного предмета(в часах)": 19}
      },
      "Настройка блокировок взрывчатки": {
        "grenade.molotov": {"Время блокировки данного предмета(в часах)": 1},
        "grenade.bee": {"Время блокировки данного предмета(в часах)": 1},
        "hammer.salvaged": {"Время блокировки данного предмета(в часах)": 1},
        "ammo.grenadelauncher.buckshot": {"Время блокировки данного предмета(в часах)": 2},
        "ammo.grenadelauncher.smoke": {"Время блокировки данного предмета(в часах)": 2},
        "catapult": {"Время блокировки данного предмета(в часах)": 7},
        "batteringram": {"Время блокировки данного предмета(в часах)": 7},
        "ballista.static": {"Время блокировки данного предмета(в часах)": 7},
        "ballista.mounted": {"Время блокировки данного предмета(в часах)": 7},
        "siegetower": {"Время блокировки данного предмета(в часах)": 7},
        "catapult.ammo.incendiary": {"Время блокировки данного предмета(в часах)": 7},
        "grenade.f1": {"Время блокировки данного предмета(в часах)": 7},
        "grenade.beancan": {"Время блокировки данного предмета(в часах)": 7},
        "surveycharge": {"Время блокировки данного предмета(в часах)": 7},
        "submarine.torpedo.straight": {"Время блокировки данного предмета(в часах)": 7},
        "catapult.ammo.explosive": {"Время блокировки данного предмета(в часах)": 14},
        "explosive.satchel": {"Время блокировки данного предмета(в часах)": 16},
        "ammo.rifle.explosive": {"Время блокировки данного предмета(в часах)": 19},
        "ammo.grenadelauncher.he": {"Время блокировки данного предмета(в часах)": 19},
        "ammo.rocket.hv": {"Время блокировки данного предмета(в часах)": 19},
        "ammo.rocket.fire": {"Время блокировки данного предмета(в часах)": 19},
        "explosive.timed": {"Время блокировки данного предмета(в часах)": 24},
        "ammo.rocket.basic": {"Время блокировки данного предмета(в часах)": 24},
        "ammo.rocket.mlrs": {"Время блокировки данного предмета(в часах)": 24}
      }
    }
  };
 // Единая шкала времени для календаря, мониторинга и блокировок.
 const DAY=86400000,HOUR=3600000,MSK=3*HOUR;
 const moscowDay=at=>Math.floor((at+MSK)/DAY)*DAY;
 const two=n=>String(n).padStart(2,'0');
 const dateFmtJR=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long'});
 const formatAt=t=>dateFmtJR.format(t)+' · '+two(new Date(t+MSK).getUTCHours())+':'+two(new Date(t+MSK).getUTCMinutes())+' МСК';
 function countdown(ms){
   const s=Math.max(0,Math.ceil(ms/1000));
   return (s>=86400?Math.floor(s/86400)+' д ':'')+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(two).join(':')
 }
 function wipeRange(now){
   const day=moscowDay(now),weekday=new Date(day).getUTCDay();
   let last=null,next=null;
   for(const slot of jrMonitor.wipes){
     let at=day+((slot.day-weekday+7)%7)*DAY+(slot.hour*60+slot.minute)*60000-MSK;
     if(at<=now)at+=7*DAY;
     if(!next||at<next.at)next={...slot,at};
     if(!last||at-7*DAY>last.at)last={...slot,at:at-7*DAY};
   }
   const actual=Date.parse(jrMonitor.actualWipe);
   // Однократная корректировка для задержанного вайпа. Действует до следующего планового.
   if(actual>=last.at&&actual<=now)last={...last,at:actual,actual:true};
   return {last,next};
 }
 const itemNames={
  "shotgun.double": "Двустволка",
  "pistol.revolver": "Револьвер",
  "flamethrower": "Огнемёт",
  "pistol.prototype17": "Prototype 17",
  "pistol.python": "Питон",
  "pistol.semiauto": "Пистолет P2",
  "pistol.semiauto.a.m15": "Пистолет M15",
  "revolver.hc": "Револьвер HC",
  "t1_smg": "Самодельный ПП",
  "pistol.m92": "Пистолет M92",
  "shotgun.pump": "Помповый дробовик",
  "shotgun.spas12": "SPAS-12",
  "krieg.shotgun": "Дробовик Krieg",
  "shotgun.m4": "Дробовик M4",
  "smg.2": "Кастомный ПП",
  "smg.thompson": "Томпсон",
  "rifle.semiauto": "Полуавтоматическая винтовка",
  "military flamethrower": "Военный огнемёт",
  "smg.mp5": "MP5",
  "rifle.ak": "АК-47",
  "rifle.ak.diver": "АК «Водолаз»",
  "rifle.ak.ice": "Ледяной АК",
  "rifle.ak.jungle": "АК «Джунгли»",
  "rifle.ak.med": "АК «Медик»",
  "rifle.lr300": "LR-300",
  "rifle.m39": "Винтовка M39",
  "rifle.bolt": "Болтовка",
  "hmlmg": "Пулемёт HMLMG",
  "rifle.l96": "Винтовка L96",
  "lmg.m249": "Пулемёт M249",
  "minigun": "Миниган",
  "coffeecan.helmet": "Шлем из банки",
  "roadsign.gloves": "Дорожные перчатки",
  "roadsign.jacket": "Дорожная броня",
  "knightsarmour.helmet": "Рыцарский шлем",
  "knighttorso.armour": "Рыцарский нагрудник",
  "knightsarmour.skirt": "Рыцарская юбка",
  "roadsign.kilt": "Дорожный килт",
  "metal.facemask": "Металлическая маска",
  "metal.plate.torso": "Металлический нагрудник",
  "metal.plate.torso.icevest": "Ледяной нагрудник",
  "heavy.plate.helmet": "Тяжёлый шлем",
  "heavy.plate.jacket": "Тяжёлый нагрудник",
  "heavy.plate.pants": "Тяжёлые штаны",
  "grenade.molotov": "Коктейль Молотова",
  "grenade.bee": "Пчелиная граната",
  "hammer.salvaged": "Самодельный молот",
  "ammo.grenadelauncher.buckshot": "Картечь 40 мм",
  "ammo.grenadelauncher.smoke": "Дымовая граната 40 мм",
  "catapult": "Катапульта",
  "batteringram": "Таран",
  "ballista.static": "Стационарная баллиста",
  "ballista.mounted": "Передвижная баллиста",
  "siegetower": "Осадная башня",
  "catapult.ammo.incendiary": "Зажигательный снаряд",
  "grenade.f1": "Граната F1",
  "grenade.beancan": "Бобовая граната",
  "surveycharge": "Геологический заряд",
  "submarine.torpedo.straight": "Торпеда",
  "catapult.ammo.explosive": "Разрывной снаряд",
  "explosive.satchel": "Сумка с зарядом",
  "ammo.rifle.explosive": "Разрывные патроны",
  "ammo.grenadelauncher.he": "Осколочная граната 40 мм",
  "ammo.rocket.hv": "Скоростная ракета",
  "ammo.rocket.fire": "Зажигательная ракета",
  "explosive.timed": "Взрывчатка C4",
  "ammo.rocket.basic": "Ракета",
  "ammo.rocket.mlrs": "Ракета РСЗО"
};
 const limits=Object.values(wipeConfig['Настройка блокировок']).flatMap((set,group)=>
   Object.entries(set).map(([id,opt])=>({id,group,name:itemNames[id]||id,hours:Number(opt['Время блокировки данного предмета(в часах)'])}))).sort((a,b)=>a.hours-b.hours);
 let sheetTimer=0;
 function sheetClock(fn){
   clearInterval(sheetTimer);fn();
   sheetTimer=setInterval(()=>{if(!layer?.isConnected){clearInterval(sheetTimer);return}if(!document.hidden)fn()},1000)
 }
 const pathsJR={
   lock:'M6 10h12v11H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
   check:'M5 12l4 4L19 6',
   clock:'M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
   calendar:'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M8 15h1 M14 15h1',
   copy:'M9 9h12v12H9z M5 15H3V3h12v2',
   profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
   cart:'M2 3h3l3 13h11l3-9H6 M10 20h.1 M18 20h.1',
   history:'M3 11a9 9 0 1 1 2 7 M3 5v6h6 M12 7v5l4 2'
 };
 const jrIcon=k=>'<svg class="jrx-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+pathsJR[k]+'"/></svg>';
 function wipeBoard(){
   const area=shell('Вайпблок','wipeModal');
   area.innerHTML=`
    <div class="jrx-summary">
     <div><small class="jrx-start"></small><strong class="jrx-total"></strong></div>
     <div class="jrx-next"><small></small><b></b></div>
     <div class="jrx-meter"><i></i></div>
    </div>
    <div class="jrx-filters"><div class="jrx-filter" role="group" aria-label="Статус предметов"></div>
     <select aria-label="Категория предметов"><option value="-1">Все категории</option><option value="0">Оружие</option><option value="1">Снаряжение</option><option value="2">Взрывчатка</option></select>
    </div>
    <div class="jrx-inspect" aria-live="polite" hidden></div>
    <div class="jrx-empty" hidden></div><div class="jr15-waves"></div>`;
   const pick=s=>$(s,area),list=pick('.jr15-waves'),filter=pick('.jrx-filter'),inspect=pick('.jrx-inspect');
   const toCal=make('button','jrx-switch','Календарь');toCal.onclick=calendar;
   $('.jr-sheet-foot',layer).prepend(toCal);
   let state=0,group=-1,offset=null,selected=null,previous=-1,start=0;
   const resetRows=()=>waves.forEach(w=>{w.grid.scrollLeft=0});
   const buttons=['Все','Заблокированы','Доступны'].map((name,i)=>{
     const btn=make('button','',name);filter.append(btn);btn.onclick=()=>{state=i;resetRows();update(true)};return btn
   });
   pick('select').onchange=e=>{group=Number(e.target.value);resetRows();update(true)};
   // В каждой волне свой ряд. Порядок задаётся отсортированным wipeConfig.
   const waves=new Map();
   const entries=limits.map(item=>{
     if(!waves.has(item.hours)){
       const section=make('section','jr15-wave'),heading=make('h3'),grid=make('div','jrx-list');
       const hour=make('strong','', '+'+item.hours+' ч'),date=make('span'),count=make('small');
       const controls=make('div','jr15-scroll'),back=make('button','','‹'),next=make('button','','›');
       back.setAttribute('aria-label','Назад в ряду +'+item.hours+' ч');
       next.setAttribute('aria-label','Дальше в ряду +'+item.hours+' ч');
       controls.append(back,next);
       heading.append(hour,date,count,controls);section.append(heading,grid);list.append(section);
       const resize=()=>{
         const max=grid.scrollWidth-grid.clientWidth;
         controls.hidden=max<2;
         back.disabled=grid.scrollLeft<=1;
         next.disabled=grid.scrollLeft>=max-1
       };
       const step=direction=>grid.scrollBy({left:direction*grid.clientWidth,behavior:reduced.matches?'instant':'smooth'});
       back.onclick=()=>step(-1);next.onclick=()=>step(1);
       grid.onscroll=resize;
       if(window.ResizeObserver)new ResizeObserver(resize).observe(grid);
       grid.setAttribute('aria-label','Через '+item.hours+' ч после вайпа');
       grid.setAttribute('role','group');
       waves.set(item.hours,{section,grid,date,count,resize})
     }
     const node=make('button','jrx-loot'),pic=make('img'),label=make('span','jrx-label',item.name),ring=make('span','jrx-ring'),status=make('span','jrx-remaining');
     node.dataset.item=item.id;node.title=item.name+' · '+item.hours+' ч после вайпа';node.setAttribute('aria-pressed','false');
     pic.alt='';pic.loading='lazy';pic.decoding='async';pic.width=72;pic.height=72;
     pic.src=(demo&&window.jrDemoIcons?.[item.id])||'https://raw.githubusercontent.com/rostov114/rust-items/refs/heads/main/'+encodeURIComponent(item.id)+'.png';
     pic.onerror=()=>{pic.hidden=true;node.classList.add('jrx-noart')};
     node.append(pic,ring,label,status);waves.get(item.hours).grid.append(node);
     const entry={...item,node,ring,status,free:null};
     node.onclick=()=>{selected=selected===entry?null:entry;update(true)};
     return entry
   });
   const tip=make('span','jrx-tip');
   let range=null,reset=null;
   if(demo){
     const preview=make('div','jrx-preview');
     preview.innerHTML='<label>Пример <input type="range" min="0" max="1440" step="1" value="180" aria-label="Минут после вайпа"></label><output>По времени МСК</output><button type="button">Сейчас</button>';
     pick('.jrx-summary').after(preview);range=$('input',preview);reset=$('button',preview);
     range.oninput=()=>{offset=Number(range.value)*60000;update(true)};
     reset.onclick=()=>{offset=null;update(true)};
   }
   function update(force=false){
     const now=Date.now(),{last,next}=wipeRange(now),elapsed=offset??now-last.at;
     const count=entries.filter(e=>elapsed>=e.hours*HOUR).length;
     const redraw=force||count!==previous||last.at!==start;
     if(redraw){
       const animate=last.at===start&&count>previous&&!force&&!reduced.matches;
       previous=count;start=last.at;
       replaceText(pick('.jrx-start'),(offset!==null?'Пример · ':last.actual?'Вайп · ':'По расписанию · ')+formatAt(last.at));
       replaceText(pick('.jrx-total'),'Доступно '+count+' из '+entries.length);
       pick('.jrx-meter i').style.width=(count/entries.length*100)+'%';
       replaceText(pick('.jrx-next small'),count===entries.length?'До вайпа':'До открытия');
       if(range){
         if(offset===null)range.value=Math.min(1440,Math.floor(elapsed/60000));
         replaceText(pick('output'),offset===null?'По времени МСК':Math.floor(offset/HOUR)+' ч '+two(offset/60000%60)+' мин');
         reset.disabled=offset===null
       }
       buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state)));
       let visible=0;
       entries.forEach(e=>{
         const free=elapsed>=e.hours*HOUR;
         if(free!==e.free){
           e.free=free;e.node.classList.toggle('jrx-free',free);e.ring.innerHTML=jrIcon(free?'check':'lock');
           if(animate&&free)e.node.animate([{boxShadow:'inset 0 0 28px #65ffba80',scale:'.96'},{boxShadow:'inset 0 0 0 #65ffba00',scale:'1'}],{duration:760})
         }
         e.node.hidden=!(group<0||group===e.group)||state===1&&free||state===2&&!free;
         if(!e.node.hidden)visible++;
         if(e.node.hidden&&selected===e)selected=null;
         e.node.setAttribute('aria-pressed',String(selected===e));
       });
       let first=true;
       for(const [hours,w] of waves){
         const n=w.grid.querySelectorAll('.jrx-loot:not([hidden])').length;
         w.section.hidden=!n;
         if(n)requestAnimationFrame(w.resize);
         if(!n)continue;
         const ready=elapsed>=hours*HOUR;
         w.section.classList.toggle('is-open',ready);
         w.section.classList.toggle('is-next',!ready&&first);
         if(!ready)first=false;
         replaceText(w.date,formatAt(last.at+hours*HOUR));
         replaceText(w.count,(ready?'Открыто':'Закрыто')+' · '+n);
       }
       inspect.hidden=!selected;
       if(selected){
         inspect.replaceChildren(make('b','',selected.name),tip);
         replaceText(tip,(selected.free?'Открыто':'Откроется')+' · '+formatAt(last.at+selected.hours*HOUR)+' · '+selected.hours+' ч после вайпа')
       }
       pick('.jrx-empty').hidden=visible>0;
       replaceText(pick('.jrx-empty'),state===1?'В этой категории все предметы доступны.':'В этой категории пока нет доступных предметов.');
     }
     replaceText(pick('.jrx-next b'),count===entries.length?countdown(next.at-last.at-elapsed):countdown(entries[count].hours*HOUR-elapsed));
     for(const e of entries){
       if(e.node.hidden)continue;
       replaceText(e.status,e.free?'Доступно':countdown(e.hours*HOUR-elapsed));
       if(!e.free)e.ring.style.setProperty('--arc',Math.max(0,elapsed/(e.hours*HOUR)*360).toFixed(2)+'deg');
     }
   }
   sheetClock(update);reveal(area)
 }
 function calendar(){
   const area=shell('Календарь вайпов','calendar');
   area.innerHTML=`<div class="jrx-summary jrx-cal-summary"><div><small>Следующий вайп</small><strong></strong><span></span></div><b></b></div>
     <div class="jr-month"><button type="button" aria-label="Предыдущий месяц">‹</button><strong aria-live="polite"></strong><button type="button" aria-label="Следующий месяц">›</button></div>
     <div class="jr-days" role="group" aria-label="Дни месяца"></div>
     <div class="jrx-key"><span>Обычный</span><span>Глобальный</span><button type="button">Сегодня</button></div>
     <div class="jrx-date-card" aria-live="polite"></div>`;
   const cells=$('.jr-days',area),detail=$('.jrx-date-card',area),summary=$('.jrx-cal-summary',area);
   const go=make('button','jrx-switch','Вайпблок');go.onclick=wipeBoard;$('.jr-sheet-foot',layer).prepend(go);
   let day=moscowDay(Date.now()),next=wipeRange(Date.now()).next,chosen=moscowDay(next.at),focusDay=chosen;
   const monthFmt=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric',timeZone:'UTC'});
   const info=d=>jrMonitor.wipes.find(e=>e.day===new Date(d).getUTCDay());
   function choose(d){
     chosen=d;
     for(const n of all('button',cells))n.setAttribute('aria-pressed',String(+n.dataset.date===d));
     const slot=info(d);
     const t=d-MSK+(slot?(slot.hour*60+slot.minute)*60000:12*HOUR);
     detail.replaceChildren(make('strong','',slot?slot.title+' · '+formatAt(t):dateFmtJR.format(t)+' · без вайпа'),make('span','',slot?slot.note:'На этот день вайп не запланирован.'));
     detail.dataset.kind=slot?.kind||'none'
   }
   function draw(direction=0){
     const date=new Date(focusDay),m=date.getUTCMonth(),y=date.getUTCFullYear(),start=Date.UTC(y,m,1),end=Date.UTC(y,m+1,1);
     const title=monthFmt.format(start).replace(/ г\.$/,'');
     replaceText($('.jr-month strong',area),title[0].toUpperCase()+title.slice(1));
     cells.replaceChildren(...'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(t=>make('b','',t)));
     for(let i=0;i<(new Date(start).getUTCDay()+6)%7;i++)cells.append(make('i'));
     for(let d=start;d<end;d+=DAY){
       const slot=info(d),cell=make('button','jrx-day',String(new Date(d).getUTCDate()));
       cell.dataset.date=d;cell.dataset.kind=slot?.kind||'none';
       if(d===day)cell.setAttribute('aria-current','date');
       if(d===moscowDay(next.at))cell.classList.add('jrx-nearest');
       cell.setAttribute('aria-label',dateFmtJR.format(d)+' · '+(slot?.title||'без вайпа'));
       cell.onclick=()=>choose(d);cells.append(cell)
     }
     choose(chosen);
     if(direction&&!reduced.matches)cells.animate([{opacity:.35,translate:(direction*14)+'px 0'},{opacity:1,translate:'0 0'}],{duration:235,easing:'ease-out'})
   }
   function move(n){
     const date=new Date(focusDay);chosen=focusDay=Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+n,1);
     for(let i=0;i<7;i++)if(info(focusDay+i*DAY)){chosen=focusDay+i*DAY;break}
     draw(n)
   }
   $('.jr-month button:first-child',area).onclick=()=>move(-1);
   $('.jr-month button:last-child',area).onclick=()=>move(1);
   $('.jrx-key button',area).onclick=()=>{chosen=focusDay=day;draw()};
   function update(){
     const now=Date.now(),today=moscowDay(now),up=wipeRange(now).next;
     if(day!==today||next.at!==up.at){
       if(chosen===moscowDay(next.at))focusDay=chosen=moscowDay(up.at);
       day=today;next=up;draw()
     }
     replaceText($('strong',summary),next.title);replaceText($('span',summary),formatAt(next.at));
     replaceText($('b',summary),countdown(next.at-now))
   }
   draw();sheetClock(update);reveal(area)
 }

 const valid=id=>Object.hasOwn(pages,id)&&!id.startsWith('profile');
 const titleFromURL=src=>{
   try{return decodeURIComponent(src.split('/').pop().split('?')[0]).replace(/\.(png|webp|jpg)$/i,'').replace(/[._-]/g,' ')}
   catch{return 'Предмет'}
 };
 document.addEventListener('error',e=>{
   const img=e.target;
   if(!(img instanceof HTMLImageElement)||!img.matches('.jr-sheet img,.container-oplata img,.KitContent-module__itemImg,.jr-prof-icon'))return;
   const wrap=img.closest('.kit-item');
   if(wrap&&!$('.jr-fallback',wrap))wrap.prepend(make('span','jr-fallback',img.alt||titleFromURL(img.src)));
   img.hidden=true;
 },true);
 let layer,last;
 function close(){
   clearInterval(sheetTimer);
   if(!layer)return;
   layer.close();layer.remove();layer=null;
   if(last?.isConnected)last.focus({preventScroll:true});last=null;
 }
 function shell(title,id){
   clearInterval(sheetTimer);
   if(layer)for(const btn of all('.jrx-switch',layer))btn.remove();
   if(!layer){
     last=document.activeElement;
     const dlg=make('dialog','jr-sheet');
     dlg.setAttribute('aria-labelledby','jr-popup-title');
     const head=make('div','jr-sheet-head'),h=make('h2'),x=make('button','jr-x','×');
     h.id='jr-popup-title';x.setAttribute('aria-label','Закрыть');x.onclick=close;
     head.append(h,x);
     const area=make('div','jr-sheet-body'),foot=make('div','jr-sheet-foot'),done=make('button','jr-done','Закрыть');
     done.onclick=close;foot.append(done);dlg.append(head,area,foot);
     dlg.oncancel=e=>{e.preventDefault();close()};
     dlg.onclick=e=>{
       if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();
       if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
     };
     document.body.append(dlg);layer=dlg;
   }
   layer.dataset.page=id;$('#jr-popup-title',layer).textContent=title;
   const area=$('.jr-sheet-body',layer);area.replaceChildren();return area;
 }
 function reveal(area){
   if(!layer.open)layer.showModal();
   else if(!reduced.matches)area.animate([{opacity:.35,translate:'5px 0'},{opacity:1,translate:'0 0'}],{duration:195,easing:'ease-out'});
   area.scrollTop=0;($('[data-modal].active',area)||$('.jr-x',layer)).focus({preventScroll:true});
 }
 // Справочник использует текст из pages.bindsModal. Номера относятся к исходным строкам.
 function guide16(){
   const area=shell('Бинды и команды','bindsModal');
   const template=make('template');template.innerHTML=pages.bindsModal.content;
   const rows=all('li',template.content).map((li,index)=>{
     const [code,...rest]=li.textContent.trim().replace(/^\?\s*/,'').split(' - ');
     const hint=rest.join(' - ').trim().replace('отрыть','открыть').replace('присоединится','присоединиться');
     return {index,code:code.trim(),hint:hint.charAt(0).toUpperCase()+hint.slice(1),isBind:/^bind\s/.test(code)}
   });
   const groups=[
    ['Меню и сервер',[27,26,14,53,29,30,41,52,54]],
    ['Дом и перемещение',[24,34,44,42,43,13,28,39,48]],
    ['Команда и друзья',[40,18,21,22,19,20,23]],
    ['Строительство и защита',[31,51,33,32,8,9,10,11,12]],
    ['Магазин и обмен',[38,35,49,50,45,47,46]],
    ['Персонаж и чат',[15,16,17,25,36,37]],
    ['Меню и действия',[0,1,2,3,4,5,6,7]]
   ];
   const assigned=new Set(groups.flatMap(g=>g[1]));
   if(rows.some(r=>!assigned.has(r.index)))groups.push(['Другие',rows.filter(r=>!assigned.has(r.index)).map(r=>r.index)]);
   const glyph=path=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
   area.innerHTML=`
    <div class="jr16-tools">
     <div class="jr16-tabs" role="group" aria-label="Раздел">
      <button type="button">${glyph('M4 5l7 7-7 7M13 19h8')}Команды <span></span></button>
      <button type="button">${glyph('M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8')}Бинды <span></span></button>
     </div>
     <label class="jr16-find">${glyph('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6')}<input type="search" autocomplete="off" spellcheck="false" aria-label="Поиск по названию и описанию" placeholder="Поиск по команде или описанию"></label>
     <div class="jr16-sub"><select aria-label="Тема команд"><option value="">Все темы</option></select><span class="jr16-tip"></span></div>
     <label class="jr16-key" hidden>Клавиша <input aria-label="Клавиша для бинда" placeholder="F5" maxlength="12" spellcheck="false" autocomplete="off"><span>Вставьте бинд в консоль F1. Выберите свободную клавишу.</span></label>
    </div>
    <div class="jr16-list"></div>`;
   const tabs=all('.jr16-tabs button',area),search=$('.jr16-find input',area),list=$('.jr16-list',area),sel=$('select',area),keyBox=$('.jr16-key',area),key=$('input',keyBox),sub=$('.jr16-sub',area);
   const feedback=make('span','jr16-status');feedback.setAttribute('role','status');
   $('.jr-sheet-foot',layer).prepend(feedback);
   const grouped=groups.map(([name,ids])=>[name,ids.map(i=>rows[i]).filter(Boolean)]);
   for(const [name,items] of grouped)if(items.some(r=>!r.isBind))sel.add(new Option(name,name));
   tabs.forEach((b,i)=>{$('span',b).textContent=rows.filter(r=>Number(r.isBind)===i).length;b.onclick=()=>{mode=i;search.value='';sel.value='';render()}});
   let mode=0,timer;
   const norm=s=>s.toLowerCase().replace(/ё/g,'е').trim();
   async function copy(btn,code){
     let ok=false;
     try{await navigator.clipboard.writeText(code.textContent);ok=true}catch{
       const range=document.createRange(),selection=getSelection();
       range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
       try{ok=document.execCommand('copy')}catch{}
       if(ok)selection.removeAllRanges()
     }
     if(!btn.isConnected)return;
     clearTimeout(timer);
     feedback.textContent=ok?'Скопировано':'Выделено для копирования';
     for(const other of all('.jr16-copied',list)){other.classList.remove('jr16-copied');other.innerHTML=jrIcon('copy')}
     if(ok){btn.classList.add('jr16-copied');btn.innerHTML=jrIcon('check')}
     timer=setTimeout(()=>{feedback.textContent='';btn.classList.remove('jr16-copied');btn.innerHTML=jrIcon('copy')},1900)
   }
   function render(){
     tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
     keyBox.hidden=!mode;sub.hidden=!!mode;
     list.replaceChildren();list.scrollTop=0;feedback.textContent='';
     const words=norm(search.value).split(/\s+/),k=key.value.trim().toLowerCase();
     const bad=!!(mode&&k&&!/^[a-z0-9]+$/.test(k));key.setAttribute('aria-invalid',String(bad));
     if(bad)feedback.textContent='Укажите клавишу латиницей';
     let shown=0;
     for(const [name,items] of grouped){
       if(!mode&&sel.value&&sel.value!==name)continue;
       const matches=items.filter(r=>Number(r.isBind)===mode&&words.every(w=>norm(name+' '+r.code+' '+r.hint).includes(w)));
       if(!matches.length)continue;
       shown+=matches.length;
       const part=make('section','jr16-group'),title=make('h3','',name);
       title.append(make('small','',String(matches.length)));part.append(title);
       for(const r of matches){
         const row=make('div','jr16-row'),cmd=make('code'),desc=make('span','jr16-desc',r.hint),btn=make('button','jr16-copy');
         cmd.textContent=mode&&k&&!bad?r.code.replace('[*]',k):r.code;
         const text='Скопировать '+cmd.textContent;
         btn.setAttribute('aria-label',text);btn.title=text;btn.innerHTML=jrIcon('copy');
         btn.disabled=bad;btn.onclick=()=>copy(btn,cmd);
         row.append(cmd,desc,btn);part.append(row)
       }
       list.append(part)
     }
     $('.jr16-tip',area).textContent=search.value||sel.value?'Найдено: '+shown:'Параметры в [ ] замените своими';
     if(!shown){
       const box=make('div','jr16-empty','Совпадений нет'),reset=make('button','','Сбросить поиск');
       reset.onclick=()=>{search.value='';sel.value='';render();search.focus()};box.append(reset);list.append(box)
     }
   }
   search.oninput=key.oninput=sel.onchange=render;render();reveal(area)
 }

 function openModal(id){
   if(id==='bindsModal'||id==='profilebindsModal'){guide16();return}
   if(id==='wipeModal'||id==='profilewipeModal'){wipeBoard();return}
   if(!valid(id))return;
   const pid='profile'+id;
   const page=$('.ProfileNav-module__body')&&Object.hasOwn(pages,pid)?pages[pid]:pages[id];
   const area=shell(page.title,id);
   const t=document.createElement('template');t.innerHTML=page.content;
   for(const img of all('.kit-item img',t.content)){
     img.alt=img.alt||titleFromURL(img.src);img.title=img.alt;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
   }
   for(const group of all('.block_by_category',t.content)){
     const n=Number(group.className.match(/block_category_(\d+)/)?.[1]);
     if(n)group.prepend(make('h4','jr-time',n+' '+(n%10===1&&n!==11?'час':n%10>=2&&n%10<=4&&!(n>=12&&n<=14)?'часа':'часов')));
   }
   area.replaceChildren(t.content);
   for(const b of all('[data-modal]',area)){
     b.type='button';b.setAttribute('aria-pressed',String(b.dataset.modal===id));b.onclick=()=>{if(b.dataset.modal!==id)openModal(b.dataset.modal)};
   }
   reveal(area);
 }
 window.openModal=openModal;window.openModalCalendar=calendar;window.closeAllModals=close;
 window.changeImageSize=index=>{
   const img=all('.desc__content > a > img')[index];if(!img)return;
   const area=shell(img.alt||'Просмотр','zoom');area.append(img.cloneNode(true));reveal(area);
 };
 // Подсказки в описаниях привилегий. Платформа заменяет строки при смене товара.
 let panelNumber=0;
 const rowSelector='.productModalDescription .container-oplata';
 function setupBenefits(){
   for(const row of all(rowSelector)){
     const details=$('.tooltiptext1',row);
     // В Dominator подсказки оформлены как ссылки-заглушки.
     const href=(row.getAttribute('href')||'').trim();
     if(/^(?:#|javascript:\s*(?:void\s*\(\s*0\s*\))?\s*;?)$/i.test(href))row.removeAttribute('href');
     const action=row.matches('[data-jr-open],[onclick]')||!!row.getAttribute('href')?.trim();
     if(action){
       row.classList.add('jr-action');
       if(!row.matches('[href]')){row.tabIndex=0;row.setAttribute('role','button')}
       continue;
     }
     if(!details?.textContent.trim()){
       if(!row.hasAttribute('href'))row.removeAttribute('tabindex');
       continue;
     }
     if(details.parentElement.classList.contains('jr-panel')&&row.hasAttribute('aria-expanded'))continue;
     // Оставляем исходную разметку и значения всех показателей.
     const panel=make('span','jr-panel');
     panel.id='jr-benefit-'+(++panelNumber);
     panel.setAttribute('aria-hidden','true');
     panel.inert=true;
     details.before(panel);panel.append(details);
     row.classList.add('jr-benefit');
     row.tabIndex=0;row.setAttribute('role','button');
     row.setAttribute('aria-controls',panel.id);
     row.setAttribute('aria-expanded','false');
     const label=$('.name-user',row)?.textContent.trim();
     if(label)row.setAttribute('aria-label',label);
   }
 }
 function expandBenefit(row,open){
   const panel=$('.jr-panel',row);
   if(!panel)return;
   row.setAttribute('aria-expanded',String(open));
   panel.setAttribute('aria-hidden',String(!open));panel.inert=!open;
 }
 document.addEventListener('click',e=>{
   const row=e.target.closest?.('.container-oplata.jr-benefit');
   if(!row||e.target.closest('.jr-panel a,button,input,select,textarea'))return;
   const selection=window.getSelection();
   if(selection&&!selection.isCollapsed&&row.contains(selection.anchorNode))return;
   e.preventDefault();
   const opening=row.getAttribute('aria-expanded')!=='true';
   const group=row.closest('.ModalLayout-module__modal,.oplata_cont,.productModalDescription');
   if(opening&&group){
     for(const other of all('.jr-benefit[aria-expanded="true"]',group)){
       if(other!==row)expandBenefit(other,false);
     }
   }
   expandBenefit(row,opening);
 });
 const menuMap={menurules:'rulesModal',menureturn:'returnModal',wipeblock:'wipeModal',menukit:'kitStand'};
 document.addEventListener('click',e=>{
   const a=e.target.closest?.('[data-jr-open],.menubox a,.DL-Social-link,.container-oplata[onclick],.PlayerMenuMobile-module__nav [onclick]');
   if(!a)return;
   let id=a.dataset.jrOpen||a.getAttribute('onclick')?.match(/openModal\(\s*['"]([\w]+)['"]/)?.[1];
   if(!id&&a.closest('.menubox'))id=a.textContent.includes('Бинды')?'bindsModal':menuMap[a.className];
   if(id==='calendar'||a.getAttribute('onclick')?.includes('openModalCalendar')){
     e.preventDefault();e.stopPropagation();calendar();
   }else if(valid(id)){
     e.preventDefault();e.stopPropagation();openModal(id);
   }
 },true);
 document.addEventListener('keydown',e=>{
   if(layer?.open&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}
   if(e.key==='Escape'&&e.target.matches?.('.jr-benefit[aria-expanded="true"]')){
     e.preventDefault();e.stopPropagation();expandBenefit(e.target,false);return
   }
   if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.container-oplata[role="button"]')){
     e.preventDefault();if(!e.repeat)e.target.click()
   }
 },true);
 window.addEventListener('popstate',close);
 function replaceText(el,text){if(el&&el.textContent!==text)el.textContent=text}
 function header(){
   const h=$('.Header-module__wrapper');if(!h)return;
   replaceText($('.PlayerMenu-module__loginLink',h),'Авторизация');
   const logo=$('.Header-module__logoWrapper',h);
   if(logo&&!logo.querySelector('[data-jr-logo]')){
     const im=make('img','Header-module__logoImage');im.src=art+'logo.png';im.alt='JustRust';im.dataset.jrLogo='1';logo.replaceChildren(im);
   }
   // Только ссылка на витрину в верхней панели. Меню пользователя остаётся штатным.
   for(const a of all('.Header-module__nav a.HeaderNav-module__link',h)){
     const home=a.origin===location.origin&&a.pathname==='/'&&!a.hash&&!a.search;
     a.classList.toggle('jr16-home',home);
     if(home&&logo&&!logo.closest('a')&&!$('a',logo)&&$('[data-jr-logo]',logo)){
       const link=make('a','jr16-brand');link.href=a.href;link.setAttribute('aria-label','JustRust');
       link.append($('[data-jr-logo]',logo));logo.append(link)
     }
   }
   const mobile=$('.PlayerMenuMobile-module__nav',h);
   if(mobile)for(const [id,title] of [['rulesModal','Правила проекта'],['wipeModal','Вайпблок']]){
     const old=all('a[onclick]',mobile).find(e=>e.getAttribute('onclick').includes(id));
     if(old){old.dataset.jrOpen=id;replaceText(old,title)}
     if(!mobile.querySelector('[data-jr-open="'+id+'"]')){
       const a=make('a','HeaderNav-module__link',title);a.href='#';a.dataset.jrOpen=id;mobile.append(a);
     }
   }
   const profile=$('.PlayerMenu-module__profileLink',h);
   const player=profile&&window.getState?.()?.player?.player;
   if(profile?.querySelector('img'))profile.classList.add('PlayerMenu-module__avatar');
   if(player?.avatar&&/^https?:\/\//i.test(player.avatar)&&!profile.querySelector('img')){
     const img=make('img');img.src=player.avatar;img.alt=player.username||'Профиль';profile.classList.add('PlayerMenu-module__avatar');profile.replaceChildren(img)
   }
 }
 function profile(){
   const names={'Профиль':'profile','Корзина':'cart','История':'history'};
   for(const a of all('.ProfileNav-module__body a')){
     const n=names[a.textContent.trim()];
     if(n&&!a.querySelector('.jrx-icon,img,svg'))a.insertAdjacentHTML('afterbegin',jrIcon(n));
   }
   replaceText($('.ProfileNav-module__logOut'),'Выйти из аккаунта')
 }
 // В некоторых версиях GameStores в окне пополнения есть дополнительная обёртка.
 function styleBalance(){
   for(const form of all('.PlayerBalanceModal-module__form')){
     let modal=form.closest('.ModalLayout-module__modal')||form.closest('.PlayerBalanceModal-module__wrapper,[role=dialog]');
     if(!modal){
       for(let p=form.parentElement;p&&p!==document.body&&p.tagName!=='MAIN';p=p.parentElement){
         if($('.PlayerBalanceModal-module__footer',p)&&$('.PlayerBalanceModal-module__header',p)){modal=p;break}
       }
     }
     if(!modal)continue;
     modal.classList.add('jr-balance');
     const footer=$('.PlayerBalanceModal-module__footer',modal)||$('.boxFooter',modal);
     const title=$('.PlayerBalanceModal-module__header',modal)||$('.boxHeader',modal);
     title?.classList.add('jr-balance-title');
     const body=form.closest('.boxBody,.PlayerBalanceModal-module__body')||form.parentElement;
     if(body&&body!==modal&&modal.contains(body))body.classList.add('jr-balance-body');
     if(!footer)continue;
     footer.classList.add('jr-balance-footer');
     const buttons=all('button,.Button-module__btn,[role=button]',footer);
     if(buttons.length===2){
       let pair=buttons[0].parentElement;
       while(pair!==footer&&!pair.contains(buttons[1]))pair=pair.parentElement;
       pair.classList.add('jr-balance-buttons')
     }
   }
 }
 // В разных локалях детализация цены получает разные подписи. Скрываем
 // только переключатель и расшифровку, не меняя цену, скидку и расчёт заказа.
 const detailLabel=/^(?:подробнее|показать подробности|детали|свернуть|скрыть|show details|more details|details|collapse|hide details|show less|детальніше|згорнути)$/i;
 const priceLabel=/(?:цена|ціна|price|cost|стоимость|\d\s*(?:₽|руб\.?|RUB|₴|USD|EUR|€|\$))/i;
 const detailLines=/(?:без скидок|без знижок|без скидки|скидка на товар|without discounts?|before discounts?|product discount|original price)/i;
 const summary=/(?:к оплате|экономия|до сплати|to pay|you save|savings|total|скидка на товар|product discount)/i;
 const cleanText=el=>(el.textContent||'').replace(/\s+/g,' ').trim();
 const notPrice='.productModalDescription,.productModalGiveText,.boxFooter,.dropDownList,.container-oplata,.productModalImg,.productModalProductAvailability';
 function hideBreakdown(){
   for(const modal of all('[data-modalproductid],.ModalLayout-module__modal:has(.ProductModal-module__form)')){
     const area=$('.boxBody',modal)||modal;
     const safe=el=>!el.closest(notPrice)&&!el.querySelector(notPrice+',input,select,textarea');
     for(const node of all('button,[role=button],a,span,div,summary,small,label',area)){
       if(node.closest(notPrice)||node===area||node.classList.contains('jr-price-detail'))continue;
       const text=cleanText(node);
       if(text.length>44||!detailLabel.test(text||node.getAttribute('aria-label')||''))continue;
       let btn=node.closest('button,[role=button],summary,a')||node;
       if(!safe(btn)||priceLabel.test(cleanText(btn)))continue;
       while(btn.parentElement!==area&&btn.parentElement&&cleanText(btn.parentElement)===text&&safe(btn.parentElement))btn=btn.parentElement;
       let near=btn.parentElement;
       for(let i=0;i<4&&near&&near!==area&&!priceLabel.test(cleanText(near));i++)near=near.parentElement;
       if(!near)continue;
       if(near===area){
         // Редкий вариант с ценой и переключателем в соседних элементах.
         const prev=btn.previousElementSibling;
         if(!prev||!safe(prev)||!priceLabel.test(cleanText(prev)))continue
       }else if(!priceLabel.test(cleanText(near)))continue;
       btn.classList.add('jr-price-detail');
       const id=btn.getAttribute('aria-controls')||node.getAttribute('aria-controls');
       const panel=id&&document.getElementById(id);
       if(panel&&area.contains(panel)&&!panel.contains(btn)&&safe(panel))panel.classList.add('jr-price-detail');
     }
     // Если окно уже открыто, убираем только таблицу с разбивкой.
     for(const part of all('div,section,ul,table,dl,aside',area)){
       if(part.closest(notPrice+',.jr-price-detail')||!safe(part))continue;
       const text=cleanText(part);
       if(!detailLines.test(text)||!summary.test(text)||detailLabel.test(text))continue;
       if(/(?:цена|ціна|price)\s*[:\s]*[\d₽$]/i.test(text)&&!detailLines.test(text.slice(0,20)))continue;
       if(part.querySelector('.jr-price-detail,button,[role=button],summary')||/(?:подробнее|свернуть|collapse|show details)/i.test(text))continue;
       part.classList.add('jr-price-detail')
     }
   }
 }
 const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
 function balance(){
   const form=$('.PlayerBalanceModal-module__form');
   if(!form||form.parentElement.querySelector('.jr-funpay'))return;
   const box=make('div','PlayerBalanceModal-module__bonus jr-funpay'),row=make('div','funpay'),a=make('a','','Пополнить баланс через FunPay');
   if(!demo)a.href='https://funpay.com/users/901374/';row.append(a);box.append(row);form.before(box)
 }
 // Мониторинг JustRust x15. Источник данных — штатный виджет GameStores.
 function initServerMonitor(){
   const cfg=jrMonitor;
   const serverSelector='.MonitoringServer-module__wrapper[data-monitoringserverid="'+cfg.id+'"]';
   const symbol={
     users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
     refresh:'M20 5v5h-5 M20 10A8.3 8.3 0 1 0 19 17',
     copy:'M10 9h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2 M4 15H3V5a2 2 0 0 1 2-2h10v1',
     calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2 M3 10h18 M8 3v4 M16 3v4 M8 15h2 M14 15h2',
     console:'M4 5l7 7-7 7 M13 19h7',
     check:'M4 12l5 5L20 6'
   };
   const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbol[k]+'"/></svg>';
   const pad=n=>String(n).padStart(2,'0');
   const nextWipe=now=>wipeRange(now).next;
   const dateFmt=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',weekday:'short',day:'numeric',month:'short'});
   let root=null,panel=null,sourceObserver=null,shown=null,clock=null,frame=0,lastRequest=0,lastChange=0,toastTimer,spinTimer;
   const txt=(sel,value)=>replaceText($(sel,panel),String(value));
   function tick(){
     if(!panel?.isConnected||document.hidden)return;
     const now=Date.now();
     if(!shown||now>=shown.at||shown.at-now>7*DAY){
       shown=nextWipe(now);
       const label=dateFmt.format(shown.at).replace(/\.$/,'');
       const when=label[0].toUpperCase()+label.slice(1)+' · '+pad(shown.hour)+':'+pad(shown.minute)+' МСК';
       txt('.jrm-type',shown.title);
       txt('.jrm-date',when);
       $('.jrm-wipe',panel).setAttribute('aria-label',shown.title+', '+when+'. Открыть календарь вайпов');
       $('.jrm-clock',panel).dateTime=new Date(shown.at).toISOString();
     }
     const seconds=Math.max(0,Math.ceil((shown.at-now)/1000));
     const days=Math.floor(seconds/86400);
     $('.jrm-days',panel).hidden=!days;
     txt('.jrm-days',days+' д');
     txt('.jrm-hms',[Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(pad).join(':'));
     if(!demo&&cfg.refreshSeconds>0&&now-Math.max(lastChange,lastRequest)>=Math.max(60,cfg.refreshSeconds)*1000)requestUpdate(false);
   }
   function updateButton(){return root?.closest('[data-widgettype="monitoring"]')?.querySelector('.MonitoringWidget-module__updateBtn')}
   function requestUpdate(manual){
     if(!root?.isConnected||document.hidden)return;
     const update=updateButton();
     if(!demo&&(!update||update.disabled||Date.now()-lastRequest<5000))return;
     lastRequest=Date.now();
     const refresh=$('.jrm-refresh',panel);
     refresh.classList.add('jrm-spinning');clearTimeout(spinTimer);
     spinTimer=setTimeout(()=>refresh.classList.remove('jrm-spinning'),700);
     if(demo){
       if(manual)root.dispatchEvent(new CustomEvent('jrPreviewNext'));
     }else update.click();
   }
   function readStats(){
     const info=$('.MonitoringServer-module__info',root);
     const name=$('.MonitoringServer-module__name',root)?.textContent.trim();
     const numbers=info?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
     const values=all('.MonitoringServer-module__playersInfo',root);
     const number=el=>{
       const n=el?.textContent.match(/\d+/);
       return n?Number(n[0]):null;
     };
     function metric(re,i){
       return number(values.find(el=>re.test(el.textContent))||(values.length===3?values[i]:null));
     }
     const playing=metric(/playing|играют|играет|в игре|грають/i,0)??(numbers?Number(numbers[1]):null);
     const joining=metric(/joining|подключ|загруз|приєдн/i,1);
     const queue=metric(/queue|очеред|черз|черг/i,2);
     const max=numbers?Number(numbers[2]):null;
     const tags=[root,...all('[class*="offline" i],[class*="status" i],[data-status],[data-online]',root)];
     const status=tags.map(x=>[x.className,x.getAttribute('data-status'),x.title,x.getAttribute('aria-label')].join(' ')).join(' ');
     const off=tags.some(x=>x.getAttribute('data-online')==='false')||/offline|офф?лайн|недоступ|отключ[её]н|не в сети|не отвечает|выключен|не работает/i.test(status+' '+root.textContent);
     const online=tags.some(x=>x.getAttribute('data-online')==='true')||/(?:__|\s)online\b/i.test(status);
     const known=playing!==null&&max>0;
     const state=off?'down':(online||(known&&(playing>0||joining>0||queue>0)))?'up':known?'empty':'unknown';
     return {name:name||'JustRust x15',state,playing,max,joining,queue,known};
   }
   function renderStats(){
     if(!panel?.isConnected||!root?.isConnected)return;
     if(!root.classList.contains('jrm-source'))root.classList.add('jrm-source');
     const {name,state,playing,max,joining,queue,known}=readStats();
     const available=known&&state!=='down';
     const level=available?Math.min(100,100*playing/max):0;
     panel.dataset.state=state;
     txt('.jrm-name',name);
     txt('.jrm-state',({up:'Онлайн',down:'Офлайн',empty:'Нет игроков',unknown:'Нет данных'})[state]);
     txt('.jrm-now',available?playing:'—');
     txt('.jrm-cap',max>0?'/ '+max:'');
     const bar=$('.jrm-track',panel);
     bar.style.setProperty('--jrm-fill',level+'%');
     bar.setAttribute('aria-valuemax',String(max||100));
     if(available)bar.setAttribute('aria-valuenow',String(playing));else bar.removeAttribute('aria-valuenow');
     const meta=$('.jrm-meta',panel);
     const extra=[];
     if(available&&joining>0)extra.push('Подключаются: '+joining);
     if(available&&queue!==null)extra.push('В очереди: '+queue);
     replaceText(meta,extra.join(' · '));meta.hidden=!extra.length;
     $('.jrm-refresh',panel).hidden=!demo&&!updateButton();
   }
   function draw(){
     if(!frame)frame=requestAnimationFrame(()=>{frame=0;renderStats()})
   }
   async function copyAddress(command){
     const ui=panel;
     const text=(command?'client.connect ':'')+cfg.address;
     const btn=$(command?'.jrm-f1':'.jrm-ip',ui);
     let ok=false;
     try{await navigator.clipboard.writeText(text);ok=true}catch{
       const input=make('textarea');input.value=text;input.readOnly=true;
       input.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
       document.body.append(input);
       try{input.focus({preventScroll:true});input.select();input.setSelectionRange(0,text.length);ok=document.execCommand('copy')}catch{}
       input.remove();btn.focus({preventScroll:true});
     }
     if(!ui.isConnected)return;
     const label=$('.jrm-address',ui),status=$('.jrm-feedback',ui),manual=$('.jrm-manual',ui);
     clearTimeout(toastTimer);
     manual.hidden=ok;ui.classList.toggle('jrm-ok',ok);
     const message=ok?(command?'Команда скопирована':'IP скопирован'):'Скопируйте вручную';
     replaceText(label,message);replaceText(status,message);
     if(!ok){manual.value=text;manual.focus();manual.select()}
     toastTimer=setTimeout(()=>{ui.classList.remove('jrm-ok');replaceText(label,cfg.address);replaceText(status,'')},2200)
   }
   function unmount(){
     clearInterval(clock);clearTimeout(toastTimer);clearTimeout(spinTimer);
     sourceObserver?.disconnect();root?.classList.remove('jrm-source');
     root?.closest('.MonitoringWidget-module__body')?.classList.remove('jrm-body');
     panel?.remove();panel=null;root=null;shown=null
   }
   function mount(){
     const target=$(serverSelector);
     if(target===root&&(!target||panel?.isConnected))return;
     unmount();
     if(!target)return;
     root=target;
     panel=make('section','jrm');panel.setAttribute('aria-label','Мониторинг сервера');
     panel.innerHTML=`
       <div class="jrm-head"><strong class="jrm-name"></strong>
         <button type="button" class="jrm-refresh">${icon('refresh')}</button></div>
       <div class="jrm-pop"><div class="jrm-status"><i></i><span class="jrm-state"></span></div>
         <span class="jrm-count">${icon('users')}<b class="jrm-now"></b><span class="jrm-cap"></span></span></div>
       <div class="jrm-track" role="progressbar" aria-label="Заполненность сервера" aria-valuemin="0"><i></i></div>
       <div class="jrm-meta" hidden></div>
       <button type="button" class="jrm-wipe" data-jr-open="calendar">
         <span class="jrm-when">${icon('calendar')}<span class="jrm-type"></span><span class="jrm-arrow">›</span></span>
         <time class="jrm-clock"><span class="jrm-days"></span><span class="jrm-hms"></span></time>
         <span class="jrm-date"></span>
       </button>
       <div class="jrm-connect">
         <button class="jrm-ip" type="button"><span class="jrm-address"></span>${icon('copy')}${icon('check')}</button>
         <button class="jrm-f1" type="button">${icon('console')}F1</button>
       </div>
       <input class="jrm-manual" readonly aria-label="Адрес или команда для копирования" hidden>
       <span class="jrm-feedback" role="status" aria-live="polite"></span>`;
     const button=(sel,label,action)=>{
       const b=$(sel,panel);b.setAttribute('aria-label',label);b.title=label;b.onclick=action
     };
     button('.jrm-refresh',demo?'Сменить пример онлайна':'Обновить онлайн',()=>requestUpdate(true));
     if(demo)$('.jrm-refresh',panel).prepend('Демо ');
     button('.jrm-ip','Скопировать IP с портом '+cfg.address,()=>copyAddress(false));
     button('.jrm-f1','Скопировать команду для консоли Rust (F1)',()=>copyAddress(true));
     txt('.jrm-address',cfg.address);
     lastChange=Date.now();
     root.after(panel);renderStats();tick();
     root.closest('.MonitoringWidget-module__body')?.classList.add('jrm-body');
     sourceObserver=new MutationObserver(()=>{lastChange=Date.now();draw()});
     sourceObserver.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','data-online','data-status','title','aria-label']});
     clock=setInterval(tick,1000);
   }
   document.addEventListener('visibilitychange',()=>{if(!document.hidden){shown=null;tick();draw()}});
   window.addEventListener('pageshow',()=>{mount();tick();draw()});
   return mount
 }
 const monitorMount=initServerMonitor();
 // Цвет привилегии определяется по названию или идентификатору, включая смену срока.
 const perkIDs={'8906802':'vip','8906803':'premium','8906805':'just','8906810':'dominator'};
 function applyPerks(){
   for(const node of all('.Products-module__wrapper .Product-module__wrapper,[data-modalproductid],.ModalLayout-module__modal:has(.ProductModal-module__header)')){
     const title=$('.Product-module__name,.ProductModal-module__header',node)?.textContent.trim()||'';
     const key=/^(vip|premium|just|dominator)(?=\s|$|×|[^a-z0-9])/i.exec(title)?.[1]?.toLowerCase()||perkIDs[node.dataset.productid||node.dataset.modalproductid];
     if(key)node.dataset.jrPerk=key;else delete node.dataset.jrPerk;
     if(node.parentElement?.matches('.demo-native')){
       if(key)node.parentElement.dataset.jrPerk=key;else delete node.parentElement.dataset.jrPerk
     }
   }
 }
 // Pulse 1.5.1. Привилегии. Источник цены, количества и выбранного товара — форма GameStores.
 const termOf=el=>Number(el?.textContent.match(/\b(3|7|30)\s*(?:дн|days?)/i)?.[1])||0;
 const readN=el=>Number((el?.value||'').replace(/[^0-9.,]/g,'').replace(',','.'));
 const perkState=new WeakMap();
 const expiryFmt=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',year:'numeric'});
 function perkEffects(){
   const art=make('div','jr15-art');
   art.setAttribute('aria-hidden','true');
   art.innerHTML='<i></i><b></b><em></em>';
   return art
 }
 function prepare15(modal,selector){
   const body=selector.parentElement,art=perkEffects(),options=make('div','jr15-options'),note=make('div','jr15-note');
   options.setAttribute('role','group');options.setAttribute('aria-label','Срок привилегии');
   options.innerHTML='<strong>Срок действия</strong>';
   note.setAttribute('aria-live','polite');
   note.innerHTML='<div><span class="jr15-unit"></span><b class="jr15-save"></b></div><small></small>';
   const panel={selector,options,note,art,baseline:0,busy:false,key:modal.dataset.jrPerk};
   for(const d of [3,7,30]){
     const btn=make('button','',d+(d===3?' дня':' дней'));
     btn.dataset.term=d;options.append(btn);
     btn.onclick=()=>choose15(panel,btn,d)
   }
   const x=make('button','jr15-close','×');x.setAttribute('aria-label','Закрыть окно');
   x.onclick=()=>$('.boxFooter .Button-module__gray',modal)?.click();
   body.append(art,options,note);modal.append(x);
   panel.close=x;
   modal.classList.add('jr15-perk');
   perkState.set(modal,panel);
   return panel
 }
 function reset15(modal,p){
   for(const el of [p.options,p.note,p.art,p.close])el.remove();
   modal.classList.remove('jr15-perk','jr15-fallback');perkState.delete(modal)
 }
 async function choose15(p,btn,days){
   const {selector}=p,modal=selector.closest('.jr15-perk');
   if(!modal||p.busy||termOf($('.dropDownCurrentItem',selector))===days)return;
   p.busy=true;
   const waitFor=async test=>{
     for(let i=0;i<34&&selector.isConnected;i++){
       const value=test();if(value)return value;
       await new Promise(resolve=>setTimeout(resolve,25))
     }
   };
   try{
     if(!$('.dropDownList',selector))$('.dropDownCurrentItem',selector)?.click();
     const choice=await waitFor(()=>all('button.dropDownItem',selector).find(el=>termOf(el)===days));
     if(choice&&!choice.disabled)choice.click();
     const ok=await waitFor(()=>termOf($('.dropDownCurrentItem',selector))===days);
     if(!ok&&selector.isConnected){
       modal.classList.add('jr15-fallback');$('.dropDownCurrentItem',selector)?.focus()
     }else if(btn.isConnected)btn.focus({preventScroll:true});
   }finally{p.busy=false;schedule()}
 }
 // У старых ссылок Dominator на gspics бывает недоступна картинка.
 function domArt16(node,days=0){
   if(node.dataset.jrPerk!=='dominator')return;
   const img=$(days?'.productModalImg':'.Product-module__img',node);
   if(!img)return;
   const src=img.src, backup=art+'dom'+(days||'')+'.png';
   if(src===backup||img.dataset.jrFailed===backup)return;
   if(!src.startsWith('https://gspics.org/')&&!src.endsWith('/noimage.png')&&!src.startsWith(art+'dom'))return;
   if(!img.dataset.jrBackup){
     img.dataset.jrBackup='1';
     img.addEventListener('error',()=>{if(img.src.startsWith(art+'dom'))img.dataset.jrFailed=img.src});
   }
   img.src=backup
 }
 function refreshPerks15(){
   for(const card of all('.Products-module__wrapper .Product-module__wrapper')){
     domArt16(card);
     const a=$('.jr15-art',card);
     if(card.dataset.jrPerk){if(!a)card.append(perkEffects())}else a?.remove()
   }
   for(const m of all('.ModalLayout-module__modal:is([data-jr-perk],.jr15-perk)')){
     const selector=$('.boxBody > .SelectContent-module__selectorWrapper',m);
     const d=termOf(selector&&$('.dropDownCurrentItem',selector));
     const key=m.dataset.jrPerk;
     let p=perkState.get(m);
     if(p&&(p.key!==key||p.selector!==selector||!p.options.isConnected)){
       reset15(m,p);p=null
     }
     if(!key||!selector||!$('.boxBody > .productModalDescription',m)||!$('.boxFooter .Button-module__gray',m)||!d){
       if(p&&!p.busy)reset15(m,p);continue
     }
     domArt16(m,d);
     if(!p)p=prepare15(m,selector);
     const n=readN($('#buyCount',m))||1,sum=readN($('#totalAmount',m)),unit=sum/n/d;
     if(d===3&&unit>0)p.baseline=unit;
     for(const btn of all('[data-term]',p.options)){
       btn.setAttribute('aria-pressed',String(+btn.dataset.term===d));
       btn.disabled=!!$('.dropDownCurrentItem',selector)?.disabled
     }
     const pct=p.baseline?Math.round(100*(1-unit/p.baseline)):0;
     replaceText($('.jr15-unit',p.note),unit>0?fmt(unit)+' / день'+(n>1?' за шт.':''):'');
     replaceText($('.jr15-save',p.note),d>3&&unit>0&&pct>0?'−'+pct+'% в день к тарифу на 3 дня':'');
     replaceText($('small',p.note),'Если активировать сейчас — до '+expiryFmt.format(Date.now()+d*DAY));
   }
 }
 // Повторно читаем штатную сумму при изменении количества без перерисовки формы.
 document.addEventListener('click',e=>{
   if(e.target.closest?.('.jr15-perk .CountSelector-module__changeCountBtn,.jr15-perk .dropDownItem'))schedule()
 },true);

 // Ненавязчивые эффекты поверх штатного фона. Нет постоянного цикла отрисовки JS.
 let jrBackdrop=null,jrBanner=null,jrBannerSize=null,parallaxFrame=0;
 function setScene(){
   const bg=$('.BGImage-module__img'),banner=$('.bannerContainer .Banner-module__img');
   if(!document.body)return;
   if(bg&&(!jrBackdrop?.isConnected||jrBackdrop.previousElementSibling!==bg)){
     jrBackdrop?.remove();
     jrBackdrop=make('div','jrx-sky');jrBackdrop.setAttribute('aria-hidden','true');
     jrBackdrop.append(make('i','jrx-veil'),make('i','jrx-sunset'));
     for(let i=0;i<30;i++){
       const dot=make('i','jrx-ember');
       dot.style.cssText='--x:'+((i*37+7)%100)+'%;--y:'+((i*51+4)%63)+'%;--speed:'+(7+i%9)+'s;--delay:-'+((i*3.47)%12)+'s;--size:'+(1+i%3)+'px';
       jrBackdrop.append(dot)
     }
     bg.after(jrBackdrop)
   }
   if(!bg&&jrBackdrop){jrBackdrop.remove();jrBackdrop=null}
   if(!banner||banner===jrBanner&&$('.jrx-mark',banner.closest('.bannerContainer')))return;
   jrBanner=banner;jrBannerSize?.disconnect();
   const host=banner.closest('.bannerContainer');
   $('.jrx-mark',host)?.remove();
   const mark=make('div','jrx-mark');mark.setAttribute('aria-hidden','true');
   host.append(mark);
   for(let i=0;i<10;i++){
     const dot=make('i','jrx-flare');
     dot.style.cssText='left:'+(15+i*7.9)+'%;bottom:'+(i%3*15+10)+'%;animation-delay:-'+i*0.73+'s';
     mark.append(dot)
   }
   const size=()=>{
     if(!banner.isConnected||!banner.clientWidth)return;
     const b=banner.getBoundingClientRect(),h=host.getBoundingClientRect();
     const src=banner.currentSrc||banner.src;
     mark.style.left=(b.left-h.left)+'px';mark.style.top=(b.top-h.top)+'px';
     mark.style.width=b.width+'px';mark.style.height=b.height+'px';
     if(mark.dataset.maskSrc!==src.slice(-64)){
       mark.style.setProperty('--jr-mask','url('+JSON.stringify(src)+')');mark.dataset.maskSrc=src.slice(-64)
     }
   };
   jrBannerSize=new ResizeObserver(size);jrBannerSize.observe(host);jrBannerSize.observe(banner);
   banner.addEventListener('load',size);banner.addEventListener('animationend',e=>{if(e.animationName==='jrSlide')size()});
   size()
 }
 function shiftScene(x,y){
   if(parallaxFrame||reduced.matches||!matchMedia('(hover:hover) and (min-width:1000px)').matches)return;
   parallaxFrame=requestAnimationFrame(()=>{
     parallaxFrame=0;
     const bg=jrBackdrop?.previousElementSibling;
     if(bg?.matches('.BGImage-module__img'))bg.style.setProperty('--jr-shift',(-x*7)+'px '+(-y*5)+'px');
     jrBanner?.closest('.bannerContainer')?.style.setProperty('--jr-wave-offset',(x*14)+'px '+(y*4)+'px')
   })
 }
 document.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse')shiftScene(2*ev.clientX/innerWidth-1,2*ev.clientY/innerHeight-1)},{passive:true});
 document.addEventListener('pointerleave',()=>shiftScene(0,0));
 // Профиль читает только поля, которые GameStores уже показывает игроку.
 let moneyFrame=0,previousAmount=null;
 function accountPanel(){
   const nav=$('.ProfileNav-module__body');
   if(!nav){previousAmount=null;cancelAnimationFrame(moneyFrame);return}
   const owner=window.getState?.()?.player?.player;
   const photo=$('.Header-module__wrapper .PlayerMenu-module__avatar img,.PlayerMenu-module__profileLink img');
   const name=owner?.username||$('.ProfileContent-module__username')?.textContent.trim()||photo?.alt||'Мой профиль';
   const steam=$('.ProfileContent-module__steamid');
   const id=String(steam?.textContent||owner?.steamid||owner?.steamId||'').match(/\b\d{17}\b/)?.[0];
   const avatar=photo?.currentSrc||photo?.src||owner?.avatar||'';
   const bal=$('.Header-module__wrapper .PlayerBalance-module__btn,.PlayerBalance-module__btn,.PlayerBalance-module__balance');
   const raw=bal?.textContent?.replace(/[\s\u00a0]/g,'').match(/\d+(?:[.,]\d+)?/)?.[0];
   const value=raw?Number(raw.replace(',','.')):NaN;
   let identity=$('.jrx-identity',nav);
   if(!identity){
     previousAmount=null;
     identity=make('section','jrx-identity');
     identity.innerHTML='<div class="jrx-photo"><img alt=""></div><strong class="jrx-user"></strong><button class="jrx-steam" type="button" aria-label="Скопировать SteamID"><span></span>'+jrIcon('copy')+'</button><div class="jrx-wallet"><span>Баланс</span><strong></strong></div>';
     nav.prepend(identity);
     const copy=$('.jrx-steam',identity);
     copy.onclick=async()=>{
       const data=copy.dataset.steam;
       if(!data)return;
       const label=$('span',copy);
       try{
         await navigator.clipboard.writeText(data);replaceText(label,'SteamID скопирован');copy.classList.add('done');
         setTimeout(()=>{if(copy.dataset.steam===data){replaceText(label,data);copy.classList.remove('done')}},1800)
       }catch{
         const range=document.createRange();range.selectNodeContents(label);const sel=window.getSelection();
         sel.removeAllRanges();sel.addRange(range);copy.title='Скопируйте выделенный SteamID'
       }
     }
   }
   replaceText($('.jrx-user',identity),name);
   const img=$('img',identity);
   if(avatar&&img.getAttribute('src')!==avatar){
     img.hidden=false;img.onerror=()=>{img.hidden=true};img.src=avatar
   }
   $('.jrx-photo',identity).hidden=!avatar;
   const copy=$('.jrx-steam',identity);
   if(id&&copy.dataset.steam!==id){
     copy.dataset.steam=id;copy.title='Скопировать SteamID';replaceText($('span',copy),id)
   }
   if(!id&&(steam||owner?.username&&identity.dataset.owner!==owner.username))delete copy.dataset.steam;
   identity.dataset.owner=name;copy.hidden=!copy.dataset.steam;
   const wallet=$('.jrx-wallet',identity),amount=$('strong',wallet);
   wallet.hidden=!Number.isFinite(value);
   if(!wallet.hidden&&previousAmount!==value){
     const from=previousAmount;previousAmount=value;cancelAnimationFrame(moneyFrame);
     if(from==null||reduced.matches)replaceText(amount,fmt(value));
     else{
       const start=performance.now();
       const run=t=>{
         const p=Math.min(1,Math.max(0,(t-start)/490));
         replaceText(amount,fmt(p<1?from+(value-from)*(1-(1-p)**3):value));
         if(p<1)moneyFrame=requestAnimationFrame(run)
       };
       moneyFrame=requestAnimationFrame(run)
     }
   }
   for(const row of all('.HistoryTable-module__tableLine,.BasketTable-module__tableLine')){
     for(const cell of all('span,td,div',row)){
       if(cell.children.length)continue;
       const val=cell.textContent.trim();
       if(/^(успешно|зачислено|выдано|оплачено|выполнено|получено|success|paid|completed)$/i.test(val))cell.dataset.jrStatus='ok';
       else if(/^(отменено|ошибка|возврат|отклонено|failed|cancelled)$/i.test(val))cell.dataset.jrStatus='fail';
       else if(/^(в обработке|ожидание|ожидает|в очереди|pending)$/i.test(val))cell.dataset.jrStatus='waiting';
       else delete cell.dataset.jrStatus
     }
   }
 }

 function ready(){
   window.dispatchEvent(new CustomEvent('initState'));
   window.dispatchEvent(new CustomEvent('initComponentsManager'));
   const cm=window.componentsManager;
   if(cm?.addListener){
     for(const [name,fn] of Object.entries({HEADER:header,SHOP_PAGE:schedule,PROFILE_PAGE:profile,BALANCE_MODAL:balance})){
       cm.addListener(name,'DID_MOUNT',()=>requestAnimationFrame(fn));
     }
     cm.load?.()
   }
   schedule()
 }
 const registered=new WeakSet();
 function refresh(){
   header();profile();balance();styleBalance();hideBreakdown();
   const grid=$('.Products-module__wrapper');
   if(grid)for(const [i,el] of all('.Product-module__wrapper',grid).entries()){
     if(registered.has(el))continue;registered.add(el);
     el.style.setProperty('--jr-wait',Math.min(i,8)*34+'ms');
     el.classList.add('jr-appear')
   }
   setupBenefits();monitorMount();applyPerks();refreshPerks15();setScene();accountPanel();
 }
 let frame;
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 const observe=()=>{
   new MutationObserver(rs=>{if(rs.some(r=>(r.addedNodes.length||r.type==='characterData'||(r.removedNodes.length&&Array.from(r.removedNodes).some(n=>n.matches?.('.jrm,.jrm-source')||n.querySelector?.('.jrm-source'))))&&!r.target.parentElement?.closest?.('.jrm,.jrx-identity,.jr-sheet')&&!r.target.closest?.('.jr-sheet,.jrm,.jrx-identity')))schedule()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
   schedule()
 };
 if(document.documentElement)observe();else document.addEventListener('DOMContentLoaded',observe,{once:true});
 if(window.isAppReady)ready();else window.addEventListener('appReady',ready,{once:true});
 let ptr=0;
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 document.addEventListener('pointermove',ev=>{
   if(!hover.matches||reduced.matches||ptr)return;
   const card=ev.target.closest?.('.Products-module__wrapper .Product-module__wrapper');
   if(!card)return;
   ptr=requestAnimationFrame(()=>{
     ptr=0;const b=card.getBoundingClientRect();
     card.style.setProperty('--jr-hx',(ev.clientX-b.left)+'px');card.style.setProperty('--jr-hy',(ev.clientY-b.top)+'px');
   })
 },{passive:true});
})();

