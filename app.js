/* =========================================================
   АВТО СТАЙЛ — Real data from https://gag-avto.ru/
   No invented facts, reviews, or ratings.
   ========================================================= */

(function () {
  "use strict";

  // All 12 service categories from https://gag-avto.ru/uslugi/
  // (excluding the accidental copy-pasted "АВИВА" paragraph; obvious typos fixed)
  const SERVICE_CATEGORIES = [
    {
      id: "engine",
      title: "Двигатель",
      items: [
        "Диагностика двигателя (замер компрессии)",
        "Переборка двигателя (со снятием и установкой)",
        "Двигатель в сборе — снятие и установка",
        "Вскрытие и дефектовка двигателя",
        "Ремонт головки блока цилиндров (со снятием)",
        "Прокладка клапанной крышки — замена",
        "Регулировка клапанов (без стоимости регулировочных шайб)",
        "Колпачки маслоотражательные — замена",
        "Задний сальник коленчатого вала — замена",
        "Передний сальник коленчатого вала",
        "Замена ремня (цепи) привода ГРМ",
        "Ремень (цепь) привода ГРМ — замена (16-ти кл. двигатель)",
        "Выпускной коллектор или прокладка — замена",
        "Опора двигателя — замена",
        "Поддон или прокладка картера — замена",
        "Замена масла в двигателе",
        "Замена масла в двигателе с промывкой",
        "Аргоновая сварка",
        "Ремонт карданных валов"
      ]
    },
    {
      id: "diag",
      title: "Диагностика",
      items: [
        "Диагностика инжектора",
        "Удаление ошибки (частичная диагностика)",
        "Чип-тюнинг",
        "Замена форсунок",
        "Промывка дроссельного патрубка",
        "Замена датчиков",
        "Регулировка СО",
        "Ремонт с полной разборкой и промывкой",
        "Свечи зажигания — замена",
        "Высоковольтные провода — замена"
      ]
    },
    {
      id: "suspension",
      title: "Подвеска",
      items: [
        "Диагностика ходовой части а/м на подъёмнике",
        "Шаровая опора — замена",
        "Замена сайлентблока верхнего или нижнего",
        "Замена рычага",
        "Замена стойки стабилизатора",
        "Замена реактивной штанги",
        "Замена амортизатора переднего (пружина, верхняя опора)",
        "Замена амортизатора заднего (пружина, верхняя опора)",
        "Замена подшипника передней ступицы",
        "Замена подшипника задней ступицы"
      ]
    },
    {
      id: "electric",
      title: "Электрика",
      items: [
        "Установка аудиоаппаратуры",
        "Установка усилителя",
        "Установка антенны в крышу",
        "Установка датчиков парковки",
        "Установка электростеклоподъёмников",
        "Установка сигнализации и камеры заднего вида",
        "Генератор — снятие и установка",
        "Ремень генератора — замена",
        "Стартер — снятие и установка",
        "Замок зажигания — замена",
        "Переключатель указателя поворота, ближнего и дальнего света — замена",
        "Фара — снятие и установка",
        "Фонарь задний — замена",
        "Звуковой сигнал — снятие и установка",
        "Электродвигатель отопителя — замена",
        "Датчик заднего хода — замена",
        "Электродвигатель щёток — замена"
      ]
    },
    {
      id: "brakes",
      title: "Тормоза",
      items: [
        "Визуальная диагностика тормозной системы (со снятием барабанов)",
        "Жидкость тормозная — замена с прокачкой (без стоимости жидкости)",
        "Замена датчика ABS",
        "Главный тормозной цилиндр — замена с полной прокачкой",
        "Вакуумный усилитель — замена",
        "Регулятор давления — замена (колдун)",
        "Трубка (длинная) от ГТЦ к регулятору давления — замена",
        "Трубка (короткая) от ГТЦ к рабочему цилиндру — замена",
        "Задний рабочий тормозной цилиндр — замена с прокачкой",
        "Передний рабочий тормозной цилиндр — замена с прокачкой",
        "Диск передний тормозной — замена",
        "Диск задний тормозной — замена",
        "Шланг тормозной — замена с прокачкой",
        "Колодки тормозные передние — замена",
        "Колодки тормозные задние (дисковые) — замена",
        "Колодки тормозные задние (барабанные) — замена",
        "Тросы стояночного тормоза — замена",
        "Трос стояночного тормоза короткий — замена",
        "Рычаг привода ручного тормоза — замена"
      ]
    },
    {
      id: "transmission",
      title: "КПП и АКПП",
      items: [
        "Ремонт КПП (переборка — снятие и установка)",
        "Диагностика КПП (со снятием и разборкой)",
        "Замена кулисы переключения",
        "Замена шарнира тяги",
        "Замена ШРУСа (гранаты) + пыльника наружного",
        "Замена ШРУСа (гранаты) + пыльника внутреннего (снятие)",
        "Замена троса спидометра",
        "Замена привода спидометра",
        "Замена масла в КПП или контроль уровня с доливкой",
        "Замена масла в АКПП (автомат) со снятием поддона и через установку",
        "Снятие и установка карданной передачи в сборе",
        "Замена подвесного подшипника",
        "Замена выключателя заднего хода"
      ]
    },
    {
      id: "axle",
      title: "Мосты",
      items: [
        "Замена заднего моста в сборе",
        "Замена полуоси (сальника)",
        "Замена редуктора (прокладки)",
        "Замена масла в редукторе или контроль с доливкой"
      ]
    },
    {
      id: "exhaust",
      title: "Выпуск",
      items: [
        "Снятие и установка выпускного коллектора",
        "Замена гофры",
        "Пробивка катализатора",
        "Замена катализатора",
        "Замена трубы приёмной (прокладки)",
        "Замена хомута глушителя",
        "Замена глушителя дополнительного (резонатора)",
        "Замена глушителя основного",
        "Замена глушителя в сборе",
        "Сварка"
      ]
    },
    {
      id: "steering",
      title: "Рулевое",
      items: [
        "Механизм рулевого управления в сборе — замена",
        "Регулировка люфта рулевого управления",
        "Замена жидкости ГУР",
        "Замена насоса ГУР",
        "Маятниковый рычаг — замена",
        "Рулевая тяга — замена",
        "Наконечник рулевой тяги — замена"
      ]
    },
    {
      id: "cooling",
      title: "Охлаждение",
      items: [
        "Снятие и установка радиатора охлаждения",
        "Шланг системы охлаждения",
        "Замена термостата",
        "Замена крана отопителя печки",
        "Замена радиатора печки",
        "Замена водяного насоса (помпы)",
        "Замена вентилятора или шкива",
        "Замена расширительного бачка",
        "Замена охлаждающей жидкости (тосол, антифриз)",
        "Замена датчика включения вентилятора",
        "Контроль уровня жидкости"
      ]
    },
    {
      id: "fuel",
      title: "Топливная",
      items: [
        "Замена длинной топливной трубки",
        "Бак топливный — снятие/установка",
        "Регулятор давления — замена",
        "Топливный насос — замена",
        "Фильтр тонкой очистки топлива — замена"
      ]
    },
    {
      id: "ac",
      title: "Кондиционер",
      items: [
        "Диагностика работы",
        "Дозаправка кондиционера",
        "Полная заправка",
        "Проверка работы электроцепей",
        "Проверка температурного режима",
        "Определение течи течеискателем"
      ]
    }
  ];

  // Exact tire fitting tables from https://gag-avto.ru/shinomontazh/
  // (only typo R121 -> R21 fixed in SUV column header)
  const TIRE_TABLES = {
    car: {
      label: "Легковые (R13–R20)",
      radii: [13, 14, 15, 16, 17, 18, 19, 20],
      rows: [
        { name: "Комплекс", values: [2500, 2700, 3000, 3300, 3600, 4000, 4600, 5300] },
        { name: "Съём / установка", values: [250, 250, 250, 300, 300, 300, 350, 350] },
        { name: "Монтаж / демонтаж", values: [250, 250, 300, 300, 350, 400, 400, 500] },
        { name: "Балансировка", values: [250, 250, 300, 300, 350, 400, 400, 500] }
      ]
    },
    suv: {
      label: "Минивэн / Кроссовер / Джип / Внедорожник (R15–R22)",
      radii: [15, 16, 17, 18, 19, 20, 21, 22],
      rows: [
        { name: "Комплекс", values: [3600, 3800, 4200, 4700, 5200, 5700, 6800, 7300] },
        { name: "Съём / установка", values: [300, 300, 350, 350, 400, 450, 500, 500] },
        { name: "Монтаж / демонтаж", values: [350, 350, 400, 450, 500, 550, 600, 600] },
        { name: "Балансировка", values: [350, 350, 400, 450, 500, 550, 600, 600] }
      ]
    }
  };

  function formatRub(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0₽";
  }

  /* ---------------------------------------------------------
     Mobile Menu
     --------------------------------------------------------- */
  const burgerBtn = document.getElementById("burger-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open) {
    mobileMenu.classList.toggle("is-open", open);
    burgerBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      setMenuOpen(!mobileMenu.classList.contains("is-open"));
    });
    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setMenuOpen(false));
    });
  }

  /* ---------------------------------------------------------
     Service Catalog (Tabs + Live Search)
     --------------------------------------------------------- */
  const catTabsEl = document.getElementById("cat-tabs");
  const catGridEl = document.getElementById("cat-grid");
  const catSearchEl = document.getElementById("cat-search");
  let activeCatId = SERVICE_CATEGORIES[0].id;

  function renderCatTabs() {
    if (!catTabsEl) return;
    catTabsEl.innerHTML = SERVICE_CATEGORIES.map((cat) => {
      const isActive = cat.id === activeCatId;
      return `<button type="button" class="cat-tab${isActive ? " is-active" : ""}" data-cat="${cat.id}">${cat.title}</button>`;
    }).join("");

    catTabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCatId = btn.dataset.cat;
        if (catSearchEl) catSearchEl.value = "";
        renderCatTabs();
        renderCatItems("");
      });
    });
  }

  function renderCatItems(query) {
    if (!catGridEl) return;
    const q = query.trim().toLowerCase();
    let list = [];

    if (q) {
      SERVICE_CATEGORIES.forEach((cat) => {
        cat.items.forEach((item) => {
          if (item.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q)) {
            list.push({ text: `${item}`, cat: cat.title });
          }
        });
      });
    } else {
      const current = SERVICE_CATEGORIES.find((c) => c.id === activeCatId) || SERVICE_CATEGORIES[0];
      list = current.items.map((item) => ({ text: item, cat: "" }));
    }

    if (!list.length) {
      catGridEl.innerHTML = `<div class="note-inline" style="grid-column:1/-1;padding:14px 0;">По запросу ничего не найдено. Уточните вид работ по телефону 8 (915) 006-71-76.</div>`;
      return;
    }

    catGridEl.innerHTML = list.map((row) => `
      <div class="cat-item">
        <span class="cat-item-dot" aria-hidden="true"></span>
        <span>${row.text}${row.cat ? ` <em class="note-inline">— ${row.cat}</em>` : ""}</span>
      </div>
    `).join("");
  }

  if (catSearchEl) {
    catSearchEl.addEventListener("input", () => {
      const val = catSearchEl.value;
      if (val.trim()) {
        catTabsEl.querySelectorAll(".cat-tab").forEach((b) => b.classList.remove("is-active"));
      } else {
        renderCatTabs();
      }
      renderCatItems(val);
    });
  }

  renderCatTabs();
  renderCatItems("");

  /* ---------------------------------------------------------
     Tire Fitting Tables & Exact Calculator
     --------------------------------------------------------- */
  const tireTableWrap = document.getElementById("tire-table-wrap");
  const calcRadiiEl = document.getElementById("calc-radii");
  const calcRunflatEl = document.getElementById("calc-runflat");
  const calcDiscountEl = document.getElementById("calc-discount");
  const calcTotalEl = document.getElementById("calc-total");
  const calcBreakdownEl = document.getElementById("calc-breakdown");
  const calcBookBtn = document.getElementById("calc-book-btn");

  let tireType = "car";
  let selectedRadius = 16;

  function renderTireTable() {
    if (!tireTableWrap) return;
    const data = TIRE_TABLES[tireType];
    const headCells = data.radii.map((r) => `<th>R${r}</th>`).join("");
    const bodyRows = data.rows.map((row) => {
      const tds = row.values.map((v) => `<td>${formatRub(v)}</td>`).join("");
      return `<tr><td>${row.name}</td>${tds}</tr>`;
    }).join("");

    const mobileCards = data.radii.map((r, i) => `
      <div class="tire-m-card">
        <div class="tire-m-left">
          <span class="tire-m-radius">R${r}</span>
          <span class="tire-m-breakdown">
            Съём ${data.rows[1].values[i]} ₽ · Монтаж ${data.rows[2].values[i]} ₽ · Баланс. ${data.rows[3].values[i]} ₽
          </span>
        </div>
        <div class="tire-m-right">
          <div class="tire-m-price">${formatRub(data.rows[0].values[i])}</div>
          <div class="tire-m-label">Комплекс</div>
        </div>
      </div>
    `).join("");

    tireTableWrap.innerHTML = `
      <div class="tire-desktop-table">
        <table class="price-table" aria-label="Стоимость шиномонтажа — ${data.label}">
          <thead>
            <tr><th>Вид работ</th>${headCells}</tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
      <div class="tire-mobile-list" aria-label="Стоимость шиномонтажа — ${data.label}">
        ${mobileCards}
      </div>
    `;
  }

  function renderCalculator() {
    if (!calcRadiiEl || !calcTotalEl) return;
    const data = TIRE_TABLES[tireType];
    if (!data.radii.includes(selectedRadius)) {
      selectedRadius = data.radii[1] || data.radii[0];
    }

    calcRadiiEl.innerHTML = data.radii.map((r) => {
      const active = r === selectedRadius;
      return `<button type="button" class="rad-btn${active ? " is-active" : ""}" data-r="${r}">R${r}</button>`;
    }).join("");

    calcRadiiEl.querySelectorAll(".rad-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRadius = Number(btn.dataset.r);
        renderCalculator();
      });
    });

    const idx = data.radii.indexOf(selectedRadius);
    const base = data.rows[0].values[idx];
    const isRunflat = Boolean(calcRunflatEl && calcRunflatEl.checked);
    const isDiscount = Boolean(calcDiscountEl && calcDiscountEl.checked);

    const afterRunflat = isRunflat ? Math.round(base * 1.3) : base;
    const finalTotal = isDiscount ? Math.round(afterRunflat * 0.9) : afterRunflat;

    calcTotalEl.textContent = formatRub(finalTotal);
    const parts = [`Комплекс R${selectedRadius}: ${formatRub(base)}`];
    if (isRunflat) parts.push(`RunFlat / низкий профиль (+30%): +${formatRub(afterRunflat - base)}`);
    if (isDiscount) parts.push(`Скидка сайта (−10%): −${formatRub(afterRunflat - finalTotal)}`);
    if (calcBreakdownEl) calcBreakdownEl.textContent = parts.join(" · ");
  }

  document.querySelectorAll("[data-tire-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tireType = btn.dataset.tireType;
      document.querySelectorAll("[data-tire-type]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderTireTable();
      renderCalculator();
    });
  });

  if (calcRunflatEl) calcRunflatEl.addEventListener("change", renderCalculator);
  if (calcDiscountEl) calcDiscountEl.addEventListener("change", renderCalculator);

  if (calcBookBtn) {
    calcBookBtn.addEventListener("click", () => {
      const typeLabel = tireType === "car" ? "Легковой" : "Кроссовер / внедорожник";
      const extras = [];
      if (calcRunflatEl && calcRunflatEl.checked) extras.push("RunFlat / низкий профиль");
      if (calcDiscountEl && calcDiscountEl.checked) extras.push("скидка 10% посетителям сайта");
      const summary = `Шиномонтаж (${typeLabel}, R${selectedRadius}${extras.length ? ", " + extras.join(", ") : ""}) — ориентир ${calcTotalEl.textContent}`;
      openBookingModal("Запись на шиномонтаж", summary);
    });
  }

  renderTireTable();
  renderCalculator();

  /* ---------------------------------------------------------
     VIN Parts Form (demo confirmation, no fake network claims)
     --------------------------------------------------------- */
  const vinForm = document.getElementById("vin-form");
  const vinMsg = document.getElementById("vin-msg");

  if (vinForm && vinMsg) {
    vinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (vinForm.querySelector("#vin-name").value || "").trim();
      const car = (vinForm.querySelector("#vin-car").value || "").trim();
      const vin = (vinForm.querySelector("#vin-code").value || "").trim();
      vinMsg.textContent = `${name || "Клиент"}, запрос на подбор запчастей (${car}, VIN: ${vin}) сформирован в демо-режиме. Для оперативной заявки позвоните по номеру 8 (915) 006-71-76.`;
      vinMsg.classList.add("is-visible");
      vinForm.reset();
    });
  }

  /* ---------------------------------------------------------
     Booking Modal
     --------------------------------------------------------- */
  const modal = document.getElementById("booking-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalContext = document.getElementById("modal-context");
  const modalServiceInput = document.getElementById("modal-service");
  const modalForm = document.getElementById("modal-form");
  const modalMsg = document.getElementById("modal-msg");
  const modalCloseBtn = document.getElementById("modal-close");

  function openBookingModal(title, serviceText) {
    if (!modal) return;
    modalTitle.textContent = title || "Запись в техцентр «Авто Стайл»";
    if (serviceText) {
      modalContext.textContent = serviceText;
      modalContext.hidden = false;
      modalServiceInput.value = serviceText;
    } else {
      modalContext.hidden = true;
      modalServiceInput.value = "";
    }
    if (modalMsg) modalMsg.classList.remove("is-visible");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookingModal(btn.dataset.modalTitle || "Запись на сервис", btn.dataset.modalService || "");
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeBookingModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookingModal();
      setMenuOpen(false);
    }
  });

  if (modalForm && modalMsg) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("modal-name").value || "").trim();
      const phone = (document.getElementById("modal-phone").value || "").trim();
      modalMsg.textContent = `${name || "Клиент"}, заявка (${phone}) подготовлена в демо-режиме. Записаться напрямую можно по телефону 8 (915) 006-71-76.`;
      modalMsg.classList.add("is-visible");
      modalForm.reset();
    });
  }
})();
