import { EventEmitter } from 'events';
const events = new EventEmitter();
events.on('start', () => console.log('Welcome event triggered!'));
events.emit('start');

