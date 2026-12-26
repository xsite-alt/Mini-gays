'use strict';
const $app = document.getElementById('app');
const NAMES = {ttt:'Крестики-нолики', four:'4 в ряд', sea:'Морской бой', hang:'Виселица', alias:'Элиас', croc:'Крокодил', spy:'Шпион'};
const INFO = {ttt:['❌','Три в ряд'], four:['🔴','Собери четыре'], sea:['🚢','Потопи флот'], hang:['🔤','Угадай слово'],
  alias:['🗣️','Объясни словами'], croc:['🎨','Нарисуй и угадай'], spy:['🕵️','Найди шпиона']};
Object.assign(NAMES,{rps:'Камень, ножницы, бумага',memory:'Мемори',precision:'Точный таймер',identity:'Кто я?'});
Object.assign(INFO,{rps:['✊','Выбери жест · до 3 побед'],memory:['🃏','Найди пары карточек'],precision:['⏱️','Останови таймер точно'],identity:['🎭','Угадай своего персонажа']});
const DUEL = ['ttt', 'four', 'sea', 'hang','rps','memory','precision','identity'];
const EXTRA=['rps','memory','precision','identity'];
const CHARACTERS=['Шрек','Марио','Бэтмен','Гарри Поттер','Соник','Санта','Пикачу','Губка Боб','Дарт Вейдер','Человек-паук'];
const shuffleCards=(size=4)=>{const icons=Array.from('🍎🍋🍇🍒🍉🥝🐱🐶🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🐤🦆🦉🦋🐝🐞🐢🐍🦎🐙🐠🐬🐳🌵🌴🌻🌷🌹🍄⭐🌙☀⚡🔥💎🎈');const a=icons.slice(0,size*size/2),cards=[...a,...a];for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]];}return cards;};
const WORDS = 'арбуз самолёт библиотека будильник велосипед вулкан гитара дельфин ёлка жираф зонт извержение кактус калькулятор карусель клавиатура компас корона космонавт крепость кенгуру лабиринт лампа лестница маяк метро микрофон молния мороженое музей наушники носорог облако огурец одеяло океан очки палатка парашют паук перчатка пианино пингвин пирамида подушка поезд пылесос радуга ракета робот рюкзак светофор скейтборд снеговик собака сокровище телескоп термометр тигр трамвай улитка фонарь холодильник цирк чайник чемодан черепаха шахматы шоколад экскаватор якорь ящерица мост замок ключ свеча зеркало пират рыцарь дракон'.split(' ');
const THEMES = {
  'Общие': WORDS,
  'Игры': 'Майнкрафт,Дота,Валорант,Тетрис,Марио,Геймпад,Босс,Квест,Чекпоинт,Лутбокс,Крипер,Снайпер,Респаун,Инвентарь,Донат,Читер,Спидран,Террария,Фортнайт,Ведьмак,Портал,Покемон,Пакман,Нуб,Катка,Ульта,Мидер,Лаги,Сервер,Скин'.split(','),
  'Фильмы': 'Титаник,Матрица,Шрек,Аватар,Терминатор,Начало,Интерстеллар,Джокер,Гладиатор,Чужой,Рокки,Хоббит,Зверополис,Рататуй,Холодное сердце,Король Лев,Пираты Карибского моря,Гарри Поттер,Звёздные войны,Один дома,Бойцовский клуб,Безумный Макс,Назад в будущее,Человек-паук,Мадагаскар,Головоломка,Дюна,Оппенгеймер,Барби,Форсаж'.split(','),
  'Мемы': 'Кринж,Краш,Рофл,Хайп,Вайб,Скуф,Чиназес,Шлёпа,Капибара,Сигма,Имба,Токсик,Агрить,Зашквар,Изи,Пруфы,Лайфхак,Фейспалм,Троллинг,Хейтер,Чилл,Душнила,Тильт,Бумер,Зумер,Мемный кот,Жиза,Орать,Флексить,Ауф'.split(',')
};
THEMES['Зима'] = 'Снеговик,Гирлянда,Снежинка,Мандарин,Подарок,Санки,Коньки,Метель,Ёлка,Фейерверк,Сугроб,Варежки,Сосулька,Камин,Олень'.split(',');
let topics = ['Общие'];                          // хост: выбранные темы
const AVATARS = ['🟣','🟢','🐰','🐱','🐶','🦊','🐼','🐸','🐵','🦄','👾','🤖','👻','🐺','🐉','🦉','🦈','🐙','🦝','🐧','🦋','🪐','🌙','⚡','🔥','💎','🎮'];
const PLACES = ['Аэропорт','Банк','Больница','Школа','Пляж','Казино','Цирк','Ресторан','Театр','Поезд','Подводная лодка','Космическая станция','Отель','Супермаркет','Киностудия','Стадион','Музей','Корабль пиратов','Полярная станция','Зоопарк'];
const rnd = a => a[Math.random() * a.length | 0];
const ABC = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const normalizeWord=w=>String(w||'').trim().toUpperCase().replaceAll('Ё','Е');
const room = new URLSearchParams(location.search).get('room')?.toUpperCase()||null;
let me = room ? -1 : 0, G = null, view = null, note = '', ready = false;
const flags={};
const players = {0: 'Игрок 1'};                // хост: место -> имя
const scores = {}, avatars = {};
const dev = !room && (location.protocol==='file:' || new URLSearchParams(location.search).has("dev")); const bots = new Set(); let botTimer; let autoBot = true; let history = [];
let myName = '';
try { myName = localStorage.getItem('name') || ''; } catch {}
if (myName && !room) players[0] = myName;
const pref = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
let myAvatar = pref('avatar') || '🦊', sound = pref('sound') !== 'off', horizontal = true, shipLen = 4, audio, before = '';
if (myAvatar && !room) avatars[0] = myAvatar;
if (pref('theme')) document.documentElement.dataset.theme = pref('theme');
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
