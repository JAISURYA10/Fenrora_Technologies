import { createElement } from 'react';

const shapes = {
	ArrowUpRight: [['path', { d: 'M7 17 17 7' }], ['path', { d: 'M7 7h10v10' }]],
	Bot: [['rect', { x: 3, y: 11, width: 18, height: 10, rx: 2 }], ['path', { d: 'M12 11V7' }], ['circle', { cx: 12, cy: 4, r: 2 }], ['path', { d: 'M8 16h.01M16 16h.01M9 21v-3h6v3' }]],
	Boxes: [['path', { d: 'm12 3 9 5-9 5-9-5 9-5Z' }], ['path', { d: 'M3 8v8l9 5 9-5V8M12 13v8' }]],
	BrainCircuit: [['path', { d: 'M12 18V5a3 3 0 0 0-5.8-1 4 4 0 0 0-2 7.5A4 4 0 0 0 8 19h4' }], ['path', { d: 'M12 8h4a4 4 0 0 1 2.8 6.8A3 3 0 1 1 16 20h-4' }], ['path', { d: 'M9 9h.01M6 15h.01M15 12h.01M18 17h.01' }]],
	Cloud: [['path', { d: 'M20 16.2A4.5 4.5 0 0 0 18 7.5h-1.1A7 7 0 1 0 4 16.2' }], ['path', { d: 'M8 16h8M12 12v9m-3-3 3 3 3-3' }]],
	Code2: [['path', { d: 'm16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16' }]],
	Cpu: [['rect', { x: 5, y: 5, width: 14, height: 14, rx: 2 }], ['rect', { x: 9, y: 9, width: 6, height: 6 }], ['path', { d: 'M9 1v4m6-4v4M9 19v4m6-4v4M19 9h4m-4 5h4M1 9h4m-4 5h4' }]],
	Database: [['ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }], ['path', { d: 'M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0' }]],
	Instagram: [['rect', { x: 3, y: 3, width: 18, height: 18, rx: 5 }], ['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M17.5 6.5h.01' }]],
	Mail: [['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }], ['path', { d: 'm3 7 9 6 9-6' }]],
	Menu: [['path', { d: 'M4 6h16M4 12h16M4 18h16' }]],
	MessageCircle: [['path', { d: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z' }]],
	MonitorCog: [['rect', { x: 3, y: 4, width: 18, height: 13, rx: 2 }], ['path', { d: 'M8 21h8m-4-4v4m2-12a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0-2v1m0 6v1m3-4h-1m-4 0h-1m5.1-2.1-.7.7m-2.8 2.8-.7.7m4.2 0-.7-.7m-2.8-2.8-.7-.7' }]],
	Printer: [['path', { d: 'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }], ['path', { d: 'M6 14h12v8H6z' }], ['path', { d: 'M18 12h.01' }]],
	Smartphone: [['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }], ['path', { d: 'M12 18h.01' }]],
	Wifi: [['path', { d: 'M5 13a10 10 0 0 1 14 0M2 9a15 15 0 0 1 20 0m-10 11h.01' }], ['path', { d: 'M8.5 16a5 5 0 0 1 7 0' }]],
	Workflow: [['rect', { x: 3, y: 3, width: 6, height: 6, rx: 1 }], ['rect', { x: 15, y: 15, width: 6, height: 6, rx: 1 }], ['path', { d: 'M6 9v3a3 3 0 0 0 3 3h6m-3-3 3 3-3 3M18 15v-3a3 3 0 0 0-3-3H9m3 3-3-3 3-3' }]],
	X: [['path', { d: 'm18 6-12 12M6 6l12 12' }]],
};

function makeIcon(name) {
	function Icon({ size = 24, strokeWidth = 2, ...props }) {
		return createElement('svg', {
			xmlns: 'http://www.w3.org/2000/svg',
			width: size,
			height: size,
			viewBox: '0 0 24 24',
			fill: 'none',
			stroke: 'currentColor',
			strokeWidth,
			strokeLinecap: 'round',
			strokeLinejoin: 'round',
			'aria-hidden': props['aria-label'] ? undefined : 'true',
			...props,
		}, shapes[name].map(([tag, attributes], index) => createElement(tag, { ...attributes, key: index })));
	}
	Icon.displayName = name;
	return Icon;
}

export const ArrowUpRight = makeIcon('ArrowUpRight');
export const Bot = makeIcon('Bot');
export const Boxes = makeIcon('Boxes');
export const BrainCircuit = makeIcon('BrainCircuit');
export const Cloud = makeIcon('Cloud');
export const Code2 = makeIcon('Code2');
export const Cpu = makeIcon('Cpu');
export const Database = makeIcon('Database');
export const Instagram = makeIcon('Instagram');
export const Mail = makeIcon('Mail');
export const Menu = makeIcon('Menu');
export const MessageCircle = makeIcon('MessageCircle');
export const MonitorCog = makeIcon('MonitorCog');
export const Printer = makeIcon('Printer');
export const Smartphone = makeIcon('Smartphone');
export const Wifi = makeIcon('Wifi');
export const Workflow = makeIcon('Workflow');
export const X = makeIcon('X');
