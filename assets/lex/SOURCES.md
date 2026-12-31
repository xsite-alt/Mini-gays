# Словари MiniGays 13.3

Файлы ru133.js, uk133.js и src/js/nouns133.js распространяются по лицензии [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

* Русские данные — [OpenCorpora](https://opencorpora.org/), авторы словаря и участники проекта. Использован пакет [pymorphy3-dicts-ru 2.4.417150.4580142](https://pypi.org/project/pymorphy3-dicts-ru/2.4.417150.4580142/).
* Украинские данные — авторы и участники [pymorphy3-dicts-uk 2.4.1.1.1663094765](https://pypi.org/project/pymorphy3-dicts-uk/2.4.1.1.1663094765/). [Сборка словарей](https://github.com/no-plagiarism/pymorphy3-dicts).
* Для отбора существительных по употребительности использован [wordfreq](https://github.com/rspeer/wordfreq), Robyn Speer и участники проекта. [Источники и лицензии частотных данных](https://github.com/rspeer/wordfreq/blob/master/README.md#sources-and-licensing).

Обработка MiniGays включает фильтрацию по алфавиту и длине от 3 до 20 знаков, приведение к одному регистру, объединение Е и Ё, нормализацию апострофов, добавление прежних игровых списков, удаление дублей и сжатие в конечный автомат. Для случайного выбора отдельно отобраны частотные словарные формы существительных длиной 4–10 букв. Частоты не хранятся. Подсчёт ведётся по уникальным написаниям в каждом языке, включая грамматические формы.

## Подборки «Слов» 2.5

- worldcities25.js — Natural Earth, [Populated Places 1:50m](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_populated_places.geojson), public domain. Выбраны названия на русском и украинском, добавлены игровые варианты.
- rucities25.js — [hflabs/city](https://github.com/hflabs/city), данные DaData.ru и участников Википедии. Извлечены названия без адресных полей и повторов. Файл распространяется по [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- moreNouns25.js — [Harrix/Russian-Nouns](https://github.com/Harrix/Russian-Nouns), приведены к верхнему регистру, объединены Е и Ё, отобраны слова из 3–20 букв. Лицензия MIT приведена ниже.

# The MIT License

Copyright © 2018-present Sergienko Anton

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.