'use strict';

document.addEventListener('DOMContentLoaded', () => {
	// Переменные блока прогресса
	const inputs = document.querySelectorAll('.input');

	const inputFirstSum = document.querySelector('.input-first_sum');
	const inputPnl = document.querySelector('.input-pnl');
	const inputLoop = document.querySelector('.input-loop');

	const btnProgress = document.querySelector('.btn_progress');
	const tableBody = document.querySelector('.table-body');
	const copyBtn = document.querySelector('.copy-btn');

	const clearInputBtn = document.querySelectorAll('.clear-input_btn');
	const closeBtn = document.querySelector('.close-btn');

	// Переменные блока лота

	const inputProcent = document.querySelector('.input-procent');
	const inputProfit = document.querySelector('.input-profit');
	const inputSholder = document.querySelector('.input-sholder');

	const lotBtn = document.querySelector('.lot-btn');

	// Переменые блока риска

	const inputProcentTP = document.querySelector('.input-procent_tp');
	const inputProcentSL = document.querySelector('.input-procent_sl');
	const inputBalance = document.querySelector('.input-balance');

	const riskBtn = document.querySelector('.risk-btn');

	inputLoop.addEventListener('input', () => {
		if (+inputLoop.value > 100) {
			btnProgress.style.pointerEvents = 'none';
			btnProgress.classList.add('btn-grey');
		} else {
			btnProgress.style.pointerEvents = 'auto';
			btnProgress.classList.remove('btn-grey');
		}
	});

	// Событие для высчитывание прогресса

	btnProgress.addEventListener('click', e => {
		e.preventDefault();

		const pnl = +inputPnl.value.replace(',', '.') / 100;
		const loop = +inputLoop.value.replace(',', '.');
		let startSum = +inputFirstSum.value.replace(',', '.');

		if (pnl !== 0 && loop !== 0 && startSum !== 0) {
			document.querySelector('.result-table').style.display = 'block';
		}

		tableBody.innerHTML = '';

		for (let i = 0; i < loop; i++) {
			const profit = startSum * pnl;
			const endSum = startSum + profit;

			const row = document.createElement('tr');
			row.innerHTML = `
      <td>${i + 1}</td>
      <td>${Math.round(startSum)}</td>
      <td>${Math.round(profit)}</td>
      <td>${Math.round(endSum)}</td>
    `;
			tableBody.appendChild(row);

			// готовим начальную сумму для следующей итерации
			startSum = endSum;
		}
	});

	// создания функций и события на кнопку копирования таблицы

	function copyTableToClipboard() {
		const table = document.querySelector('.result-table');

		let result = '';

		for (let row of table.rows) {
			let rowText = [];
			for (let cell of row.cells) {
				rowText.push(cell.innerText.trim());
			}
			result += rowText.join('\t') + '\n'; // табуляция между ячейками, перенос строк между строками
		}

		navigator.clipboard.writeText(result);
	}

	copyBtn.addEventListener('click', copyTableToClipboard);

	// создания события на закрытие таблицы

	closeBtn.addEventListener('click', () => {
		document.querySelector('.result-table').style.display = 'none';
	});

	const videoBg = document.querySelector('#bg-video');

	videoBg.addEventListener('click', () => {
		document.querySelector('.result-table').style.display = 'none';
	});

	// Событие для высчитывание размера лота

	lotBtn.addEventListener('click', e => {
		e.preventDefault();
		document.querySelector('.marg').textContent = '';
		document.querySelector('.lot').textContent = '';
		if (inputProcent.value !== '' && inputProfit.value !== '') {
			const lot =
				+inputProfit.value.replace(',', '.') /
				(+inputProcent.value.replace(',', '.') / 100);
			const marg = lot / +inputSholder.value.replace(',', '.');
			document.querySelector('.wrapper-lot_result').style.display = 'block';
			document.querySelector('.lot').textContent = `Лот: ${lot.toFixed(2)}`;
			if (inputSholder.value !== '') {
				document.querySelector('.marg').textContent = `Маржа: ${marg.toFixed(
					2
				)}`;
			}
		}
	});

	// Событие для высчитывание риска

	riskBtn.addEventListener('click', e => {
		e.preventDefault();
		const lot =
			(+inputBalance.value.replace(',', '.') * 0.02) /
			(+inputProcentSL.value.replace(',', '.') / 100);
		const profit = lot * (+inputProcentTP.value.replace(',', '.') / 100);
		const loss = lot * (+inputProcentSL.value.replace(',', '.') / 100);

		document.querySelector('.risk-lot').textContent = `Лот ${lot.toFixed(2)}`;
		document.querySelector(
			'.risk-profit'
		).textContent = `Прибль ${profit.toFixed(2)}`;
		document.querySelector('.risk-loss').textContent = `Убыток ${loss}`;
	});

	// Отменяем анимацию картинке после того как она завершится

	const cat = document.querySelector('.cat-img');

	cat.addEventListener('animationend', () => {
		cat.classList.remove('animate__animated', 'animate__backInDown');
	});

	// music

	const music = new Audio('audio/cat-music.mp3');
	const catImg = document.querySelector('.cat-img');

	catImg.addEventListener('mouseenter', e => {
		e.preventDefault();

		music.play();
		music.volume = 1;
	});

	catImg.addEventListener('mouseleave', e => {
		e.preventDefault();

		music.pause();
	});

	// Делаем анимацию для девочек

	const stylingImgTyan = function () {
		const imgTyan1 = document.querySelector('.tyan-img1');
		const imgTyan2 = document.querySelector('.tyan-img2');
		imgTyan1.style.left = '25%';
		imgTyan2.style.left = '75%';
		imgTyan1.style.width = '22%';
		imgTyan2.style.width = '22%';
		imgTyan1.style.zIndex = '1';
		imgTyan2.style.zIndex = '1';
	};

	setTimeout(stylingImgTyan, 600);

	// Нажатие кнопок для очищения инпутов

	const showBtn = function (btn) {
		btn.classList.add('show');
		btn.classList.remove('hide');
	};
	const hideBtn = function (btn) {
		btn.classList.add('hide');
		btn.classList.remove('show');
	};

	function updateClearBtnVisibility(btn) {
		const block =
			btn.closest('.progress-block') ||
			btn.closest('.lot-block') ||
			btn.closest('.risk-block');
		if (!block) return;

		const localInputs = block.querySelectorAll('.input');
		const anyFilled = [...localInputs].some(input => input.value.trim() !== '');

		if (anyFilled) {
			showBtn(btn);
		} else {
			hideBtn(btn);
		}
	}

	clearInputBtn.forEach(btn => {
		inputs.forEach(input => {
			input.value = '';
			input.addEventListener('input', e => {
				// e.target.closest('.progress-block')
				if (
					btn.closest('.progress-block') &&
					e.target.closest('.progress-block')
				) {
					updateClearBtnVisibility(btn);
				}
				if (btn.closest('.lot-block') && e.target.closest('.lot-block')) {
					updateClearBtnVisibility(btn);
				}
				if (btn.closest('.risk-block') && e.target.closest('.risk-block')) {
					updateClearBtnVisibility(btn);
				}
			});
		});

		btn.addEventListener('click', e => {
			if (e.target.closest('.progress-block')) {
				inputFirstSum.value = '';
				inputPnl.value = '';
				inputLoop.value = '';
				hideBtn(btn);
			}
			if (e.target.closest('.lot-block')) {
				inputProcent.value = '';
				inputProfit.value = '';
				inputSholder.value = '';
				hideBtn(btn);
			}
			if (e.target.closest('.risk-block')) {
				inputProcentSL.value = '';
				inputBalance.value = '';
				inputProcentTP.value = '';
				hideBtn(btn);
			}
		});
	});

	// Пытаюсь сделать адаптивую карусель для смартфонов

	const wrapper = document.querySelector('.wrapper');
	const blocks = document.querySelectorAll('.block');
	const btnRight = document.querySelector('.arrow-btn--right');
	const btnLeft = document.querySelector('.arrow-btn--left');

	const wrapperStyle = window.getComputedStyle(wrapper);
	const wrapperGap = parseInt(wrapperStyle.gap);

	const stylingBetweenBlocks = function () {
		blocks.forEach((block, index) => {
			block.classList.remove('animate__animated');

			// if (!block.classList.contains('active')) {
			// 	block.classList.remove('active');
			// 	block.classList.add('no-active');
			// } else {
			// 	block.classList.remove('no-active');
			// 	block.classList.add('active');
			// }
		});
	};

	let currentTransition = 0;
	const carausel = function () {
		btnRight.addEventListener('click', () => {
			currentTransition += -100 - wrapperGap;
			blocks.forEach((block, index) => {
				if (currentTransition < -100 - wrapperGap) {
					currentTransition = -100 - wrapperGap;
				}
				block.style.transform = `translateX(${currentTransition}%)`;
			});
		});

		btnLeft.addEventListener('click', () => {
			currentTransition += 100 + wrapperGap;

			blocks.forEach((block, index) => {
				if (currentTransition > 100 + wrapperGap) {
					currentTransition = 100 + wrapperGap;
				}

				block.style.transform = `translateX(${currentTransition}%)`;
			});
		});
	};

	if (window.innerWidth <= 800) {
		stylingBetweenBlocks();
		carausel();
	}
});
