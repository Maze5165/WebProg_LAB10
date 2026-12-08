const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

function sendHtmlFile(res, fileName) {
    const filePath = path.join(__dirname, fileName);
    res.sendFile(filePath, (err) => {
        if (err) {
            res.status(404).send(
                '<!DOCTYPE html><html lang="uk"><head><meta charset="UTF-8"><title>Файл не знайдено</title></head>' +
                '<body style="font-family: Arial, sans-serif; padding: 20px;">' +
                '<h2>Файл ' + fileName + ' не знайдено</h2>' +
                '<p>Скопіюйте файл <b>' + fileName + '</b> у папку з сервером та оновіть сторінку.</p>' +
                '<p><a href="/">Повернутися на головну сторінку роутів</a></p>' +
                '</body></html>'
            );
        }
    });
}

app.get('/', (req, res) => {
    res.send(
        '<!DOCTYPE html>' +
        '<html lang="uk">' +
        '<head>' +
        '<meta charset="UTF-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
        '<title>Веб-сервер Express.js — Ігор Прокопенко (303-ТН)</title>' +
        '<style>' +
        'body { font-family: Arial, sans-serif; background-color: #f4f6f8; color: #222; padding: 30px; }' +
        '.container { max-width: 700px; margin: 0 auto; background: #fff; padding: 25px; border: 1px solid #ddd; }' +
        'h1 { font-size: 22px; margin-bottom: 10px; color: #2c3e50; }' +
        'h2 { font-size: 17px; margin-top: 20px; margin-bottom: 10px; color: #34495e; }' +
        'ul { padding-left: 20px; }' +
        'li { margin-bottom: 8px; }' +
        'a { color: #2980b9; text-decoration: none; font-weight: bold; }' +
        'a:hover { text-decoration: underline; }' +
        '</style>' +
        '</head>' +
        '<body>' +
        '<div class="container">' +
        '<h1>Клієнт-серверний веб-додаток на Node.js та Express.js</h1>' +
        '<p>Студент: Ігор Прокопенко, група 303-ТН, Полтавська політехніка імені Юрія Кондратюка.</p>' +
        '<h2>Окремі роути для сторінок лабораторної роботи №10:</h2>' +
        '<ul>' +
        '<li><a href="/lab10-float">/lab10-float</a> — Адаптивна розмітка на Float (ProkopenkoLab-10-1.htm)</li>' +
        '<li><a href="/lab10-flexbox">/lab10-flexbox</a> — Адаптивна розмітка на Flexbox (ProkopenkoLab-10-2.htm)</li>' +
        '<li><a href="/lab10-grid">/lab10-grid</a> — Адаптивна розмітка на Grid Layout (ProkopenkoLab-10-3.htm)</li>' +
        '</ul>' +
        '<h2>Окремі роути для раніше створених веб-сторінок:</h2>' +
        '<ul>' +
        '<li><a href="/about">/about</a> — Сторінка «Про себе / Моє хобі / Розклад» (ProkopenkoLab-02-1.htm)</li>' +
        '<li><a href="/links">/links</a> — Сторінка «Мої гіперпосилання» (ProkopenkoLab-05-3.htm)</li>' +
        '<li><a href="/poltava">/poltava</a> — Сторінка «Моя Батьківщина — Полтава» (ProkopenkoLab06-3.htm)</li>' +
        '<li><a href="/friends">/friends</a> — Сторінка «Мої друзі» (ProkopenkoLab06-6.htm)</li>' +
        '</ul>' +
        '</div>' +
        '</body>' +
        '</html>'
    );
});

app.get('/lab10-float', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab-10-1.htm');
});

app.get('/lab10-flexbox', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab-10-2.htm');
});

app.get('/lab10-grid', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab-10-3.htm');
});

app.get('/about', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab-02-1.htm');
});

app.get('/links', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab-05-3.htm');
});

app.get('/poltava', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab06-3.htm');
});

app.get('/friends', (req, res) => {
    sendHtmlFile(res, 'ProkopenkoLab06-6.htm');
});

app.listen(PORT, () => {
    console.log('Сервер запущено за адресою: http://localhost:' + PORT);
});