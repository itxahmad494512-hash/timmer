const svgNamespace = 'http://www.w3.org/2000/svg';
const tickMarks = document.getElementById('tick-marks');
const hourHand = document.getElementById('hour-hand');
const minuteHand = document.getElementById('minute-hand');
const secondHand = document.getElementById('second-hand');
const digitalTime = document.getElementById('digital-time');
const dateLabel = document.getElementById('date-label');
const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
});
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

function createTickMarks() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 60; index += 1) {
    const isMajor = index % 5 === 0;
    const angle = (index * 6 - 90) * Math.PI / 180;
    const innerRadius = isMajor ? 84 : 90;
    const line = document.createElementNS(svgNamespace, 'line');

    line.setAttribute('x1', (120 + Math.cos(angle) * innerRadius).toFixed(2));
    line.setAttribute('y1', (120 + Math.sin(angle) * innerRadius).toFixed(2));
    line.setAttribute('x2', (120 + Math.cos(angle) * 96).toFixed(2));
    line.setAttribute('y2', (120 + Math.sin(angle) * 96).toFixed(2));
    line.setAttribute('class', isMajor ? 'tick tick-major' : 'tick');
    fragment.append(line);
  }

  tickMarks.append(fragment);
}

function setHandRotation(hand, degrees) {
  hand.setAttribute('transform', `rotate(${degrees} 120 120)`);
}

function updateClock() {
  const now = new Date();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  setHandRotation(secondHand, seconds * 6);
  setHandRotation(minuteHand, minutes * 6);
  setHandRotation(hourHand, hours * 30);

  digitalTime.textContent = timeFormatter.format(now);
  digitalTime.dateTime = now.toISOString();
  dateLabel.textContent = dateFormatter.format(now);
}

createTickMarks();
updateClock();
window.setInterval(updateClock, 1000);
