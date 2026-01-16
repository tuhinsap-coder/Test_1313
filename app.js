const itemTemplate = document.querySelector('#itemTemplate');
const itemsContainer = document.querySelector('#items');
const addItemButton = document.querySelector('#addItem');
const itemCount = document.querySelector('#itemCount');
const grandTotal = document.querySelector('#grandTotal');
const priority = document.querySelector('#priority');
const state = document.querySelector('#state');
const prId = document.querySelector('#prId');
const prStatus = document.querySelector('#prStatus');
const form = document.querySelector('#prForm');
const saveDraft = document.querySelector('#saveDraft');

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);

const updateSummary = () => {
  const items = [...itemsContainer.querySelectorAll('.item')];
  const totals = items.map((item) => {
    const quantity = Number(item.querySelector('[name="quantity"]').value) || 0;
    const unitCost = Number(item.querySelector('[name="unitCost"]').value) || 0;
    return quantity * unitCost;
  });

  const total = totals.reduce((sum, value) => sum + value, 0);
  const highPriority = total >= 25000 || items.length >= 6;

  itemCount.textContent = items.length.toString();
  grandTotal.textContent = formatCurrency(total);
  priority.textContent = highPriority ? 'High' : 'Standard';
};

const addItem = () => {
  const clone = itemTemplate.content.cloneNode(true);
  const item = clone.querySelector('.item');
  const removeButton = clone.querySelector('button');

  removeButton.addEventListener('click', () => {
    item.remove();
    updateSummary();
  });

  item.querySelectorAll('input').forEach((input) => {
    input.addEventListener('input', updateSummary);
  });

  itemsContainer.appendChild(clone);
  updateSummary();
};

addItemButton.addEventListener('click', addItem);

saveDraft.addEventListener('click', () => {
  state.textContent = 'Draft saved';
  prStatus.textContent = 'Draft';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  state.textContent = 'Submitted for approval';
  prStatus.textContent = 'Submitted';
});

prId.textContent = `PR-${Math.floor(100000 + Math.random() * 900000)}`;
addItem();
