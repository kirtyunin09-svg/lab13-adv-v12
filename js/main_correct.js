'use strict';

/* ====================
    Лабораторная работа №13. Вариант 12 (продвинутый).
    Исправленная версия:
      1) Процент брака: (defect / total) * 100.
      2) Устранён layout thrashing: сначала все записи, затем чтения;
         ширина задаётся без чтения offsetWidth в цикле.
      3) Устранена утечка обработчиков: используется делегирование
         событий на контейнер barsEl (один слушатель).
      4) Доступность и SEO исправлены в HTML/CSS.
    =================== */

const totalInput = document.getElementById('total-parts');
const defectInput = document.getElementById('defect-parts');
const btnCalc = document.getElementById('btn-calc');
const qualityResult = document.getElementById('quality-result');
const barsEl = document.getElementById('bars');
const btnRender = document.getElementById('btn-render');
const btnReset = document.getElementById('btn-reset');
const statusEl = document.getElementById('status');

/* --- Исправлено: корректный расчёт процента брака --- */
function calculateDefectRate() {
    const total = Number(totalInput.value);
    const defect = Number(defectInput.value);

    if (total <= 0) {
        qualityResult.textContent = 'Всего деталей должно быть больше нуля.';
        return;
    }

    const rate = (defect / total) * 100;
    qualityResult.textContent = `Процент брака: ${rate.toFixed(2)} %`;
}

/* --- Исправлено: без layout thrashing и без утечки обработчиков --- */
let renderCount = 0;

function renderBars() {
    renderCount++;

    barsEl.innerHTML = '';
    const sections = ['Участок А', 'Участок Б', 'Участок В', 'Участок Г'];

    // Сначала создаём все элементы и задаём ширину (только запись)
    const fragment = document.createDocumentFragment();
    sections.forEach((name, index) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.textContent = name;
        bar.dataset.section = name;
        bar.style.width = `${Math.min(100, (index + 1) * 20)}%`;
        fragment.appendChild(bar);
    });

    // Одна вставка в DOM
    barsEl.appendChild(fragment);

    statusEl.textContent = `Диаграмма обновлена (рендер ${renderCount})`;
}

function resetBars() {
    barsEl.innerHTML = '';
    statusEl.textContent = 'Диаграмма сброшена.';
}

/* Делегирование: один слушатель на контейнер, утечки нет */
barsEl.addEventListener('click', (event) => {
    const bar = event.target.closest('.bar');
    if (!bar) {
        return;
    }
    statusEl.textContent = `Выбран элемент: ${bar.dataset.section} (рендер ${renderCount})`;
});

btnCalc.addEventListener('click', calculateDefectRate);
btnRender.addEventListener('click', renderBars);
btnReset.addEventListener('click', resetBars);
