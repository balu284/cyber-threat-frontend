import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { environment } from '../../../environments/environment';

export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private stompClient!: Client;
  private messageSubject = new Subject<WebSocketMessage>();
  private threatSubject = new Subject<any>();
  private alertSubject = new Subject<any>();
  private gmailAlertSubject = new Subject<any>();
  private loginAlertSubject = new Subject<any>();  // ✅ ADD THIS
  private connected = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;

  constructor() {
    this.initializeWebSocketConnection();
  }

  private initializeWebSocketConnection(): void {
    const socketUrl = environment.wsUrl;
    console.log('Connecting to WebSocket at:', socketUrl);
    
    const socket = new SockJS(socketUrl);
    
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => {
        if (!str.includes('heart')) { // Don't log heartbeats to reduce noise
          console.log('STOMP: ' + str);
        }
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      connectionTimeout: 30000,
    });

    this.stompClient.onConnect = (frame) => {
      console.log('✅ Connected to WebSocket:', frame);
      this.connected = true;
      this.reconnectAttempts = 0;
      
      // Subscribe to general messages
      this.stompClient.subscribe('/topic/messages', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          this.messageSubject.next({
            type: data.type || 'MESSAGE',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing message:', e);
        }
      });

      // Subscribe to threat updates
      this.stompClient.subscribe('/topic/threats', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          this.threatSubject.next(data);
          this.messageSubject.next({
            type: 'THREAT_UPDATE',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing threat message:', e);
        }
      });

      // Subscribe to threat alerts
      this.stompClient.subscribe('/topic/threat-alerts', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          this.alertSubject.next(data);
          this.messageSubject.next({
            type: 'THREAT_ALERT',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing alert message:', e);
        }
      });

      // Subscribe to Gmail alerts
      this.stompClient.subscribe('/user/queue/gmail-alerts', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          console.log('📧 Gmail Alert received:', data);
          this.gmailAlertSubject.next(data);
          this.messageSubject.next({
            type: 'GMAIL_ALERT',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing Gmail alert:', e);
        }
      });

      // ✅ Subscribe to login alerts - THIS IS WHAT YOUR HEADER COMPONENT NEEDS
      this.stompClient.subscribe('/user/queue/login-alerts', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          console.log('🔐 Login Alert received:', data);
          this.loginAlertSubject.next(data);
          this.messageSubject.next({
            type: 'LOGIN_ALERT',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing login alert:', e);
        }
      });

      // Subscribe to all user-specific messages
      this.stompClient.subscribe('/user/queue/messages', (message: IMessage) => {
        try {
          const data = JSON.parse(message.body);
          this.messageSubject.next({
            type: data.type || 'USER_MESSAGE',
            data: data,
            timestamp: new Date()
          });
        } catch (e) {
          console.error('Error parsing user message:', e);
        }
      });
    };

    this.stompClient.onStompError = (frame) => {
      console.error('❌ STOMP error:', frame.headers['message'], frame.body);
      this.connected = false;
      this.handleReconnect();
    };

    this.stompClient.onWebSocketError = (event) => {
      console.error('❌ WebSocket error:', event);
      this.connected = false;
      this.handleReconnect();
    };

    this.stompClient.onDisconnect = () => {
      console.log('WebSocket disconnected');
      this.connected = false;
      this.handleReconnect();
    };

    this.stompClient.activate();
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`🔄 Reconnect attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}...`);
      setTimeout(() => {
        this.initializeWebSocketConnection();
      }, 5000);
    } else {
      console.error('❌ Max reconnection attempts reached');
    }
  }

  // General message listener
  listen(topic: string): Observable<any> {
    return new Observable(observer => {
      const subscription = this.messageSubject.subscribe(message => {
        if (message.type === topic) {
          observer.next(message.data);
        }
      });
      return () => subscription.unsubscribe();
    });
  }

  // ✅ GET LOGIN ALERTS - THIS IS WHAT YOUR HEADER COMPONENT CALLS
  getLoginAlerts(): Observable<any> {
    return this.loginAlertSubject.asObservable();
  }

  getThreatUpdates(): Observable<any> {
    return this.threatSubject.asObservable();
  }

  getThreatAlerts(): Observable<any> {
    return this.alertSubject.asObservable();
  }

  getGmailAlerts(): Observable<any> {
    return this.gmailAlertSubject.asObservable();
  }

  // Send a message
  send(destination: string, payload: any): void {
    if (this.stompClient && this.connected) {
      this.stompClient.publish({
        destination: destination,
        body: JSON.stringify(payload)
      });
    } else {
      console.warn('Cannot send message: WebSocket not connected');
    }
  }

  subscribeToThreats(): void {
    if (this.stompClient && this.connected) {
      this.stompClient.publish({
        destination: '/app/threats.subscribe',
        body: JSON.stringify({})
      });
    } else {
      console.warn('Cannot subscribe: WebSocket not connected');
    }
  }

  isConnected(): boolean {
    return this.connected;
  }

  disconnect(): void {
    if (this.stompClient) {
      this.stompClient.deactivate();
      this.connected = false;
    }
  }
}