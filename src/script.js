const form = document.querySelector('#request-form');
const input = document.querySelector('#url-input');
const button = document.querySelector('#send-button');
const statusText = document.querySelector('#status');
const result = document.querySelector('#result');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const url = input.value.trim();

    if (!/^https?:\/\//i.test(url)) {
        result.textContent = 'Адреса має починатися з http:// або https://';
        return;
    }

    button.disabled = true;
    result.textContent = '';
    statusText.textContent = 'Надсилання запиту';

    const slowTimer = setTimeout(() => {
        statusText.textContent = 'Це займає довше, ніж зазвичай';
    }, 2000);

    try {
        const response = await fetch(url);
        const body = await response.text();
        const statusLine = `HTTP ${response.status} ${response.statusText}`.trim();

        result.textContent = response.ok
            ? `${statusLine}\n\n${body}`
            : `Помилка: ${statusLine}\n\n${body}`;
    } catch (error) {
        result.textContent =
            `Помилка мережі: не вдалося отримати відповідь. ` +
            `Перевірте з'єднання, адресу та CORS.\n(${error.message})`;
    } finally {
        clearTimeout(slowTimer);
        statusText.textContent = '';
        button.disabled = false;
    }
});