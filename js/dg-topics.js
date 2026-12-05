/* Diagrams for the deeper topic lessons: laser unit, image formation, toner, colour engine, inkjet, LCD, document feeder, stepper motor and shredder circuit. */
import { reg, wrap, t, lines, line, arrow, circle, rect, poly, block } from './dg-kit.js';
import { R, C, S, roller, lead, toner } from './dg-real.js';

reg('laser-unit', 'The laser diode switches with the image data. A spinning polygon mirror sweeps the beam across the drum, the f-theta lens keeps the spot even, and the beam detect sensor times the start of every line.', function () {
var b = R(8, 34, 464, 150, 12, 'url(#omDark)', '#1f2327', 1.4).replace('style="', 'style="opacity:.14;');
  b += R(24, 74, 54, 36, 6, 'url(#omGold)', '#6b5518') + R(78, 84, 14, 16, 3, 'url(#omMetal)');
  b += '<ellipse cx="128" cy="92" rx="9" ry="25" style="fill:url(#omGlass);stroke:#2a6f95;stroke-width:1.3"/>';
  b += '<path d="M92 92H199" stroke="#e0383a" stroke-width="3"/>';
  b += '<path d="M222 118L70 248M222 118L400 248" stroke="#e0383a" stroke-width="1.4" opacity=".6"/><path d="M222 118V248" stroke="#e0383a" stroke-width="3"/>';
  b += '<path d="M222 64L248 79V106L222 121L196 106V79Z" style="fill:url(#omMetal);stroke:#3b4148;stroke-width:1.6"/>' + C(222, 92, 11, 'url(#omDark)') + C(222, 92, 3, 'url(#omMetal)');
  b += '<path d="M204 54A40 40 0 0 1 240 54" class="k2" marker-end="url(#ar)"/>';
  b += '<path d="M134 168Q222 148 310 168Q222 186 134 168Z" style="fill:url(#omGlass);fill-opacity:.85;stroke:#2a6f95;stroke-width:1.3"/>';
  b += R(56, 248, 372, 36, 18, 'url(#omDrum)') + R(44, 256, 16, 20, 3, 'url(#omMetal)') + R(424, 256, 16, 20, 3, 'url(#omMetal)') + '<path d="M70 256H410" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M70 249H400" stroke="#e0383a" stroke-width="2"/>';
  b += '<path d="M248 106L398 166" stroke="#e0383a" stroke-width="1.4" stroke-dasharray="4 3"/>' + R(398, 148, 30, 36, 4, '#6fd1a8', '#2a8a62') + C(404, 168, 4, 'url(#omDark)');
  b += t(52, 134, 'Laser diode', 'tsm', 'middle') + t(128, 56, 'Collimator', 'tsm', 'middle') + lines(262, 62, ['Polygon mirror', 'on a fast motor'], 'tsm', 'start', 15);
  b += t(122, 172, 'f-theta lens', 'tsm', 'end') + lines(436, 162, ['Beam', 'detect'], 'tsm', 'start', 15) + t(240, 304, 'Drum: one line written per mirror face', 'tsm', 'middle');
  return S(480, 316, 'Laser scanner unit light path', 'A laser diode shines through a collimator lens onto a spinning polygon mirror, which sweeps the beam through an f-theta lens across the drum. At one end of the sweep the beam hits a beam detect sensor.', b);
});

reg('image-voltages', 'Example values only. Negative toner moves towards the more positive surface: onto the exposed spot, and away from the background.', function () {
  function y(v) { return 40 + (-v) * 0.28; }
  var b = line('M70 30V250') + line('M70 40H460', 'k2');
  [0, -100, -450, -700].forEach(function (v) { b += t(62, y(v) + 4, v + ' V', 'tsm', 'end'); });
  b += rect(100, 40, 90, y(-700) - 40, 'box tint-k-soft') + rect(210, 40, 90, y(-450) - 40, 'box tint-y-soft') + rect(320, 40, 90, y(-100) - 40, 'box tint-c-soft');
  b += lines(145, y(-700) + 18, ['Background', '−700 V'], 'tsm', 'middle', 15);
  b += lines(255, y(-450) + 18, ['Developer bias', '−450 V'], 'tsm', 'middle', 15);
  b += lines(365, y(-100) + 18, ['Exposed spot', '−100 V'], 'tsm', 'middle', 15);
  b += arrow(300, 58, 322, 58, 'k bold');
  b += t(10, 296, 'Toner goes from the sleeve to the exposed spot,', 'ts') + t(10, 314, 'and stays off the background.', 'ts');
  return wrap(480, 326, 'Drum voltages during development', 'A bar chart of negative voltages: background minus 700 volts, developer bias minus 450 volts and exposed spot minus 100 volts. An arrow shows toner moving from the developer to the exposed spot.', b);
});

