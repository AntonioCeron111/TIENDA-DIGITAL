// [marca, modelo, tipo, precio USD, dato, color]
const autos = [
  ['Porsche','911 Carrera','Deportivo',132300,'Cupé deportivo','#b8312f'],
  ['Porsche','Taycan','Eléctrico',103900,'Sedán 100% eléctrico','#3d7ea6'],
  ['Porsche','Cayenne','SUV',88800,'SUV deportiva','#8a8f98'],
  ['Porsche','Panamera','Sedán',110110,'Sedán de alto desempeño','#56616f'],
  ['Mercedes-AMG','GT 43','Sedán',102100,'Motor de 6 cilindros turbo','#b9bec6'],
  ['Audi','RS e-tron GT','Eléctrico',170500,'912 hp · 0 a 60 mph en 2.5 s','#6d7f72'],
  ['Aston Martin','Vantage','Deportivo',200500,'Gran turismo británico','#1f6f54'],
  ['McLaren','Artura','Deportivo',270000,'Superdeportivo híbrido','#d9772b'],
  ['Bentley','Continental GT','Deportivo',288750,'Gran turismo de lujo','#4a3b6b'],
  ['Ferrari','296 GTB','Deportivo',338250,'Híbrido de 818 hp','#c4221f'],
  ['Lamborghini','Temerario','Deportivo',357621,'Híbrido de 907 hp','#d6b11e'],
  ['Rolls-Royce','Ghost','Sedán',370750,'Sedán de máximo lujo','#33415c']
];
const $ = id => document.getElementById(id);
const usd = n => 'US$' + n.toLocaleString('en-US');
const seleccion = new Set();

// Silueta genérica según la carrocería
function silueta(tipo, color) {
  const forma = tipo === 'SUV'
    ? 'M20 80V52L60 45 95 22H215L260 48 282 56V80Z'
    : tipo === 'Deportivo'
    ? 'M15 80V64L75 52 125 32H185L250 56 285 64V80Z'
    : 'M15 80V58L65 52 105 30H195L238 52 285 60V80Z';
  return `<svg viewBox="0 0 300 110" aria-hidden="true"><path d="${forma}" fill="${color}"/>
    <g fill="#08090b" stroke="#c9c9c9" stroke-width="4"><circle cx="75" cy="80" r="18"/><circle cx="228" cy="80" r="18"/></g></svg>`;
}

function pintar() {
  const q = $('buscar').value.toLowerCase(), t = $('tipo').value;
  const dir = $('orden').value === 'asc' ? 1 : -1;
  const vistos = autos.map((a, i) => ({ a, i }))
    .filter(({ a }) => (a[0] + ' ' + a[1]).toLowerCase().includes(q) && (!t || a[2] === t))
    .sort((x, y) => (x.a[3] - y.a[3]) * dir);
  $('lista').innerHTML = vistos.map(({ a, i }) => `<article>
    ${silueta(a[2], a[5])}<small>${a[0]} · ${a[2]}</small><h3>${a[1]}</h3><small>${a[4]}</small>
    <p class="precio">Desde ${usd(a[3])}</p>
    <button data-i="${i}">${seleccion.has(i) ? 'Quitar de mi selección' : 'Agregar a mi selección'}</button></article>`).join('')
    || '<p>No hay autos con esa búsqueda.</p>';
  $('cuenta').textContent = seleccion.size;
  $('items').innerHTML = [...seleccion].map(i => `<div class="item"><span>${autos[i][0]} ${autos[i][1]}<br><small>${usd(autos[i][3])}</small></span><button data-i="${i}">Quitar</button></div>`).join('')
    || '<p>Aún no has elegido autos.</p>';
  $('total').textContent = usd([...seleccion].reduce((s, i) => s + autos[i][3], 0));
}

document.addEventListener('click', e => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  const n = Number(i);
  seleccion.has(n) ? seleccion.delete(n) : seleccion.add(n);
  pintar();
});
['buscar', 'tipo', 'orden'].forEach(id => $(id).addEventListener('input', pintar));
$('abrir').onclick = () => $('panel').showModal();
$('cerrar').onclick = () => $('panel').close();
pintar();
