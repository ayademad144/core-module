import { EventEmitter } from 'events';
const events = new EventEmitter();
events.on('login', username => console.log('User logged in: ' + username));
events.emit('login', 'Ahmed');