reg('drum-layers', 'Section through the coating of an organic photoconductor drum, not to scale. Light passes the transport layer and makes charges in the generation layer.', function () {
  var b = '';
  b += rect(20, 70, 260, 66, 'box tint-c-soft', 0) + rect(20, 136, 260, 26, 'box tint-m-soft', 0) + rect(20, 162, 260, 22, 'box tint-y-soft', 0) + rect(20, 184, 260, 56, 'box tint-k-soft', 0);
  for (var i = 0; i < 9; i++) b += t(36 + i * 28, 66, '−', 'tb', 'middle');
  b += arrow(150, 12, 150, 142, 'k bold') + t(160, 24, 'Light', 'tb');
  b += lines(296, 98, ['Charge transport layer', 'takes the wear'], 'tsm', 'start', 15);
  b += t(296, 154, 'Charge generation layer', 'tsm') + t(296, 178, 'Undercoat', 'tsm') + lines(296, 208, ['Aluminium tube,', 'earthed'], 'tsm', 'start', 15);
  b += t(20, 262, 'Surface charge stays in the dark and drains away where lit.', 'ts');
  return wrap(480, 274, 'Photoconductor drum layers', 'Four layers from the surface down: charge transport layer, charge generation layer, undercoat and aluminium base. Negative charges sit on the surface and light enters from above.', b);
});

reg('toner-particle', 'A toner particle, typically about 5 to 10 µm across, drawn much enlarged. Recipes differ between makers.', function () {
var b = C(150, 130, 90, 'url(#omGlass)', '#2a6f95');
  [[118, 100], [172, 88], [140, 150], [196, 140], [105, 148]].forEach(function (p) { b += C(p[0], p[1], 12, 'url(#omRubber)'); });
  [[150, 112], [176, 178], [112, 182]].forEach(function (p) { b += C(p[0], p[1], 10, 'url(#omLamp)', '#b8721a'); });
  [[150, 36], [225, 82], [238, 162], [186, 214], [96, 208], [60, 128], [84, 66]].forEach(function (p) { b += C(p[0], p[1], 7, 'url(#omRoll)'); });
  b += '<ellipse cx="112" cy="74" rx="26" ry="14" fill="#fff" opacity=".5" transform="rotate(-35 112 74)"/>';
  b += lead('M196 66L290 44') + t(296, 48, 'Resin: melts and bonds', 'tsm') + lead('M196 140L290 96') + t(296, 100, 'Colourant: gives colour', 'tsm');
  b += lead('M150 112L290 134') + t(296, 138, 'Wax: helps release', 'tsm') + lead('M238 162L290 176') + t(296, 180, 'Surface additive: flow', 'tsm');
  b += t(10, 250, 'Charge control agent is also mixed in to set the charge.', 'ts');
  return S(480, 262, 'Parts of a toner particle', 'A round particle of resin containing colourant and wax, with small surface additive particles around the outside.', b);
});

reg('tandem-colour', 'Four drums place their colours on a moving belt (primary transfer). The full image then moves to paper (secondary transfer) and goes to the fuser. Colour order differs between machines.', function () {
var b = '';
  [['Y', '#f2c821'], ['M', '#d63f87'], ['C', '#18a3cf'], ['K', '#25282c']].forEach(function (d, i) {
    var x = 80 + i * 90;
    b += R(x - 32, 8, 64, 28, 5, 'url(#omDark)') + '<path d="M' + x + ' 36V62" stroke="#e0383a" stroke-width="2.4"/>' + C(x, 90, 29, 'url(#omDrum)') + C(x, 90, 11, d[1]) + t(x + 38, 66, d[0], 'tb', 'middle');
  });
  b += R(40, 120, 400, 52, 26, 'url(#omDark)', '#14161a', 2) + roller(66, 146, 22) + roller(412, 146, 22) + '<path d="M130 134H220" class="k2" style="stroke:#fff" marker-end="url(#ar)"/>';
  b += '<text x="240" y="158" class="tsm" text-anchor="middle" style="fill:#fff">Intermediate transfer belt</text>';
  b += roller(412, 196, 22, 'rubber') + '<path d="M18 174H466" stroke="#59626b" stroke-width="5"/><path d="M18 174H466" stroke="#fff" stroke-width="3.2"/>';
  b += t(374, 204, 'Secondary transfer roller', 'tsm', 'end') + t(18, 192, 'Paper', 'tsm') + t(466, 232, 'to fuser →', 'tsm', 'end') + t(10, 66, 'Laser', 'tsm');
  return S(480, 242, 'Tandem colour engine', 'Four drums for yellow, magenta, cyan and black above a transfer belt, with a secondary transfer roller where paper meets the belt.', b);
});

