import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from '../constants';

let socket: Socket | null = null;

export function connectSocket(token: string): Socket {
  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ['websocket'],
    reconnection: true,
    reconnectionAttempts: 5,
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function disconnectSocket(): void {
  socket?.disconnect();
  socket = null;
}

export type SocketEvents = {
  'match:found': (data: { matchId: string; channelName: string; peer: unknown }) => void;
  'match:ended': () => void;
  'chat:message': (message: unknown) => void;
  'user:online': (userId: string) => void;
  'user:offline': (userId: string) => void;
  'notification:new': (notification: unknown) => void;
};
