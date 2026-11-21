from typing import Dict, List
from fastapi import WebSocket
import json

class ConnectionManager:
    """Manages active WebSockets for real-time ride tracking, driver radar, and chat."""
    def __init__(self):
        # Maps ride_id -> list of active passenger/driver websockets
        self.ride_channels: Dict[str, List[WebSocket]] = {}
        # Maps driver_id -> websocket
        self.driver_radar: Dict[str, WebSocket] = {}

    async def connect_ride(self, ride_id: str, websocket: WebSocket):
        await websocket.accept()
        if ride_id not in self.ride_channels:
            self.ride_channels[ride_id] = []
        self.ride_channels[ride_id].append(websocket)

    def disconnect_ride(self, ride_id: str, websocket: WebSocket):
        if ride_id in self.ride_channels:
            if websocket in self.ride_channels[ride_id]:
                self.ride_channels[ride_id].remove(websocket)
            if not self.ride_channels[ride_id]:
                del self.ride_channels[ride_id]

    async def broadcast_ride_update(self, ride_id: str, payload: dict):
        if ride_id in self.ride_channels:
            for connection in self.ride_channels[ride_id]:
                try:
                    await connection.send_text(json.dumps(payload))
                except Exception:
                    pass

    async def connect_radar(self, driver_id: str, websocket: WebSocket):
        await websocket.accept()
        self.driver_radar[driver_id] = websocket

    def disconnect_radar(self, driver_id: str):
        if driver_id in self.driver_radar:
            del self.driver_radar[driver_id]

    async def notify_driver_new_request(self, driver_id: str, request_payload: dict):
        if driver_id in self.driver_radar:
            try:
                await self.driver_radar[driver_id].send_text(json.dumps(request_payload))
            except Exception:
                pass

manager = ConnectionManager()