reg('inkjet-carriage', 'The carriage moves across on a rail while the paper steps forward. The encoder strip reports position. When idle, the head parks on the capped service station.', function () {
var b = R(20, 36, 440, 9, 3, 'url(#omGlass)', '#2a6f95', 1) + '<path d="M26 40H454" stroke="#2a6f95" stroke-width="7" stroke-dasharray="1 4"/>' + t(150, 28, 'Encoder strip', 'tsm', 'middle');
  b += R(20, 78, 440, 10, 5, 'url(#omMetal)') + t(330, 72, 'Guide rail', 'tsm', 'middle');
  b += '<path d="M20 104H444" stroke="#14161a" stroke-width="5" stroke-dasharray="5 2"/>' + roller(444, 104, 15) + roller(24, 104, 9);
  b += R(180, 52, 90, 70, 8, 'url(#omDark)', '#14161a', 1.5);
  ['#18a3cf', '#d63f87', '#f2c821', '#25282c'].forEach(function (c, i) { b += R(188 + i * 19, 58, 16, 40, 3, c); b += '<path d="M' + (196 + i * 19) + ' 128V160" stroke="' + c + '" stroke-width="3" stroke-dasharray="2 5"/>'; });
  b += R(196, 118, 58, 8, 2, 'url(#omMetal)');
  b += arrow(174, 140, 120, 140) + arrow(276, 140, 330, 140) + R(90, 164, 300, 40, 3, 'url(#omPaper)', '#8d96a0') + '<text x="240" y="189" text-anchor="middle" style="fill:#1d2024;font-size:12.5px">Paper steps forward</text>' + arrow(240, 208, 240, 234, 'k bold');
  b += R(396, 158, 70, 30, 6, 'url(#omDark)') + R(406, 150, 50, 10, 3, 'url(#omRubber)') + t(431, 206, 'Service station', 'tsm', 'middle');
  b += t(225, 150, 'Ink drops', 'tsm', 'middle').replace('x="225"', 'x="150"').replace('y="150"', 'y="157"') + t(444, 134, 'Motor', 'tsm', 'middle') + t(350, 122, 'Belt', 'tsm', 'middle') + t(176, 64, 'Carriage', 'tsm', 'end');
  return S(480, 244, 'Inkjet printer mechanism', 'A carriage holding the print head rides on a guide rail, pulled by a belt and motor, below an encoder strip. Paper moves under it and a service station sits at one end.', b);
});

reg('lcd-layers', 'The backlight makes the light. The liquid crystal layer controls how much passes at each point and the colour filter makes red, green and blue subpixels.', function () {
  var b = '';
  [['Front polariser', 'tint-k-soft'], ['Colour filter: red, green, blue', 'tint-m-soft'], ['Liquid crystal layer', 'tint-c'], ['Transistor layer', 'tint-y-soft'], ['Rear polariser', 'tint-k-soft'], ['Diffuser', 'box'], ['LED backlight', 'tint-y']].forEach(function (l, i) {
    b += block(60, 44 + i * 34, 300, 28, l[0], '', l[1]);
  });
  b += arrow(400, 270, 400, 40, 'k bold') + t(414, 150, 'Light', 'tb') + t(210, 28, 'Viewer', 'tb', 'middle');
  return wrap(480, 290, 'Layers of an LCD monitor', 'Layers from the viewer to the back: front polariser, colour filter, liquid crystal, transistor layer, rear polariser, diffuser and LED backlight.', b);
});

