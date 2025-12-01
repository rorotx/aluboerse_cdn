document.addEventListener('DOMContentLoaded', () => {
  console.log('workingx');
    document.querySelectorAll('td.value.cell').forEach(td => {
      const select = td.querySelector('select');
      if (!select) return;
      const options = Array.from(select.options);
      const firstOption = options.shift();
      const sorted = options.sort((a, b) => {
        const getMeters = opt => {
          const match = opt.textContent.match(/\((\d+)m\)/);
          return match ? parseInt(match[1], 10) : 0;
        };
        return getMeters(a) - getMeters(b);
      });
      select.innerHTML = '';
      select.appendChild(firstOption);
      sorted.forEach(opt => select.appendChild(opt));
      select.value = ''; // ensure default is selected
    });
  });

