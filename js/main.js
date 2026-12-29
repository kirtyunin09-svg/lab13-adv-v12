'use strict';

/* ====================
    Лабораторная работа №13. Вариант 12 (продвинутый).
    Намеренные проблемы:
      1) Логическая: процент брака без умножения на 100.
      2) Reflow / layout thrashing: чтение offsetWidth и запись style.width
         в одном цикле.
      3) Утечка обработчиков: при каждом рендере на кнопки навешиваются
         новые слушатели без удаления старых.
      4) Доступность и SEO — в HTML/CSS.
    =================== */

const totalInput = document.getElementById('total-parts');
const defectInput = document.getElementById('defect-parts');
const btnCalc = document.getElementById('btn-calc');
const qualityResult = document.getElementById('quality-result');
const barsEl = document.getElementById('bars');
const btnRender = document.getElementById('btn-render');
const btnReset = document.getElementById('btn-reset');
const statusEl = document.getElementById('status');

/* --- Ошибка 1: неверный расчёт процента брака --- */
function calculateDefectRate() {
    const total = Number(totalInput.value);
    const defect = Number(defectInput.value);

    // ОШИБКА: нет умножения на 100
    const rate = defect / total;

    qualityResult.textContent = `Процент брака: ${rate.toFixed(2)} %`;
}

/* --- Ошибка 2 и 3: reflow + утечка обработчиков --- */
let renderCount = 0;

function renderBars() {
    renderCount++;

    barsEl.innerHTML = '';
    const sections = ['Участок А', 'Участок Б', 'Участок В', 'Участок Г'];

    sections.forEach((name, index) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.textContent = name;
        barsEl.appendChild(bar);

        // ОШИБКА: чтение offsetWidth и запись style.width в цикле —
        // вызывает принудительный reflow на каждой итерации
        const currentWidth = bar.offsetWidth;
        bar.style.width = `${Math.min(100, (index + 1) * 20)}%`;
        void currentWidth;
    });

    // ОШИБКА: при каждом рендере добавляются новые слушатели
    // без удаления предыдущих — утечка обработчиков
    document.querySelectorAll('.bar').forEach((bar) => {
        bar.addEventListener('click', () => {
            statusEl.textContent = `Выбран элемент: ${bar.textContent} (рендер ${renderCount})`;
        });
    });

    statusEl.textContent = `Диаграмма обновлена (рендер ${renderCount})`;
}

function resetBars() {
    barsEl.innerHTML = '';
    statusEl.textContent = 'Диаграмма сброшена.';
}

btnCalc.addEventListener('click', calculateDefectRate);
btnRender.addEventListener('click', renderBars);
btnReset.addEventListener('click', resetBars);