reg('adf-duplex', 'A single-pass duplex feeder reads both sides as the original travels once: one sensor below and a second sensor above. A reversing feeder instead turns the sheet over and uses one sensor.', function () {
var path = 'M30 70H128C200 70 190 150 240 150H300C350 150 340 70 420 70H452';
  var b = '<path d="M14 82H112" stroke="#59626b" stroke-width="7" stroke-linecap="round"/>';
  [66, 70, 74, 78].forEach(function (y) { b += '<path d="M18 ' + y + 'H106" stroke="#8d96a0" stroke-width="1.5"/>'; });
  b += '<path d="' + path + '" fill="none" stroke="#59626b" stroke-width="5"/><path d="' + path + '" fill="none" stroke="#fff" stroke-width="3.2"/>';
  b += roller(140, 54, 15, 'rubber') + R(126, 74, 28, 14, 4, 'url(#omRubber)') + roller(206, 118, 11) + roller(336, 118, 11);
  b += R(220, 100, 96, 28, 5, 'url(#omDark)') + R(240, 128, 56, 8, 2, 'url(#omLamp)', '#b8721a', 1);
  b += R(196, 155, 148, 7, 2, 'url(#omGlass)', '#2a6f95', 1) + R(220, 174, 96, 28, 5, 'url(#omDark)') + R(240, 166, 56, 8, 2, 'url(#omLamp)', '#b8721a', 1);
  b += R(400, 82, 70, 8, 3, 'url(#omMetal)') + arrow(420, 56, 462, 56, 'k bold');
  b += t(60, 102, 'Input tray', 'tsm', 'middle') + t(140, 28, 'Pick roller', 'tsm', 'middle') + t(140, 108, 'Separation pad', 'tsm', 'middle') + t(268, 92, 'Second sensor', 'tsm', 'middle') + t(268, 218, 'First sensor', 'tsm', 'middle') + t(352, 163, 'Slit glass', 'tsm') + t(436, 108, 'Output', 'tsm', 'middle');
  return S(480, 228, 'Single-pass duplex document feeder', 'Originals leave the input tray, pass a pick roller and separation pad, travel between two image sensors and leave to the output tray.', b);
});

reg('stepper-motor', 'The driver energises the coil pairs in turn and the magnet rotor follows. Real motors have many more poles, giving small steps such as 1.8°.', function () {
var b = C(150, 140, 112, 'url(#omMetal)') + C(150, 140, 98, 'url(#omDark)');
  function coil(x, y, w, h, name, vert) {
    var c = R(x, y, w, h, 5, 'url(#omGold)', '#6b5518');
    for (var i = 5; i < (vert ? h : w); i += 6) c += '<path d="' + (vert ? 'M' + x + ' ' + (y + i) + 'h' + w : 'M' + (x + i) + ' ' + y + 'v' + h) + '" stroke="#8a4b22" stroke-width="2"/>';
    return c + C(x + w / 2, y + h / 2, 10, '#fff') + '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle" style="fill:#1d2024;font-weight:700;font-size:12px">' + name + '</text>';
  }
  b += coil(126, 46, 48, 42, 'A', false) + coil(126, 192, 48, 42, 'A', false) + coil(56, 116, 42, 48, 'B', true) + coil(202, 116, 42, 48, 'B', true);
  b += '<path d="M108 140A42 42 0 0 1 192 140Z" style="fill:url(#omHot);stroke:#3b4148"/><path d="M108 140A42 42 0 0 0 192 140Z" style="fill:url(#omInk);stroke:#3b4148"/>' + C(150, 140, 8, 'url(#omMetal)');
  b += '<text x="150" y="122" text-anchor="middle" style="fill:#fff;font-weight:700">N</text><text x="150" y="172" text-anchor="middle" style="fill:#fff;font-weight:700">S</text>';
  b += lines(290, 70, ['Step order', '1.  A pair on', '2.  B pair on', '3.  A pair reversed', '4.  B pair reversed'], 'ts', 'start', 22) + lines(290, 210, ['Reverse the order to', 'turn the other way.'], 'tsm', 'start', 16);
  return S(480, 264, 'Stepper motor principle', 'A magnet rotor in the centre of four coils arranged as two pairs, A and B, with the order of energising listed.', b);
});

reg('shredder-circuit', 'A simplified series path. Any one open part stops the motor. Real wiring differs, so follow the diagram for the model.', function () {
  var b = '';
  [['Mains', 'plug'], ['Fuse', ''], ['Safety', 'switch'], ['Thermal', 'cut-out'], ['Control', 'board'], ['Motor', '']].forEach(function (p, i) {
    var x = 6 + i * 80;
    b += block(x, 40, 66, 50, p[0], p[1], i === 5 ? 'tint-c' : 'tint-c-soft');
    if (i < 5) b += arrow(x + 66, 65, x + 80, 65);
  });
  b += line('M439 90V132H39V90', 'k2') + t(240, 150, 'Neutral return', 'tsm', 'middle');
  b += block(300, 170, 100, 34, 'Feed sensor', '', 'tint-y-soft') + arrow(359, 170, 359, 92);
  b += t(10, 190, 'The sensor tells the board to start.', 'ts');
  return wrap(480, 214, 'Shredder electrical path', 'Mains plug, fuse, safety switch, thermal cut-out, control board and motor connected in series, with a neutral return and a feed sensor feeding the control board.', b);
});
