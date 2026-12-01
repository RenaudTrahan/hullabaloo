// Local PeerJS signaling server for tests: node tools/peerserver.js
import { PeerServer } from 'peer';
PeerServer({ port: 9000, host: '127.0.0.1', path: '/' }, () => console.log('peer server on 127.0.0.1:9000'));
