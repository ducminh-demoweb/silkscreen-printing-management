import './style.css';

const orders = [
  ['#DH-2084', 'Hương Giang Studio', '22/07/2026', '18.500.000 ₫', 'processing', 'Đang sản xuất'],
  ['#DH-2083', 'Mộc Nhiên Coffee', '25/07/2026', '12.800.000 ₫', 'pending', 'Chờ duyệt mẫu'],
  ['#DH-2082', 'An Việt Uniform', '21/07/2026', '32.400.000 ₫', 'delivery', 'Chờ giao hàng'],
  ['#DH-2081', 'Rạp phim Galaxy', '18/07/2026', '9.600.000 ₫', 'complete', 'Hoàn thành'],
];
const tbody = document.querySelector('#orders-body');
tbody.innerHTML = orders.map(([id, name, date, value, state, label]) => `<tr><td><b>${id}</b></td><td><div class="customer"><span class="customer-logo blue">${name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>${name}</div></td><td>${date}</td><td><b>${value}</b></td><td><label class="status ${state}">● ${label}</label></td></tr>`).join('');
const modal = document.querySelector('#modal');
const openModal = () => { modal.classList.add('show'); document.querySelector('.modal input').focus(); };
document.querySelectorAll('#new-order, #new-order-2').forEach(el => el.addEventListener('click', openModal));
document.querySelector('#close-modal').addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', e => { if(e.target === modal) modal.classList.remove('show'); });
document.querySelector('.modal').addEventListener('submit', e => { e.preventDefault(); modal.classList.remove('show'); alert('Đơn hàng đã được tạo thành công!'); });
document.querySelectorAll('[data-page]').forEach(link => link.addEventListener('click', e => { const id = link.dataset.page; if (!document.querySelector(`#${id}`)) return; e.preventDefault(); document.querySelectorAll('[data-page]').forEach(a=>a.classList.remove('active')); link.classList.add('active'); document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page')); document.querySelector(`#${id}`).classList.add('active-page'); document.querySelector('#crumb-title').textContent = link.textContent.trim().replace(/\d+/g,''); }));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => document.querySelector(`[data-page="${button.dataset.go}"]`).click()));
document.querySelector('.mobile-menu').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
lucide.createIcons();
